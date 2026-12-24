package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.MachineState;
import ftdt.SimulatedSample;
import ftdt.SimulatedTwin;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Keeps the six {@link SimulatedTwin} objects in line with the simulation and writes the
 * simulated activity samples (one per machine and second, newest 60 per machine kept), so the
 * Monitoring page can show the simulation exactly like the live twins. Only attributes that
 * changed are written.
 */
@jsweet.lang.Erased
public final class SimulatedTwinMirror implements TwinMirror {

  /** Samples kept per machine, like the live activity samples. */
  static final int SAMPLES_PER_MACHINE = 60;

  /** Real time between two samples in ms. */
  static final long SAMPLE_INTERVAL_MS = 1000L;

  private final SimulatedTwin[] twins = new SimulatedTwin[SimConstants.MACHINES.size()];
  private final Map<String, List<SimulatedSample>> samples = new HashMap<>();
  private long lastSampleMs = -1;
  private int lastSyncWrites;

  /** The overload in percent: heat level divided by the threshold, times 100, rounded. */
  public static int overloadPercent(int heatLevel) {
    return (int) Math.round(heatLevel * 100.0 / SimConstants.HEAT_THRESHOLD);
  }

  /** Number of creations, attribute changes and samples written or deleted by the last sync. */
  public synchronized int lastSyncWrites() {
    return lastSyncWrites;
  }

  private static MachineState machineState(TwinState state) {
    switch (state) {
      case RUNNING:
        return MachineState.RUNNING;
      case OVERHEATED:
        return MachineState.OVERHEATED;
      default:
        return MachineState.IDLE;
    }
  }

  // ------------------------------------------------------------------ reset

  @Override
  public synchronized void reset() {
    for (SimulatedSample s : new ArrayList<>(FtdtManager.getSimulatedSampleList())) {
      FtdtManager.deleteSimulatedSample(s.getGemId());
    }
    samples.clear();
    lastSampleMs = -1;

    // keep one twin per machine, remove duplicates and twins of unknown machines
    Map<String, SimulatedTwin> existing = new HashMap<>();
    for (SimulatedTwin t : new ArrayList<>(FtdtManager.getSimulatedTwinList())) {
      String name = t.getMachineName();
      if (SimConstants.MACHINES.contains(name) && !existing.containsKey(name)) {
        existing.put(name, t);
      } else {
        FtdtManager.deleteSimulatedTwin(t.getGemId());
      }
    }
    for (int i = 0; i < twins.length; i++) {
      String machine = SimConstants.MACHINES.get(i);
      String initial = MachineModel.of(i).initialState();
      SimulatedTwin t = existing.get(machine);
      if (t == null) {
        t = FtdtManager.simulatedTwinBuilder().machineName(machine).state(MachineState.IDLE)
            .stateName(initial).heatLevel(0).overloadPercent(0).overheatingCounter(0)
            .build().get();
      } else {
        t.setState(MachineState.IDLE);
        t.setStateName(initial);
        t.setHeatLevel(0);
        t.setOverloadPercent(0);
        t.setOverheatingCounter(0);
      }
      twins[i] = t;
    }
  }

  // ------------------------------------------------------------------ sync

  @Override
  public synchronized void sync(TwinSource source, long nowRealMs) {
    if (twins[0] == null) {
      reset();
    }
    lastSyncWrites = 0;
    for (int i = 0; i < twins.length; i++) {
      SimulatedTwin t = twins[i];
      MachineState state = machineState(source.twinState(i));
      String stateName = source.stateName(i);
      int heat = source.heatLevel(i);
      int overload = overloadPercent(heat);
      int counter = source.overheatingCounter(i);
      if (t.getState() != state) {
        t.setState(state);
        lastSyncWrites++;
      }
      if (!stateName.equals(t.getStateName())) {
        t.setStateName(stateName);
        lastSyncWrites++;
      }
      if (t.getHeatLevel() != heat) {
        t.setHeatLevel(heat);
        lastSyncWrites++;
      }
      if (t.getOverloadPercent() != overload) {
        t.setOverloadPercent(overload);
        lastSyncWrites++;
      }
      if (t.getOverheatingCounter() != counter) {
        t.setOverheatingCounter(counter);
        lastSyncWrites++;
      }
    }
    if (lastSampleMs < 0 || nowRealMs - lastSampleMs >= SAMPLE_INTERVAL_MS) {
      lastSampleMs = nowRealMs;
      writeSamples(source);
    }
  }

  private void writeSamples(TwinSource source) {
    LocalDateTime now = LocalDateTime.now();
    for (int i = 0; i < twins.length; i++) {
      String machine = SimConstants.MACHINES.get(i);
      List<SimulatedSample> own = samples.get(machine);
      if (own == null) {
        own = new ArrayList<>();
        samples.put(machine, own);
      }
      own.add(FtdtManager.simulatedSampleBuilder().machineName(machine).timestamp(now)
          .running(source.twinState(i) == TwinState.RUNNING).build().get());
      lastSyncWrites++;
      while (own.size() > SAMPLES_PER_MACHINE) {
        FtdtManager.deleteSimulatedSample(own.remove(0).getGemId());
        lastSyncWrites++;
      }
    }
  }
}
