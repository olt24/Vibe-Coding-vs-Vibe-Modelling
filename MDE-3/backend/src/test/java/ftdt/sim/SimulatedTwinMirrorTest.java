package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineState;
import ftdt.SimulatedSample;
import ftdt.SimulatedTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The simulated twins and their samples (SRS MON-5, MON-3) with the mock manager. */
class SimulatedTwinMirrorTest extends FtdtMockTestSetup {

  SimulatedTwinMirrorTest() {
    super(ClientSetup.of(0));
  }

  /** Values the engine never shows, to test the mapping (heat level 21 is reset at once). */
  static final class StubSource implements TwinSource {
    final TwinState[] states = new TwinState[6];
    final String[] names = new String[6];
    final int[] heat = new int[6];
    final int[] counters = new int[6];

    StubSource() {
      Arrays.fill(states, TwinState.IDLE);
      for (int i = 0; i < 6; i++) {
        names[i] = MachineModel.of(i).initialState();
      }
    }

    @Override
    public TwinState twinState(int machine) {
      return states[machine];
    }

    @Override
    public String stateName(int machine) {
      return names[machine];
    }

    @Override
    public int heatLevel(int machine) {
      return heat[machine];
    }

    @Override
    public int overheatingCounter(int machine) {
      return counters[machine];
    }
  }

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static Map<String, SimulatedTwin> twins() {
    Map<String, SimulatedTwin> map = new HashMap<>();
    for (SimulatedTwin t : FtdtManager.getSimulatedTwinList()) {
      map.put(t.getMachineName(), t);
    }
    return map;
  }

  private static List<SimulatedSample> samplesOf(String machine) {
    List<SimulatedSample> own = new ArrayList<>();
    for (SimulatedSample s : FtdtManager.getSimulatedSampleList()) {
      if (machine.equals(s.getMachineName())) {
        own.add(s);
      }
    }
    return own;
  }

  // ----------------------------------------------------------------- overload

  @Test
  void theOverloadIsTheHeatLevelInPercentOfTheThreshold() {
    assertEquals(0, SimulatedTwinMirror.overloadPercent(0));
    assertEquals(5, SimulatedTwinMirror.overloadPercent(1));
    assertEquals(50, SimulatedTwinMirror.overloadPercent(10));
    assertEquals(100, SimulatedTwinMirror.overloadPercent(20));
    assertEquals(105, SimulatedTwinMirror.overloadPercent(21));
  }

  @Test
  void heatLevel21ShowsOverload105AndTheCounterOfTheEvent() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    mirror.reset();
    StubSource source = new StubSource();
    source.heat[MachineModel.VACUUM_GRIPPER_01] = 21;
    source.counters[MachineModel.VACUUM_GRIPPER_01] = 1;
    source.states[MachineModel.VACUUM_GRIPPER_01] = TwinState.OVERHEATED;
    mirror.sync(source, 0);
    SimulatedTwin t = twins().get("VacuumGripper01");
    assertEquals(21, t.getHeatLevel());
    assertEquals(105, t.getOverloadPercent());
    assertEquals(1, t.getOverheatingCounter());
    assertEquals(MachineState.OVERHEATED, t.getState());
    assertEquals(0, twins().get("SortingLine01").getOverloadPercent());
  }

  // ----------------------------------------------------------------- reset

  @Test
  void resetCreatesSixTwinsInProcessOrderInTheirInitialState() {
    getBackend().activate();
    new SimulatedTwinMirror().reset();
    List<SimulatedTwin> list = new ArrayList<>(FtdtManager.getSimulatedTwinList());
    assertEquals(6, list.size());
    list.sort((a, b) -> Long.compare(a.getGemId(), b.getGemId()));
    for (int i = 0; i < 6; i++) {
      SimulatedTwin t = list.get(i);
      assertEquals(SimConstants.MACHINES.get(i), t.getMachineName(), "process order");
      assertEquals(MachineState.IDLE, t.getState());
      assertEquals(MachineModel.of(i).initialState(), t.getStateName());
      assertEquals(0, t.getHeatLevel());
      assertEquals(0, t.getOverloadPercent());
      assertEquals(0, t.getOverheatingCounter());
    }
  }

  @Test
  void resetIsRepeatableKeepsTheTwinsAndRestoresTheInitialValues() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    mirror.reset();
    long idBefore = twins().get("HighBay01").getGemId();
    StubSource source = new StubSource();
    source.heat[MachineModel.HIGH_BAY] = 12;
    source.counters[MachineModel.HIGH_BAY] = 3;
    source.states[MachineModel.HIGH_BAY] = TwinState.RUNNING;
    source.names[MachineModel.HIGH_BAY] = "StoringPacket";
    mirror.sync(source, 0);
    assertEquals(60, twins().get("HighBay01").getOverloadPercent());

    mirror.reset();
    assertEquals(6, FtdtManager.getSimulatedTwinList().size(), "no duplicates");
    SimulatedTwin hb = twins().get("HighBay01");
    assertEquals(idBefore, (long) hb.getGemId(), "the same object");
    assertEquals(0, hb.getHeatLevel());
    assertEquals(0, hb.getOverloadPercent());
    assertEquals(0, hb.getOverheatingCounter());
    assertEquals(MachineState.IDLE, hb.getState());
    assertEquals("NotReadyToReceive", hb.getStateName());
  }

  @Test
  void aFreshMirrorRepairsDuplicatesAndUnknownTwinsLeftByAnEarlierBackend() {
    getBackend().activate();
    new SimulatedTwinMirror().reset();
    FtdtManager.simulatedTwinBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .stateName("x").heatLevel(0).overloadPercent(0).overheatingCounter(0).build().get();
    FtdtManager.simulatedTwinBuilder().machineName("Nobody").state(MachineState.IDLE)
        .stateName("x").heatLevel(0).overloadPercent(0).overheatingCounter(0).build().get();
    assertEquals(8, FtdtManager.getSimulatedTwinList().size());
    new SimulatedTwinMirror().reset();
    assertEquals(6, FtdtManager.getSimulatedTwinList().size());
    assertEquals(6, twins().size());
    assertFalse(twins().containsKey("Nobody"));
  }

  // ----------------------------------------------------------------- following the engine

  @Test
  void theStateAndTheStateNameFollowTheEngine() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    mirror.sync(e, 0);
    assertEquals(MachineState.RUNNING, twins().get("SortingLine01").getState());
    assertEquals("Running", twins().get("SortingLine01").getStateName());
    assertEquals(MachineState.IDLE, twins().get("VacuumGripper02").getState());
    assertEquals("P1", twins().get("VacuumGripper02").getStateName());
    e.advanceTo(5_280);
    mirror.sync(e, 250);
    assertEquals(MachineState.IDLE, twins().get("SortingLine01").getState());
    assertTrue(twins().get("SortingLine01").getStateName().startsWith("WaitingOutgoing"));
    assertEquals(MachineState.RUNNING, twins().get("VacuumGripper02").getState());
    assertEquals("P1toP2", twins().get("VacuumGripper02").getStateName());
  }

  @Test
  void aRealOverheatingEventShowsAsStateCounterAndReset() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    // AC-4: two overheating events, both at VacuumGripper01
    SimulationEngine probe = new SimulationEngine(60 * 60_000L, 1.5, ones(), new SharedRandom(42));
    probe.advanceTo(60 * 60_000L);
    OverheatingEvent first = probe.overheatingEvents().get(0);
    assertEquals(MachineModel.VACUUM_GRIPPER_01, first.machine());

    SimulationEngine e = new SimulationEngine(60 * 60_000L, 1.5, ones(), new SharedRandom(42));
    mirror.reset();
    e.advanceTo(first.timeMs() - 1);
    mirror.sync(e, 0);
    assertEquals(0, twins().get("VacuumGripper01").getOverheatingCounter());
    assertEquals(SimConstants.HEAT_THRESHOLD, twins().get("VacuumGripper01").getHeatLevel());
    assertEquals(100, twins().get("VacuumGripper01").getOverloadPercent(), "at the threshold");

    e.advanceTo(first.timeMs());
    mirror.sync(e, 250);
    SimulatedTwin t = twins().get("VacuumGripper01");
    assertEquals(MachineState.OVERHEATED, t.getState());
    assertEquals(1, t.getOverheatingCounter());
    assertEquals(0, t.getHeatLevel(), "the engine resets the heat at the event");
    assertEquals(0, t.getOverloadPercent());
    for (String other : Arrays.asList("SortingLine01", "HighBay01")) {
      assertEquals(0, twins().get(other).getOverheatingCounter());
    }
  }

  @Test
  void unchangedValuesCauseNoTwinWrites() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    mirror.sync(e, 0);
    mirror.sync(e, 250); // same instant, no sample due
    assertEquals(0, mirror.lastSyncWrites());
    e.advanceTo(10_000);
    mirror.sync(e, 500); // a state changed (sorting line finished), no sample due yet
    assertTrue(mirror.lastSyncWrites() > 0 && mirror.lastSyncWrites() <= 6,
        "only the changed attributes: " + mirror.lastSyncWrites());
  }

  // ----------------------------------------------------------------- samples

  @Test
  void oneSamplePerMachineAndSecond() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    mirror.sync(e, 0);
    for (String m : SimConstants.MACHINES) {
      assertEquals(1, samplesOf(m).size(), m);
    }
    mirror.sync(e, 250);
    mirror.sync(e, 750);
    mirror.sync(e, 999);
    assertEquals(1, samplesOf("SortingLine01").size(), "not due within one second");
    mirror.sync(e, 1000);
    assertEquals(2, samplesOf("SortingLine01").size());
    mirror.sync(e, 2500);
    assertEquals(3, samplesOf("SortingLine01").size());
    assertEquals(3, samplesOf("HighBay01").size());
  }

  @Test
  void aSampleRecordsWhetherTheSimulatedMachineWasRunning() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    mirror.sync(e, 0); // sorting line RUNNING, the others IDLE
    assertTrue(samplesOf("SortingLine01").get(0).isRunning());
    assertFalse(samplesOf("VacuumGripper02").get(0).isRunning());
    assertFalse(samplesOf("HighBay01").get(0).isRunning());
  }

  @Test
  void onlyTheNewestSixtySamplesPerMachineAreKept() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    for (int second = 0; second < 75; second++) {
      mirror.sync(e, second * 1000L);
    }
    for (String m : SimConstants.MACHINES) {
      assertEquals(60, samplesOf(m).size(), m);
    }
    assertEquals(360, FtdtManager.getSimulatedSampleList().size());
  }

  @Test
  void resetRemovesAllSimulatedSamples() {
    getBackend().activate();
    SimulatedTwinMirror mirror = new SimulatedTwinMirror();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    mirror.reset();
    for (int second = 0; second < 10; second++) {
      mirror.sync(e, second * 1000L);
    }
    assertEquals(60, FtdtManager.getSimulatedSampleList().size());
    new SimulatedTwinMirror().reset(); // a later run, or a restarted backend
    assertEquals(0, FtdtManager.getSimulatedSampleList().size());
    mirror.reset();
    mirror.sync(e, 0);
    assertEquals(6, FtdtManager.getSimulatedSampleList().size(), "starts again with one each");
  }

  @Test
  void syncWithoutAResetCreatesTheTwinsFirst() {
    getBackend().activate();
    SimulationEngine e = new SimulationEngine(5 * 60_000L, 5, ones(), new SharedRandom(1));
    new SimulatedTwinMirror().sync(e, 0);
    assertEquals(6, FtdtManager.getSimulatedTwinList().size());
  }
}
