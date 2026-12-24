/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.DtpsConstants;

import java.util.List;
import java.util.Random;
import java.util.function.Consumer;

/**
 * One slot of a run, in plant time only: it knows nothing of threads or the real clock. After
 * {@link #start} it has one pending event, the end of a transition or of a recovery wait, at
 * {@link #nextEventAt}; {@link #handleEvent} makes it happen.
 *
 * <p>A transition is drawn when it starts, as its extra time depends on whether it succeeds
 * (I-1), and counts only when it ends, so that a stop in between leaves no trace of it
 * (I-19). Not thread safe.
 */
@jsweet.lang.Erased
final class SlotProcess {

  static final List<String> RECOVERABLE_ERRORS = List.of("Recalibration needed", "Overheated");
  static final List<String> NON_RECOVERABLE_ERRORS =
      List.of("Component broke down, maintenance required", "Not enough power");

  private final SlotKey slot;
  private final RunConfig config;
  private final List<Workpiece> batch;
  private final Random random;
  private final Consumer<String> log;

  private SlotState state = SlotState.INIT;
  private InternalState internals = InternalState.INITIAL;
  private boolean started;
  private boolean running;
  private String failureMessage;
  private long nextEventAt;

  // results
  private int processed;
  private int errors;
  private long downtimeMs;
  private long plantMs;
  private int executed;

  // the current workpiece
  private int piece;
  private int errorsOfPiece;
  private boolean toolSwapped;
  private boolean surchargeLogged;
  private Colour previousColour;

  // the current event: a recovery wait, or a transition with what was drawn for it
  private boolean recovering;
  private int transition;
  private long transitionMs;
  private boolean failing;
  private boolean failingForGood;
  private String message;
  private boolean swapsTools;

  /**
   * The slot of a run. Its random stream derives from the seed and its position in the line
   * alone, so that what happens in it does not depend on the other slots or the speed.
   *
   * @param log gets each line of the action log, without a time
   */
  SlotProcess(SlotKey slot, RunConfig config, List<Workpiece> batch, Consumer<String> log) {
    this(slot, config, batch, new Random(config.randomSeed() ^ (0x9E3779B97F4A7C15L * (slot.lineIndex() + 1))), log);
  }

  SlotProcess(SlotKey slot, RunConfig config, List<Workpiece> batch, Random random, Consumer<String> log) {
    this.slot = slot;
    this.config = config;
    this.batch = batch;
    this.random = random;
    this.log = log;
  }

  /** Starts the slot at this point of its plant clock. */
  void start(long atPlantMs) {
    started = true;
    running = true;
    nextEventAt = atPlantMs;
    beginTransition();
  }

  /** Makes the pending event happen; only while running. */
  void handleEvent() {
    if (!running) {
      throw new IllegalStateException(slot.key() + " is not running");
    }
    if (recovering) {
      endRecovery();
    } else {
      endTransition();
    }
  }

  /** Ends a running slot where it is; its results stay as they are. */
  void stop() {
    running = false;
    state = SlotState.ERROR;
  }

  /** Writes the line of a stop; the run decides which slot gets it. */
  void logStop(String reason) {
    log.accept(reason);
  }

  private Workpiece workpiece() {
    return batch.get(piece);
  }

  private String name() {
    return "workpiece " + workpiece().number() + " (" + workpiece().colour() + ")";
  }

  private void beginTransition() {
    Transition next = slot.transitions().get(transition);
    if (transition == 0 && errorsOfPiece == 0) {
      verbose("Started " + name());
    }
    // the order of the draws is part of what makes runs reproducible (SIM-11)
    failing = random.nextDouble() < config.errorChance();
    long extraMs = 0;
    swapsTools = false;
    if (failing) {
      failingForGood = random.nextDouble() < config.nonRecoverableErrorChance();
      List<String> messages = failingForGood ? NON_RECOVERABLE_ERRORS : RECOVERABLE_ERRORS;
      message = messages.get(random.nextInt(messages.size()));
    } else {
      swapsTools = transition == 0 && slot.toolSwapMs() > 0 && !toolSwapped
          && workpiece().colour() != previousColour;
      if (swapsTools) {
        extraMs += slot.toolSwapMs();
      }
      extraMs += slot.surchargeMs(workpiece().colour());
    }
    transitionMs = next.durationMs() + extraMs;
    nextEventAt += transitionMs;
  }

  private void endTransition() {
    Transition ended = slot.transitions().get(transition);
    executed++;
    plantMs += transitionMs;
    if (failing) {
      endWithError(ended);
      return;
    }
    if (swapsTools) {
      toolSwapped = true;
      log.accept("Tool swap for " + name() + ": +" + slot.toolSwapMs() + " ms");
    }
    long surcharge = slot.surchargeMs(workpiece().colour());
    if (surcharge > 0 && !surchargeLogged) {
      surchargeLogged = true;
      log.accept("Colour surcharge for " + name() + ": +" + surcharge + " ms per transition");
    }
    state = ended.state();
    apply(ended.effect());
    verbose("Entered " + state);
    transition++;
    if (transition == slot.transitions().size()) {
      completeWorkpiece();
    } else {
      beginTransition();
    }
  }

  private void completeWorkpiece() {
    processed++;
    previousColour = workpiece().colour();
    piece++;
    transition = 0;
    errorsOfPiece = 0;
    toolSwapped = false;
    surchargeLogged = false;
    if (piece == batch.size()) {
      running = false;
      log.accept("Finished: " + processed + " workpieces processed");
    } else {
      beginTransition();
    }
  }

  private void endWithError(Transition ended) {
    log.accept("Error on " + name() + " in " + ended.state() + ": " + message
        + (failingForGood ? " (not recoverable)" : " (recoverable)"));
    state = SlotState.ERROR;
    if (failingForGood) {
      fail("Fatal error on " + name() + ": " + message);
      return;
    }
    errors++;
    errorsOfPiece++;
    recovering = true;
    nextEventAt += config.errorRecoveryTimeMs();
  }

  private void endRecovery() {
    recovering = false;
    downtimeMs += config.errorRecoveryTimeMs();
    if (errorsOfPiece > config.maxRetriesPerPackage()) {
      fail("Fatal error on " + name() + ": " + message + ", no retries left");
      return;
    }
    log.accept("Retry " + errorsOfPiece + " for " + name());
    transition = 0;
    beginTransition();
  }

  private void fail(String line) {
    running = false;
    failureMessage = message;
    log.accept(line);
    log.accept("Ended after a permanent failure: " + processed + " workpieces processed");
  }

  private void verbose(String line) {
    if (config.verboseLog()) {
      log.accept(line);
    }
  }

  private void apply(Effect effect) {
    InternalState s = internals;
    boolean grabbed = s.itemGrabbed();
    boolean light = s.ovenLight();
    boolean inOven = s.itemInOven();
    boolean saw = s.sawRunning();
    InternalState.TurntablePosition table = s.turntablePosition();
    boolean onCantilever = s.itemOnCantilever();
    InternalState.CranePosition crane = s.cranePosition();
    int stored = s.storedItems();
    switch (effect) {
      case NONE -> {
      }
      case GRAB -> grabbed = true;
      case RELEASE -> grabbed = false;
      case RESET_OVEN_AND_TABLE -> {
        light = false;
        inOven = false;
        saw = false;
        table = InternalState.TurntablePosition.VACUUM;
      }
      case LOAD_OVEN -> inOven = true;
      case LIGHT_ON -> light = true;
      case UNLOAD_OVEN -> {
        light = false;
        inOven = false;
      }
      case TABLE_TO_VACUUM -> table = InternalState.TurntablePosition.VACUUM;
      case START_SAW -> {
        table = InternalState.TurntablePosition.SAW;
        saw = true;
      }
      case STOP_SAW_AND_TURN_TO_BELT -> {
        saw = false;
        table = InternalState.TurntablePosition.BELT;
      }
      case RESET_CRANE -> {
        onCantilever = false;
        crane = InternalState.CranePosition.HOME;
      }
      case CRANE_TO_CONVEYOR -> crane = InternalState.CranePosition.CONVEYOR;
      case PICK -> onCantilever = true;
      case CRANE_TO_RACK -> crane = InternalState.CranePosition.RACK;
      case STORE -> {
        onCantilever = false;
        stored++;
      }
      case CRANE_HOME -> crane = InternalState.CranePosition.HOME;
    }
    internals = new InternalState(grabbed, light, inOven, saw, table, onCantilever, crane, stored);
  }

  SlotKey slot() {
    return slot;
  }

  SlotState state() {
    return state;
  }

  InternalState internals() {
    return internals;
  }

  boolean started() {
    return started;
  }

  boolean running() {
    return running;
  }

  /** The message of the permanent failure, or null. */
  String failureMessage() {
    return failureMessage;
  }

  /** The plant time of the pending event. */
  long nextEventAt() {
    return nextEventAt;
  }

  /** The results so far (SRS Table 4.3). */
  SlotResult result() {
    long consumption = Math.round(DtpsConstants.ENERGY_PER_TRANSITION * executed
        + DtpsConstants.IDLE_DRAW * downtimeMs / 1000.0);
    // workpieces per hour of plant time, downtime included
    double throughput = processed == 0 ? 0 : processed * 3_600_000.0 / (plantMs + downtimeMs);
    return new SlotResult(processed, errors, downtimeMs, plantMs, consumption, throughput);
  }
}
