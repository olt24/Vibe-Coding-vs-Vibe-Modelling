package ftdt.sim;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.FtdtServerApplication;
import ftdt.ShortOfMemory;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.SimulatedTwin;
import ftdt.ingest.MachineCatalog;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The simulated twins and samples of runs driven with a clock that only moves when the test says so. */
class TwinMirrorTest extends FtdtSQLDBTestSetup {

  private static final long SEED = 7;
  private static final LocalDateTime START = LocalDateTime.of(2026, 3, 1, 10, 0);

  private long realMs;
  private final RunController controller =
      new RunController(() -> realMs * 1_000_000, () -> START.plusNanos(realMs * 1_000_000), new SharedRandom(SEED));

  TwinMirrorTest() {
    super(ClientSetup.of(0));
  }

  private static RunParameters parameters(int minutes, int speed, double interval) {
    return new RunParameters(0, 0, minutes, speed, interval, Collections.nCopies(6, 1.0));
  }

  private static void startBackend() {
    new FtdtServerApplication() {
      {
        initEntities();
      }
    };
  }

  private static List<SimulatedTwin> twins() {
    return FtdtManager.getSimulatedTwinList().stream()
        .sorted(Comparator.comparingLong(SimulatedTwin::getGemId))
        .collect(Collectors.toList());
  }

  private static SimulatedTwin twin(String machine) {
    return twins().stream().filter(t -> t.getMachineName().equals(machine)).findFirst().orElseThrow();
  }

  private static List<ActivitySample> samples(String machine, boolean simulated) {
    return FtdtManager.getActivitySampleList().stream()
        .filter(s -> s.getMachineName().equals(machine) && s.isSimulated() == simulated)
        .sorted(Comparator.comparingLong(ActivitySample::getGemId))
        .collect(Collectors.toList());
  }

  private void passUntil(long millis) {
    while (realMs < millis) {
      realMs += Math.min(250, millis - realMs);
      controller.tick();
    }
  }

  private static void assertInitial(SimulatedTwin twin, String stateName) {
    assertEquals(MachineState.IDLE, twin.getState());
    assertEquals(stateName, twin.getStateName());
    assertEquals(0, twin.getHeatLevel());
    assertEquals(0, twin.getOverloadPercent());
    assertEquals(0, twin.getOverheatingCounter());
  }

  @Test
  void aStartOfTheBackendLeavesSixInitialTwins() {
    getBackend().activate();
    startBackend();
    twin("VacuumGripper01").setOverheatingCounter(3);
    FtdtManager.simulatedTwinBuilder().machineName("HighBay01").stateName("x").build().orElseThrow();

    startBackend();

    assertEquals(MachineCatalog.machineNames(),
        twins().stream().map(SimulatedTwin::getMachineName).collect(Collectors.toList()));
    for (MachineModel model : MachineModel.MACHINES) {
      assertInitial(twin(model.machine()), model.initial().name());
    }
  }

  @Test
  void theTwinsFollowTheMachinesOfTheRun() {
    getBackend().activate();
    startBackend();
    controller.start(parameters(30, 10, 1.0));
    SimulationEngine expected =
        new SimulationEngine(30 * 60_000, 1.0, Collections.nCopies(6, 1.0), new SharedRandom(SEED));
    assertEquals(MachineState.RUNNING, twin("SortingLine01").getState());
    assertEquals("Running", twin("SortingLine01").getStateName());

    for (long real = 3_000; real <= 60_000; real += 3_000) {
      passUntil(real);
      expected.advanceTo(real * 10);
      for (String machine : MachineCatalog.machineNames()) {
        SimulatedTwin shown = twin(machine);
        assertEquals(expected.state(machine), shown.getState(), machine + " at " + real);
        assertEquals(expected.stateName(machine), shown.getStateName(), machine);
        assertEquals(expected.heatLevel(machine), shown.getHeatLevel(), machine);
        assertEquals(TwinMirror.overloadPercent(shown.getHeatLevel()), shown.getOverloadPercent(), machine);
      }
    }
  }

  @Test
  void anOverheatingMachineShowsItAndCountsIt() {
    getBackend().activate();
    startBackend();
    // the run of AC-4, in which VacuumGripper01 overheats
    controller.start(new RunParameters(0, 1, 0, 10, 1.5, Collections.nCopies(6, 1.0)));

    while (twin("VacuumGripper01").getOverheatingCounter() == 0) {
      assertTrue(realMs < 360_000, "VacuumGripper01 never overheated");
      passUntil(realMs + 250);
    }

    SimulatedTwin gripper = twin("VacuumGripper01");
    assertEquals(MachineState.OVERHEATED, gripper.getState());
    assertEquals(1, gripper.getOverheatingCounter());
    // MOD-6 resets the heat level as the event is counted
    assertEquals(0, gripper.getHeatLevel());
    assertEquals(0, gripper.getOverloadPercent());
  }

  @Test
  void dropsOldSimulatedSamplesAlthoughTheCacheWasEmptied() {
    getBackend().activate();
    startBackend();
    controller.start(parameters(30, 1, 5.0));
    passUntil(60_000);

    ShortOfMemory.emptySoftReferences();
    passUntil(65_000);

    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(60, samples(machine, true).size(), machine);
    }
  }

  @Test
  void aRunAndTheLiveLineDoNotTouchEachOther() {
    getBackend().activate();
    startBackend();
    HighBayTwin live = FtdtManager.getHighBayTwinList().get(0);
    controller.start(parameters(30, 10, 1.0));

    // as the live synchronisation does for a message
    live.setHorizontal(77L);
    live.setState(MachineState.OVERHEATED);
    passUntil(10_000);

    assertEquals(77L, live.getHorizontal());
    assertEquals(MachineState.OVERHEATED, live.getState());
    assertTrue(twin("HighBay01").getState() != MachineState.OVERHEATED);
    assertTrue(samples("HighBay01", false).isEmpty());
  }

  @Test
  void overloadIsTheHeatLevelInPercentOfTheThreshold() {
    getBackend().activate();
    startBackend();
    SimulatedTwin gripper = twin("VacuumGripper01");

    TwinMirror.show(gripper, MachineState.OVERHEATED, gripper.getStateName(), 21, 1);

    assertEquals(105, twin("VacuumGripper01").getOverloadPercent());
    assertEquals(1, twin("VacuumGripper01").getOverheatingCounter());
    assertEquals(25, TwinMirror.overloadPercent(5));
    assertEquals(100, TwinMirror.overloadPercent(SimConstants.HEAT_THRESHOLD));
  }

  @Test
  void theNextRunStartsAfresh() {
    getBackend().activate();
    startBackend();
    controller.start(new RunParameters(0, 1, 0, 100, 1.5, Collections.nCopies(6, 1.0)));
    passUntil(36_000);
    assertTrue(twins().stream().anyMatch(t -> t.getOverheatingCounter() > 0));
    List<Long> earlier = FtdtManager.getActivitySampleList().stream()
        .map(ActivitySample::getGemId).collect(Collectors.toList());

    controller.start(parameters(30, 1, 5.0));

    assertTrue(twins().stream().allMatch(t -> t.getOverheatingCounter() == 0 && t.getHeatLevel() == 0));
    assertEquals(6, twins().size());
    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(1, samples(machine, true).size(), machine);
      assertFalse(earlier.contains(samples(machine, true).get(0).getGemId()));
    }
  }

  @Test
  void keepsTheNewest60SimulatedSamplesApartFromTheLiveOnes() {
    getBackend().activate();
    startBackend();
    FtdtManager.activitySampleBuilder()
        .machineName("SortingLine01").timestamp(START).running(true).build().orElseThrow();

    controller.start(parameters(30, 1, 5.0));
    assertTrue(samples("SortingLine01", true).get(0).isRunning());
    passUntil(10_000);
    assertEquals(11, samples("SortingLine01", true).size());
    passUntil(90_000);

    for (String machine : MachineCatalog.machineNames()) {
      List<ActivitySample> own = samples(machine, true);
      assertEquals(60, own.size(), machine);
      List<LocalDateTime> times = new ArrayList<>();
      own.forEach(s -> times.add(s.getTimestamp()));
      assertEquals(START.plusSeconds(31), times.get(0));
      assertEquals(START.plusSeconds(90), times.get(59));
    }
    assertEquals(1, samples("SortingLine01", false).size());

    controller.stop();
    startBackend();

    assertEquals(1, FtdtManager.getActivitySampleList().size());
  }
}
