/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.Constants;
import dtps.machines.LineMachine;

import java.time.LocalTime;
import java.util.List;
import java.util.Random;
import java.util.function.Consumer;
import java.util.function.Supplier;

/**
 * One slot of a run: while it runs it has exactly one pending event, the end of a transition or of a
 * recovery, due at a plant time. A transition is decided when it starts, because its extra time
 * depends on whether it succeeds; it counts only when it ends. Not thread-safe.
 */
@jsweet.lang.Erased
final class SlotRun {

  private static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");
  private static final List<String> NON_RECOVERABLE =
      List.of("Component broke down, maintenance required", "Not enough power");

  private final LineMachine slot;
  private final SlotProcess process;
  private final RunSettings settings;
  private final List<Workpiece> batch;
  private final Random random;
  private final ActionLog log;
  /** Takes the notifications for the observer. */
  private final Consumer<Consumer<RunObserver>> report;

  private SimState state = SimState.INIT;
  private SlotInternals internals = SlotInternals.INITIAL;
  private boolean started;
  private boolean running;
  private boolean stopped;
  private String failureReason = "";

  private int workpieceIndex;
  private int transitionIndex;
  private int errorsOfWorkpiece;
  private boolean toolSwapPending;
  private boolean surchargeLogged;

  // the pending event
  private long due;
  private boolean recovering;
  private boolean failing;
  private boolean recoverable;
  private String message;
  private long durationMs;

  private int processed;
  private int errors;
  private int executedTransitions;
  private long downtimeMs;
  private long plantMs;
  private long startNanos;
  private long endNanos;

  SlotRun(LineMachine slot, RunSettings settings, List<Workpiece> batch, Supplier<LocalTime> clock,
      Consumer<Consumer<RunObserver>> report) {
    this.slot = slot;
    this.process = SlotProcess.of(slot);
    this.settings = settings;
    this.batch = batch;
    this.random = new Random(settings.randomSeed() ^ (0x9E3779B97F4A7C15L * (slot.ordinal() + 1)));
    this.log = new ActionLog(clock);
    this.report = report;
  }

  LineMachine slot() {
    return slot;
  }

  /** The plant time of the pending event. */
  long due() {
    return due;
  }

  boolean started() {
    return started;
  }

  boolean running() {
    return running;
  }

  /** Empty unless the slot failed permanently. */
  String failureReason() {
    return failureReason;
  }

  ActionLog log() {
    return log;
  }

  void start(long plantTime) {
    started = true;
    running = true;
    startNanos = System.nanoTime();
    beginWorkpiece();
    beginTransition(plantTime);
    reportChange();
  }

  /** Completes the pending event. */
  void completeEvent() {
    long now = due;
    if (recovering) {
      completeRecovery(now);
    } else {
      completeTransition(now);
    }
    reportChange();
    if (!running) {
      reportEnd();
    }
  }

  /** Ends the slot at once; the pending event is not executed (I-19). */
  void stop(boolean logTheStop) {
    stopped = true;
    end();
    state = SimState.ERROR;
    if (logTheStop) {
      write("Stopped by user");
    }
    reportChange();
    reportEnd();
  }

  /** Ends a running slot after an internal fault, without logging or reporting. */
  void abort() {
    if (running) {
      end();
      state = SimState.ERROR;
    }
  }

  SlotSnapshot snapshot() {
    return new SlotSnapshot(slot, process.machineName(), process.processName(), state, running, internals,
        started ? result() : null);
  }

  /** Energy of the executed transitions and of the downtime, in whole Wh. */
  int consumption() {
    return (int) Math.round(Constants.ENERGY_PER_TRANSITION * (double) executedTransitions
        + Constants.IDLE_DRAW * downtimeMs / 1000.0);
  }

  private SlotResult result() {
    long realMs = ((running ? System.nanoTime() : endNanos) - startNanos) / 1_000_000;
    int seconds = running || stopped ? 0 : (int) Math.max(1, realMs / 1000);
    double hours = (plantMs + downtimeMs) / 3_600_000.0;
    double throughput = processed == 0 ? 0 : processed / hours;
    return new SlotResult(processed, errors, downtimeMs, plantMs, realMs, seconds, consumption(), throughput);
  }

  private void beginWorkpiece() {
    Workpiece workpiece = batch.get(workpieceIndex);
    transitionIndex = 0;
    errorsOfWorkpiece = 0;
    surchargeLogged = false;
    // the first workpiece counts as a change of colour
    toolSwapPending = process.toolSwapMs() > 0
        && (workpieceIndex == 0 || batch.get(workpieceIndex - 1).colour() != workpiece.colour());
    writeVerbose("Workpiece " + workpiece.number() + " (" + workpiece.colour() + ") started");
  }

  private void beginTransition(long now) {
    Transition transition = process.transitions().get(transitionIndex);
    recovering = false;
    failing = random.nextDouble() < settings.errorChance();
    durationMs = transition.durationMs();
    if (failing) {
      recoverable = !(random.nextDouble() < settings.nonRecoverableErrorChance());
      message = (recoverable ? RECOVERABLE : NON_RECOVERABLE).get(random.nextInt(2));
    } else {
      durationMs += extraTime();
      state = transition.state();
      writeVerbose("State " + state);
    }
    due = now + durationMs;
  }

  /** Extra time of the transition that now starts successfully (I-1), logged where it first applies. */
  private long extraTime() {
    Workpiece workpiece = batch.get(workpieceIndex);
    long extra = 0;
    if (toolSwapPending && transitionIndex == 0) {
      toolSwapPending = false;
      extra += process.toolSwapMs();
      write("Tool swap to " + workpiece.colour() + " (+" + process.toolSwapMs() + " ms)");
    }
    if (process.surchargeColour() == workpiece.colour()) {
      extra += process.surchargeMs();
      if (!surchargeLogged) {
        surchargeLogged = true;
        write("Colour surcharge for " + workpiece.colour() + " workpiece " + workpiece.number() + " (+"
            + process.surchargeMs() + " ms per transition)");
      }
    }
    return extra;
  }

  private void completeTransition(long now) {
    executedTransitions++;
    plantMs += durationMs;
    if (!failing) {
      internals = process.transitions().get(transitionIndex).effect().apply(internals);
      advance(now);
      return;
    }
    state = SimState.ERROR;
    if (!recoverable) {
      write("Fatal error: " + message);
      fail();
      return;
    }
    errors++;
    errorsOfWorkpiece++;
    write("Error: " + message);
    recovering = true;
    due = now + settings.errorRecoveryTimeMs();
  }

  private void advance(long now) {
    transitionIndex++;
    if (transitionIndex < process.transitions().size()) {
      beginTransition(now);
      return;
    }
    processed++;
    workpieceIndex++;
    if (workpieceIndex < batch.size()) {
      beginWorkpiece();
      beginTransition(now);
      return;
    }
    end();
    write("Slot finished: " + processed + " workpieces processed");
  }

  private void completeRecovery(long now) {
    downtimeMs += settings.errorRecoveryTimeMs();
    int number = batch.get(workpieceIndex).number();
    if (errorsOfWorkpiece > settings.maxRetriesPerPackage()) {
      write("Fatal error: no retry left for workpiece " + number + ": " + message);
      fail();
      return;
    }
    write("Retry " + errorsOfWorkpiece + " of workpiece " + number);
    transitionIndex = 0;
    beginTransition(now);
  }

  private void fail() {
    end();
    failureReason = process.machineName() + ": " + message;
    write("Slot failed: " + failureReason);
  }

  private void end() {
    running = false;
    endNanos = System.nanoTime();
  }

  private void write(String text) {
    String line = log.add(text);
    report.accept(observer -> observer.logged(slot, line));
  }

  private void writeVerbose(String text) {
    if (settings.verboseLog()) {
      write(text);
    }
  }

  private void reportChange() {
    SlotSnapshot snapshot = snapshot();
    report.accept(observer -> observer.slotChanged(snapshot));
  }

  private void reportEnd() {
    SlotSnapshot snapshot = snapshot();
    report.accept(observer -> observer.slotEnded(snapshot));
  }
}
