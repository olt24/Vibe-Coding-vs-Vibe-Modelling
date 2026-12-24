package ftdt.sim;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.MachineState;
import ftdt.SimulatedTwin;
import ftdt.ingest.MachineCatalog;
import jsweet.lang.Erased;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

/**
 * Keeps the six {@code SimulatedTwin} objects and the simulated activity samples in step with a run,
 * so that views can show the simulated line (MON-5). Live twins and live samples are never touched.
 * One mirror belongs to one run; its first update replaces whatever the run before left.
 */
@Erased
public final class TwinMirror {

  /** How many simulated samples a machine keeps, as many as of live ones. */
  static final int SAMPLES_KEPT = 60;
  private static final long SAMPLE_INTERVAL_MS = 1000;

  /** The twin of each machine, loaded when first needed. */
  private Map<String, SimulatedTwin> twins;
  /*
   * The samples of each machine, oldest first. The objects are kept, not just their IDs: the manager
   * only holds them softly, and its delete fails for one it has let go.
   */
  private final Map<String, Deque<ActivitySample>> samples = new LinkedHashMap<>();
  private long nextSampleMs;

  /** Leaves exactly one twin per machine in its initial values, and no simulated sample. */
  public static void initialise() {
    Map<String, SimulatedTwin> twins = twinPerMachine();
    for (MachineModel model : MachineModel.MACHINES) {
      show(twins.get(model.machine()), MachineState.IDLE, model.initial().name(), 0, 0);
    }
    deleteSamples();
  }

  /** Removes the simulated samples of earlier runs. */
  static void deleteSamples() {
    // held until deleted, see the samples of a mirror
    List<ActivitySample> simulated = new ArrayList<>();
    for (ActivitySample sample : FtdtManager.getActivitySampleList()) {
      if (sample.isSimulated()) {
        simulated.add(sample);
      }
    }
    simulated.forEach(sample -> FtdtManager.deleteActivitySample(sample.getGemId()));
  }

  /** The heat level in percent of {@code HEAT_THRESHOLD}, rounded (MON-3). */
  static int overloadPercent(int heatLevel) {
    return (int) Math.round(heatLevel * 100.0 / SimConstants.HEAT_THRESHOLD);
  }

  /** Brings the twins up to date with the machines of the engine; only changes are written. */
  void update(SimulationEngine engine) {
    if (twins == null) {
      twins = twinPerMachine();
    }
    for (String machine : MachineCatalog.machineNames()) {
      show(twins.get(machine), engine.state(machine), engine.stateName(machine), engine.heatLevel(machine),
          engine.overheatingCounter(machine));
    }
  }

  /**
   * Records for every machine whether it is running, once per second of real time from the start of
   * the run, and drops all but the newest samples.
   *
   * @param elapsedMs the real time since the start of the run
   */
  void sample(SimulationEngine engine, long elapsedMs, LocalDateTime time) {
    if (elapsedMs < nextSampleMs) {
      return;
    }
    nextSampleMs += SAMPLE_INTERVAL_MS;
    if (nextSampleMs <= elapsedMs) {
      // after a pause the missed seconds are not made up for
      nextSampleMs = elapsedMs + SAMPLE_INTERVAL_MS;
    }
    for (String machine : MachineCatalog.machineNames()) {
      ActivitySample sample = FtdtManager.activitySampleBuilder()
          .machineName(machine)
          .timestamp(time.truncatedTo(ChronoUnit.MICROS))
          .running(engine.state(machine) == MachineState.RUNNING)
          .simulated(true)
          .build()
          .orElseThrow();
      Deque<ActivitySample> own = samples.computeIfAbsent(machine, name -> new ArrayDeque<>());
      own.addLast(sample);
      while (own.size() > SAMPLES_KEPT) {
        FtdtManager.deleteActivitySample(own.removeFirst().getGemId());
      }
    }
  }

  static void show(SimulatedTwin twin, MachineState state, String stateName, int heatLevel,
                   int overheatingCounter) {
    if (twin.getState() != state) {
      twin.setState(state);
    }
    if (!stateName.equals(twin.getStateName())) {
      twin.setStateName(stateName);
    }
    if (twin.getHeatLevel() != heatLevel) {
      twin.setHeatLevel(heatLevel);
    }
    if (twin.getOverloadPercent() != overloadPercent(heatLevel)) {
      twin.setOverloadPercent(overloadPercent(heatLevel));
    }
    if (twin.getOverheatingCounter() != overheatingCounter) {
      twin.setOverheatingCounter(overheatingCounter);
    }
  }

  /** The twin of every machine: the oldest stored one, or a new one; any other is deleted. */
  private static Map<String, SimulatedTwin> twinPerMachine() {
    List<SimulatedTwin> surplus = new ArrayList<>(FtdtManager.getSimulatedTwinList());
    Map<String, SimulatedTwin> kept = new LinkedHashMap<>();
    for (MachineModel model : MachineModel.MACHINES) {
      SimulatedTwin own = null;
      for (SimulatedTwin twin : surplus) {
        if (model.machine().equals(twin.getMachineName()) && (own == null || twin.getGemId() < own.getGemId())) {
          own = twin;
        }
      }
      if (own == null) {
        own = FtdtManager.simulatedTwinBuilder()
            .machineName(model.machine())
            .stateName(model.initial().name())
            .build()
            .orElseThrow();
      } else {
        surplus.remove(own);
      }
      kept.put(model.machine(), own);
    }
    surplus.stream().map(SimulatedTwin::getGemId).toList().forEach(FtdtManager::deleteSimulatedTwin);
    return kept;
  }
}
