package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The simulated twins of the engine (SRS MON-5): state, state name, overload and counter. */
class TwinSnapshotTest {

  private static final int VG1 = 3;

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  @Test
  void theOverloadIsTheHeatLevelInPercentOfTheThresholdRounded() {
    assertEquals(0, TwinSnapshot.overloadPercent(0));
    assertEquals(5, TwinSnapshot.overloadPercent(1));
    assertEquals(50, TwinSnapshot.overloadPercent(10));
    assertEquals(100, TwinSnapshot.overloadPercent(20));
    assertEquals(105, TwinSnapshot.overloadPercent(21));
    assertEquals(110, TwinSnapshot.overloadPercent(22));
  }

  @Test
  void aFreshEngineGivesSixIdleTwinsInProcessOrder() {
    SimulationEngine engine = new SimulationEngine(1.0, ones(), new SharedRandom(1));
    List<TwinSnapshot> twins = TwinSnapshot.all(engine);
    assertEquals(MachineModel.machineNames().size(), twins.size());
    for (int i = 0; i < twins.size(); i++) {
      assertEquals(MachineModel.machineNames().get(i), twins.get(i).getMachineName());
      assertEquals(SimMachineState.IDLE, twins.get(i).getState());
      assertEquals(0, twins.get(i).getHeatLevel());
      assertEquals(0, twins.get(i).getOverloadPercent());
      assertEquals(0, twins.get(i).getOverheatingCounter());
      assertNotNull(twins.get(i).getStateName());
    }
  }

  @Test
  void vacuumGripper01HasAnOverloadOf105AtHeatLevel21AndOneEventCounted() {
    TwinSnapshot twin = new TwinSnapshot("VacuumGripper01", SimMachineState.OVERHEATED,
        "Overheated", 21, 1);
    assertEquals(21, twin.getHeatLevel());
    assertEquals(105, twin.getOverloadPercent());
    assertEquals(1, twin.getOverheatingCounter());
  }

  @Test
  void afterTheEventTheEngineHasResetTheHeatAndTheCounterIsOne() {
    // MOD-6: the heat level is set back to 0 at the event, so level 21 exists only inside it.
    SimulationEngine engine = new SimulationEngine(1.0, ones(), new SharedRandom(1));
    TwinSnapshot found = null;
    for (long t = 1000; t < 12L * 3_600_000L && found == null; t += 1000) {
      engine.advanceTo(t);
      if (engine.getOverheatingCount(VG1) == 1) {
        found = TwinSnapshot.all(engine).get(VG1);
      }
    }
    assertNotNull(found, "VacuumGripper01 never overheated");
    assertEquals("VacuumGripper01", found.getMachineName());
    assertEquals(0, found.getHeatLevel());
    assertEquals(0, found.getOverloadPercent());
    assertEquals(1, found.getOverheatingCounter());
    assertEquals(SimMachineState.OVERHEATED, found.getState());
  }

  @Test
  void theStateFollowsTheActivityAndTheStateNameIsTheTableName() {
    SimulationEngine engine = new SimulationEngine(1.0, ones(), new SharedRandom(1));
    boolean running = false;
    boolean idle = false;
    for (long t = 1000; t < 600_000L; t += 1000) {
      engine.advanceTo(t);
      for (TwinSnapshot twin : TwinSnapshot.all(engine)) {
        assertTrue(!twin.getStateName().isEmpty());
        running |= twin.getState() == SimMachineState.RUNNING;
        idle |= twin.getState() == SimMachineState.IDLE;
      }
    }
    assertTrue(running && idle, "running " + running + " idle " + idle);
  }
}
