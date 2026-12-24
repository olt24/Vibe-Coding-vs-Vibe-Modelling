package dtps.simulation;

import dtps.DtpsConstants;

import java.time.Clock;
import java.util.List;
import java.util.Locale;
import java.util.Random;

/**
 * One slot of a run working through its batch (MOD-4 to MOD-6). It knows only plant time and always waits
 * for exactly one event, the end of a transition or of a recovery, which is due at {@link #dueMs()}. Used
 * by the thread of the run only.
 */
final class SlotRun {

  static final String STOP_LINE = "Stopped by user";

  private static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");
  private static final List<String> NON_RECOVERABLE =
      List.of("Component broke down, maintenance required", "Not enough power");

  private static final long RED_MULTI_PROCESSING_MS = 500;
  private static final long BLUE_HIGH_BAY_MS = 400;

  /** What was drawn for the transition under way. A successful one has no message. */
  private record Roll(long durationMs, long extraMs, String error, boolean recoverable) {
  }

  private final SlotType type;
  private final RunParameters parameters;
  private final List<Workpiece> batch;
  private final Random random;
  private final ActionLog log;
  private final SimulationObserver observer;
  private final SlotInternals internals = new SlotInternals();

  private ProcessState state = ProcessState.INIT;
  private boolean running;
  private boolean stopped;
  private String failureReason;
  private long dueMs;

  private int workpiece;
  private int step;
  private int workpieceErrors;
  private boolean toolSwapped;
  private boolean surchargeLogged;
  private boolean recovering;
  private Roll roll;

  private int processed;
  private int errors;
  private int executed;
  private long downtimeMs;
  private long simulatedMs;

  SlotRun(SlotType type, RunParameters parameters, SimulationObserver observer, Clock clock) {
    this.type = type;
    this.parameters = parameters;
    this.observer = observer;
    this.log = new ActionLog(clock);
    // every slot has its own copy of the batch and its own stream, so that threads and speed cannot matter
    this.batch = Workpiece.batch(parameters.redPackagesCount(), parameters.bluePackagesCount(),
        parameters.packageOrder(), parameters.seed());
    this.random = new Random(parameters.seed() ^ (0x9E3779B97F4A7C15L * (type.ordinal() + 1)));
  }

  SlotType type() {
    return type;
  }

  boolean running() {
    return running;
  }

  /** Empty unless the slot has failed permanently. */
  String failureReason() {
    return failureReason == null ? "" : failureReason;
  }

  /** The plant time since the start of the run at which the next event happens. */
  long dueMs() {
    return dueMs;
  }

  void begin(long plantMs) {
    running = true;
    dueMs = plantMs;
    if (batch.isEmpty()) {
      finish();
    } else {
      beginWorkpiece();
      beginTransition();
    }
  }

  /** The event due at {@link #dueMs()} happens. */
  void fire() {
    if (recovering) {
      endRecovery();
    } else {
      endTransition();
    }
  }

  /** Ends the slot because the run is stopped (MOD-7); what is under way does not count. */
  void stop(boolean logStop) {
    stopped = true;
    running = false;
    enter(ProcessState.ERROR);
    write("Slot ended: " + processedText());
    if (logStop) {
      write(STOP_LINE);
    }
  }

  SlotResult result(long realMs) {
    long millisPerWh = DtpsConstants.IDLE_MILLIS_PER_WH;
    // half up in whole numbers
    long consumption = (executed * DtpsConstants.ENERGY_PER_TRANSITION * millisPerWh + downtimeMs + millisPerWh / 2)
        / millisPerWh;
    double throughput = processed == 0 ? 0 : processed / ((simulatedMs + downtimeMs) / 3_600_000.0);
    long durationSec = running || stopped ? 0 : Math.max(1, realMs / 1_000);
    return new SlotResult(processed, errors, downtimeMs, simulatedMs, realMs, durationSec, consumption, throughput);
  }

  private void beginWorkpiece() {
    step = 0;
    workpieceErrors = 0;
    toolSwapped = false;
    surchargeLogged = false;
    if (parameters.verboseLog()) {
      write("Started " + workpieceText());
    }
  }

  /**
   * Draws the outcome of the next transition. This happens when it begins, because only a successful one
   * takes the extra time (interpretation I-1); nothing counts before it ends.
   */
  private void beginTransition() {
    Transition transition = type.transitions().get(step);
    String error = null;
    boolean recoverable = false;
    if (random.nextDouble() < parameters.errorChance()) {
      recoverable = !(random.nextDouble() < parameters.nonRecoverableChance());
      error = (recoverable ? RECOVERABLE : NON_RECOVERABLE).get(random.nextInt(2));
    }
    long extra = error == null ? extraMs() : 0;
    roll = new Roll(transition.durationMs() + extra, extra, error, recoverable);
    dueMs += roll.durationMs();
  }

  private long extraMs() {
    Workpiece.Colour colour = batch.get(workpiece).colour();
    if (type == SlotType.SORTING_LINE) {
      boolean colourChange = workpiece == 0 || batch.get(workpiece - 1).colour() != colour;
      return step == 0 && colourChange && !toolSwapped ? DtpsConstants.TOOL_SWAP_MS : 0;
    }
    if (type == SlotType.MULTI_PROCESSING && colour == Workpiece.Colour.RED) {
      return RED_MULTI_PROCESSING_MS;
    }
    if (type == SlotType.HIGH_BAY && colour == Workpiece.Colour.BLUE) {
      return BLUE_HIGH_BAY_MS;
    }
    return 0;
  }

  private void endTransition() {
    executed++;
    simulatedMs += roll.durationMs();
    if (roll.error() != null) {
      error();
      return;
    }
    Transition transition = type.transitions().get(step);
    transition.effect().accept(internals);
    logExtraTime();
    enter(transition.state());
    step++;
    if (step == type.transitions().size()) {
      processed++;
      workpiece++;
      if (workpiece == batch.size()) {
        finish();
        return;
      }
      beginWorkpiece();
    }
    beginTransition();
  }

  private void logExtraTime() {
    if (roll.extraMs() == 0) {
      return;
    }
    if (type == SlotType.SORTING_LINE) {
      toolSwapped = true;
      write("Tool swap for " + workpieceText() + " (+" + roll.extraMs() + " ms)");
    } else if (!surchargeLogged) {
      surchargeLogged = true;
      write("Colour surcharge for " + workpieceText() + " (+" + roll.extraMs() + " ms per transition)");
    }
  }

  private void error() {
    enter(ProcessState.ERROR);
    if (!roll.recoverable()) {
      fail(roll.error());
      return;
    }
    errors++;
    workpieceErrors++;
    write("Error on " + workpieceText() + ": " + roll.error());
    recovering = true;
    dueMs += parameters.errorRecoveryTimeMs();
  }

  private void endRecovery() {
    recovering = false;
    downtimeMs += parameters.errorRecoveryTimeMs();
    if (workpieceErrors > parameters.maxRetriesPerPackage()) {
      fail(roll.error());
      return;
    }
    write("Retrying " + workpieceText() + ", retry " + workpieceErrors + " of " + parameters.maxRetriesPerPackage());
    step = 0;
    beginTransition();
  }

  private void fail(String message) {
    running = false;
    failureReason = type.machineName() + ": " + message;
    write("Fatal error: " + message);
    write("Slot failed: " + processedText());
  }

  private void finish() {
    running = false;
    write("Slot finished: " + processedText());
  }

  private void enter(ProcessState entered) {
    state = entered;
    observer.stateEntered(type, state, internals.copy());
    if (parameters.verboseLog()) {
      write("State " + state);
    }
  }

  private String workpieceText() {
    Workpiece current = batch.get(workpiece);
    return "workpiece " + current.number() + " (" + current.colour().name().toLowerCase(Locale.ROOT) + ")";
  }

  private String processedText() {
    return processed + " of " + batch.size() + " workpieces processed";
  }

  private void write(String message) {
    observer.logged(type, log.add(message), log);
  }
}
