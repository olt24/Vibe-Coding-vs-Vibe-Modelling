package dtps.simulation;

import java.time.Duration;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs of the engine for tests, with everything it reports. */
final class Runs {

  /** Parameters like the defaults of SRS Table 3.3, changed by name. */
  static final class Setup {
    int speed = 10_000;
    boolean full = true;
    List<SlotType> slots = RunParameters.allSlots();
    double errorChance;
    double nonRecoverableChance;
    int retries = 2;
    long recoveryMs = 10_000;
    int red = 1;
    int blue = 1;
    BatchOrder order = BatchOrder.COLOR_SORTED;
    long seed = 1;
    boolean verbose;

    Setup speed(int value) {
      speed = value;
      return this;
    }

    Setup partial(SlotType... types) {
      full = false;
      slots = List.of(types);
      return this;
    }

    Setup errors(double chance, double nonRecoverable) {
      errorChance = chance;
      nonRecoverableChance = nonRecoverable;
      return this;
    }

    Setup recovery(int retriesPerPackage, long milliseconds) {
      retries = retriesPerPackage;
      recoveryMs = milliseconds;
      return this;
    }

    Setup workpieces(int redCount, int blueCount) {
      red = redCount;
      blue = blueCount;
      return this;
    }

    Setup order(BatchOrder value, long seedValue) {
      order = value;
      seed = seedValue;
      return this;
    }

    Setup verbose() {
      verbose = true;
      return this;
    }

    RunParameters parameters() {
      return new RunParameters(speed, full, slots, errorChance, nonRecoverableChance, retries, recoveryMs, red,
          blue, order, seed, verbose);
    }
  }

  static final class Record implements SimulationObserver {
    final Map<SlotType, SlotResult> results = new EnumMap<>(SlotType.class);
    final Map<SlotType, ProcessState> states = new EnumMap<>(SlotType.class);
    final Map<SlotType, SlotInternals> internals = new EnumMap<>(SlotType.class);
    final Map<SlotType, ActionLog> logs = new EnumMap<>(SlotType.class);
    final Map<SlotType, List<String>> lines = new EnumMap<>(SlotType.class);
    final List<SlotType> started = new ArrayList<>();
    final List<SlotType> ended = new ArrayList<>();
    final List<String> trace = new ArrayList<>();
    RunResult run;

    @Override
    public void slotStarted(SlotType slot, SlotResult result) {
      started.add(slot);
      states.put(slot, ProcessState.INIT);
      results.put(slot, result);
    }

    @Override
    public void stateEntered(SlotType slot, ProcessState state, SlotInternals copy) {
      states.put(slot, state);
      internals.put(slot, copy);
      trace.add(slot + " " + state);
    }

    @Override
    public void logged(SlotType slot, String line, ActionLog log) {
      logs.put(slot, log);
      // without the timestamp
      lines.computeIfAbsent(slot, s -> new ArrayList<>()).add(line.substring(13));
    }

    @Override
    public void resultChanged(SlotType slot, SlotResult result) {
      results.put(slot, result);
    }

    @Override
    public void slotEnded(SlotType slot, SlotResult result) {
      ended.add(slot);
      results.put(slot, result);
    }

    @Override
    public void runEnded(RunResult result) {
      run = result;
    }

    long linesStartingWith(SlotType slot, String start) {
      return lines.getOrDefault(slot, List.of()).stream().filter(line -> line.startsWith(start)).count();
    }

    String lastLine(SlotType slot) {
      List<String> all = lines.get(slot);
      return all.get(all.size() - 1);
    }
  }

  static Record execute(Setup setup) {
    Record record = new Record();
    SimulationEngine engine = new SimulationEngine(setup.parameters(), record);
    engine.start();
    await(engine, Duration.ofSeconds(60));
    return record;
  }

  static void await(SimulationEngine engine, Duration timeout) {
    try {
      assertTrue(engine.awaitEnd(timeout), "the run did not end within " + timeout);
    } catch (InterruptedException e) {
      throw new AssertionError(e);
    }
  }

  private Runs() {
  }
}
