/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.FtdtManager;
import ftdt.Colour;
import ftdt.MachineState;
import ftdt.SimPackage;
import ftdt.SimulatedActivitySample;
import ftdt.SimulatedTwin;
import ftdt.SimulationService;
import ftdt.sim.MachineModel;
import ftdt.sim.PackageSnapshot;
import ftdt.sim.RunProgress;
import ftdt.sim.TwinSnapshot;
import java.time.LocalDateTime;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;

/**
 * Writes the state of the run control into the generated singleton {@code SimulationService}.
 * Only values that differ are written, because the generated database layer stores one update
 * per attribute.
 */
@jsweet.lang.Erased
public final class SingletonRunStatusSink implements RunStatusSink {

  /** The mirrored packages by identifier; used only under the lock of the run controller. */
  private final Map<Long, SimPackage> mirrored = new HashMap<>();

  /** The activity samples are written on every SAMPLE_EVERY-th push, about once a second. */
  static final int SAMPLE_EVERY = 4;

  /** The newest samples kept per machine, as many as the monitoring chart shows. */
  static final int SAMPLE_LIMIT = 60;

  private final Map<String, SimulatedTwin> twinsByName = new HashMap<>();
  private final Map<String, ArrayDeque<SimulatedActivitySample>> samples = new HashMap<>();
  private int pushes;

  @Override
  public void setStatusMessage(String message) {
    SimulationService service = FtdtManager.getSimulationService();
    if (!Objects.equals(service.getStatusMessage(), message)) {
      service.setStatusMessage(message);
    }
  }

  @Override
  public void runStarted(long runId, long totalSimSeconds) {
    SimulationService service = FtdtManager.getSimulationService();
    if (!Objects.equals(service.getStatusMessage(), "")) {
      service.setStatusMessage("");
    }
    service.setActiveRunId(runId);
    service.setTotalSimSeconds(totalSimSeconds);
    service.setRunActive(true);
  }

  @Override
  public void progress(RunProgress p) {
    SimulationService s = FtdtManager.getSimulationService();
    if (s.getElapsedSimSeconds() != p.getElapsedSimSeconds()) {
      s.setElapsedSimSeconds(p.getElapsedSimSeconds());
    }
    if (s.getExpectedPackages() != p.getExpectedPackages()) {
      s.setExpectedPackages(p.getExpectedPackages());
    }
    if (s.getGeneratedPackages() != p.getGeneratedPackages()) {
      s.setGeneratedPackages(p.getGeneratedPackages());
    }
    if (s.getCompletedPackages() != p.getCompletedPackages()) {
      s.setCompletedPackages(p.getCompletedPackages());
    }
    if (s.getOverheatingEvents() != p.getOverheatingEvents()) {
      s.setOverheatingEvents(p.getOverheatingEvents());
    }
    if (s.getPackagesRed() != p.getPackagesRed()) {
      s.setPackagesRed(p.getPackagesRed());
    }
    if (s.getPackagesBlue() != p.getPackagesBlue()) {
      s.setPackagesBlue(p.getPackagesBlue());
    }
    if (s.getPackagesWhite() != p.getPackagesWhite()) {
      s.setPackagesWhite(p.getPackagesWhite());
    }
    if (s.getAverageLeadTimeSeconds() != p.getAverageLeadTimeSeconds()) {
      s.setAverageLeadTimeSeconds(p.getAverageLeadTimeSeconds());
    }
    if (s.getRealThroughput() != p.getRealThroughput()) {
      s.setRealThroughput(p.getRealThroughput());
    }
  }

  /** At start-up no run is active, whatever the stored singleton says after a crash. */
  public void resetRunState() {
    SimulationService service = FtdtManager.getSimulationService();
    if (service.isRunActive()) {
      service.setRunActive(false);
    }
    if (service.getActiveRunId() != 0L) {
      service.setActiveRunId(0L);
    }
  }

  @Override
  public void runEnded(long runId) {
    SimulationService service = FtdtManager.getSimulationService();
    service.setRunActive(false);
    service.setActiveRunId(0L);
    service.setLastEndedRunId(runId);
  }

  @Override
  public void clearPackages() {
    List<Long> ids = new ArrayList<>(FtdtManager.getSimPackageList().getIDs());
    for (Long id : ids) {
      // after a restart the stored object is not loaded; the generated delete needs it loaded
      FtdtManager.getSimPackageSure(id);
      FtdtManager.deleteSimPackage(id);
    }
    mirrored.clear();
  }

  /**
   * Makes the stored {@code SimPackage} objects equal to the snapshots: creates new ones, updates
   * changed ones and deletes the ones that are no longer among the most recent packages.
   */
  @Override
  public void packages(List<PackageSnapshot> snapshots) {
    Set<Long> keep = new HashSet<>();
    for (PackageSnapshot snapshot : snapshots) {
      Long id = snapshot.getPackageId();
      keep.add(id);
      Colour colour = Colour.valueOf(snapshot.getColour().name());
      SimPackage stored = mirrored.get(id);
      if (stored == null) {
        stored = FtdtManager.simPackageBuilder().packageId(snapshot.getPackageId()).colour(colour)
            .machineName(snapshot.getMachineName()).progressPercent(snapshot.getProgressPercent())
            .completed(snapshot.isCompleted()).build().get();
        mirrored.put(id, stored);
        continue;
      }
      if (!Objects.equals(stored.getMachineName(), snapshot.getMachineName())) {
        stored.setMachineName(snapshot.getMachineName());
      }
      if (stored.getProgressPercent() != snapshot.getProgressPercent()) {
        stored.setProgressPercent(snapshot.getProgressPercent());
      }
      if (stored.isCompleted() != snapshot.isCompleted()) {
        stored.setCompleted(snapshot.isCompleted());
      }
    }
    Iterator<Map.Entry<Long, SimPackage>> it = mirrored.entrySet().iterator();
    while (it.hasNext()) {
      Map.Entry<Long, SimPackage> entry = it.next();
      if (!keep.contains(entry.getKey())) {
        FtdtManager.deleteSimPackage(entry.getValue().getGemId());
        it.remove();
      }
    }
  }

  // --- simulated twins (MON-5) ----------------------------------------------------------------

  /** At start-up: makes sure every machine has its simulated twin and removes old samples. */
  public void initTwins() {
    ensureTwins();
    deleteSamples();
  }

  /** Loads the stored simulated twins and creates the missing ones, in process order. */
  private void ensureTwins() {
    if (twinsByName.size() == MachineModel.machineCount()) {
      return;
    }
    for (Long id : new ArrayList<>(FtdtManager.getSimulatedTwinList().getIDs())) {
      SimulatedTwin twin = FtdtManager.getSimulatedTwinSure(id);
      twinsByName.put(twin.getMachineName(), twin);
    }
    for (String name : MachineModel.machineNames()) {
      if (!twinsByName.containsKey(name)) {
        twinsByName.put(name, FtdtManager.simulatedTwinBuilder().machineName(name)
            .state(MachineState.IDLE).stateName("").heatLevel(0).overloadPercent(0)
            .overheatingCounter(0).build().get());
      }
    }
  }

  private void deleteSamples() {
    for (Long id : new ArrayList<>(FtdtManager.getSimulatedActivitySampleList().getIDs())) {
      FtdtManager.getSimulatedActivitySampleSure(id); // load it first, see clearPackages
      FtdtManager.deleteSimulatedActivitySample(id);
    }
    samples.clear();
    pushes = 0;
  }

  @Override
  public void resetTwins() {
    ensureTwins();
    deleteSamples();
    for (SimulatedTwin twin : twinsByName.values()) {
      write(twin, MachineState.IDLE, "", 0, 0, 0);
    }
  }

  @Override
  public void twins(List<TwinSnapshot> snapshots) {
    ensureTwins();
    boolean sample = pushes % SAMPLE_EVERY == 0;
    pushes++;
    LocalDateTime now = LocalDateTime.now();
    for (TwinSnapshot snapshot : snapshots) {
      SimulatedTwin twin = twinsByName.get(snapshot.getMachineName());
      if (twin == null) {
        continue;
      }
      MachineState state = MachineState.valueOf(snapshot.getState().name());
      write(twin, state, snapshot.getStateName(), snapshot.getHeatLevel(),
          snapshot.getOverloadPercent(), snapshot.getOverheatingCounter());
      if (sample) {
        addSample(snapshot.getMachineName(), now, state == MachineState.RUNNING);
      }
    }
  }

  /** Writes only the values that differ, because every write is a database update. */
  private static void write(SimulatedTwin twin, MachineState state, String stateName, int heat,
      int overload, int counter) {
    if (twin.getState() != state) {
      twin.setState(state);
    }
    if (!Objects.equals(twin.getStateName(), stateName)) {
      twin.setStateName(stateName);
    }
    if (twin.getHeatLevel() != heat) {
      twin.setHeatLevel(heat);
    }
    if (twin.getOverloadPercent() != overload) {
      twin.setOverloadPercent(overload);
    }
    if (twin.getOverheatingCounter() != counter) {
      twin.setOverheatingCounter(counter);
    }
  }

  private void addSample(String machine, LocalDateTime time, boolean running) {
    ArrayDeque<SimulatedActivitySample> kept =
        samples.computeIfAbsent(machine, k -> new ArrayDeque<>());
    kept.addLast(FtdtManager.simulatedActivitySampleBuilder().machineName(machine)
        .timestamp(time).running(running).build().get());
    while (kept.size() > SAMPLE_LIMIT) {
      FtdtManager.deleteSimulatedActivitySample(kept.pollFirst().getGemId());
    }
  }
}
