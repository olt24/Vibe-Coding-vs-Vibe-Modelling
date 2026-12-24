package ftdt.sim;

import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import org.junit.jupiter.api.Test;

import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Heat and overheating (MOD-5, MOD-6) and the acceptance runs that depend on them. */
class OverheatingTest {

  private static final List<Double> NORMAL = Collections.nCopies(6, 1.0);
  private static final String SORTING = "SortingLine01";
  private static final String GRIPPER = "VacuumGripper01";
  private static final double RESTART_WH = 60.0 * 5 / 3600;

  private static long minutes(int minutes) {
    return minutes * 60_000L;
  }

  private static SimulationEngine engine(int durationMinutes, double interval, List<Double> multipliers) {
    return new SimulationEngine(minutes(durationMinutes), interval, multipliers, new SharedRandom(7));
  }

  private static SimulationEngine finished(int durationMinutes, double interval, List<Double> multipliers) {
    SimulationEngine engine = engine(durationMinutes, interval, multipliers);
    engine.advanceTo(minutes(durationMinutes));
    return engine;
  }

  /** The instant of the first overheating of a run, found by running it once. */
  private static OverheatingEvent firstEvent(double interval, List<Double> multipliers, String machine) {
    return finished(150, interval, multipliers).overheatingEvents().stream()
        .filter(e -> machine == null || e.machine().equals(machine))
        .findFirst()
        .orElseThrow();
  }

  private static List<Integer> counters(SimulationEngine engine) {
    return MachineCatalog.machineNames().stream().map(engine::overheatingCounter).collect(Collectors.toList());
  }

  @Test
  void onlyTransfersHeatAMachine() {
    SimulationEngine engine = engine(10, 5, NORMAL);
    engine.advanceTo(0);
    assertEquals(0, engine.heatLevel(SORTING));
    assertEquals(0, engine.heatLevel("VacuumGripper02"));

    engine.advanceTo(40_000);
    assertEquals(0, engine.heatLevel(SORTING));
    assertEquals(1, engine.heatLevel("VacuumGripper02"));
    assertEquals(1, engine.heatLevel("ConveyorBelt01"));
  }

  @Test
  void everyHeatLevelDropsAtMultiplesOfTheCoolingInterval() {
    // a faster gripper cools no faster
    SimulationEngine engine = engine(20, 15, List.of(1.0, 2.0, 1.0, 2.0, 1.0, 1.0));
    engine.advanceTo(179_999);
    assertEquals(2, engine.heatLevel(GRIPPER));
    assertEquals(1, engine.heatLevel("ConveyorBelt01"));

    engine.advanceTo(180_000);
    assertEquals(1, engine.heatLevel(GRIPPER));
    assertEquals(0, engine.heatLevel("ConveyorBelt01"));

    engine.advanceTo(360_000);
    assertEquals(0, engine.heatLevel(GRIPPER));
    engine.advanceTo(540_000);
    assertEquals(0, engine.heatLevel(GRIPPER));
  }

  @Test
  void aMachineOverheatsWhenItsHeatExceedsTheThreshold() {
    OverheatingEvent event = firstEvent(1.0, NORMAL, GRIPPER);
    SimulationEngine engine = engine(150, 1.0, NORMAL);
    engine.advanceTo(event.time() - 1);
    assertEquals(SimConstants.HEAT_THRESHOLD, engine.heatLevel(GRIPPER));
    assertEquals(0, engine.overheatingCounter(GRIPPER));
    assertNotEquals(MachineState.OVERHEATED, engine.state(GRIPPER));

    engine.advanceTo(event.time());

    assertEquals(0, engine.heatLevel(GRIPPER));
    assertEquals(1, engine.overheatingCounter(GRIPPER));
    assertEquals(MachineState.OVERHEATED, engine.state(GRIPPER));
    assertEquals(event, engine.overheatingEvents().get(engine.overheatingEvents().size() - 1));
    assertThrows(UnsupportedOperationException.class, () -> engine.overheatingEvents().clear());
  }

  @Test
  void anOverheatedMachineUsesNothingThenRestartsAndOnlyThenStartsItsActivity() {
    OverheatingEvent event = firstEvent(1.0, NORMAL, GRIPPER);
    SimulationEngine engine = engine(150, 1.0, NORMAL);
    long start = event.time();
    engine.advanceTo(start);
    String entered = engine.stateName(GRIPPER);
    MachineModel.State state = MachineModel.MACHINES.get(3).state(entered);
    assertTrue(state.isActivity(), entered);
    double before = engine.energyWh(GRIPPER);

    // 30 s at 0 W
    engine.advanceTo(start + 30_000);
    assertEquals(before, engine.energyWh(GRIPPER), 1e-9);
    assertEquals(MachineState.OVERHEATED, engine.state(GRIPPER));
    // 5 s at 60 W
    engine.advanceTo(start + 34_999);
    assertEquals(MachineState.OVERHEATED, engine.state(GRIPPER));
    engine.advanceTo(start + 35_000);
    assertEquals(before + RESTART_WH, engine.energyWh(GRIPPER), 1e-9);
    assertEquals(MachineState.RUNNING, engine.state(GRIPPER));
    assertEquals(entered, engine.stateName(GRIPPER));

    // the activity lasts its full duration from here
    long duration = Math.round(state.seconds() * 1000);
    engine.advanceTo(start + 35_000 + duration - 1);
    assertEquals(entered, engine.stateName(GRIPPER));
    engine.advanceTo(start + 35_000 + duration);
    assertNotEquals(entered, engine.stateName(GRIPPER));
  }

  @Test
  void thePhasesAreShorterForAFasterMachine() {
    List<Double> fast = List.of(1.0, 1.0, 1.0, 2.0, 1.0, 1.0);
    OverheatingEvent event = firstEvent(1.0, fast, GRIPPER);
    SimulationEngine engine = engine(150, 1.0, fast);
    engine.advanceTo(event.time());
    double before = engine.energyWh(GRIPPER);

    engine.advanceTo(event.time() + 15_000);
    assertEquals(before, engine.energyWh(GRIPPER), 1e-9);
    engine.advanceTo(event.time() + 17_499);
    assertEquals(MachineState.OVERHEATED, engine.state(GRIPPER));
    engine.advanceTo(event.time() + 17_500);
    assertEquals(before + RESTART_WH / 2, engine.energyWh(GRIPPER), 1e-9);
    assertNotEquals(MachineState.OVERHEATED, engine.state(GRIPPER));
  }

  @Test
  void anOverheatedMachineInAWaitStateIsSeenThereAndTakesNoExit() {
    String processing = "MultiProcessing01";
    List<Double> fast = List.of(1.0, 2.0, 1.0, 2.0, 1.0, 1.0);
    SimulationEngine whole = finished(1440, 2.5, fast);
    OverheatingEvent event = whole.overheatingEvents().stream()
        .filter(e -> e.machine().equals(processing))
        .findFirst()
        .orElseThrow();
    SimulationEngine engine = engine(1440, 2.5, fast);

    // it entered WaitingGripper, whose exit waits for the gripper to be in Idle2
    for (long after = 0; after < 35_000; after += 500) {
      engine.advanceTo(event.time() + after);
      assertEquals("WaitingGripper", engine.stateName(processing), "after " + after);
      assertEquals(MachineState.OVERHEATED, engine.state(processing));
    }
    engine.advanceTo(event.time() + 35_000);
    assertEquals("Running", engine.stateName(processing));
    assertEquals(MachineState.RUNNING, engine.state(processing));
  }

  @Test
  void givesTheSameOverheatingHoweverTimeIsAdvanced() {
    SimulationEngine atOnce = finished(150, 1.0, NORMAL);
    SimulationEngine inSteps = engine(150, 1.0, NORMAL);
    for (long time = 0; time < minutes(150); time += 997) {
      inSteps.advanceTo(time);
    }
    inSteps.advanceTo(minutes(150));

    assertEquals(atOnce.overheatingEvents(), inSteps.overheatingEvents());
    assertEquals(atOnce.totalEnergyWh(), inSteps.totalEnergyWh(), 1e-6);
  }

  private static void assertAcceptance(SimulationEngine engine, int generated, int completed, double energy,
                                       List<Integer> overheating, int eventTolerance) {
    assertEquals(generated, engine.packages().size(), Math.max(1, generated * 0.05), "generated");
    assertEquals(completed, engine.completedPackages(), Math.max(1, completed * 0.05), "completed");
    assertEquals(energy, engine.totalEnergyWh(), energy * 0.05, "total energy");
    for (int i = 0; i < overheating.size(); i++) {
      String machine = MachineCatalog.machineNames().get(i);
      assertEquals(overheating.get(i), engine.overheatingCounter(machine), eventTolerance, machine);
    }
  }

  @Test
  void acceptanceRunAc4() {
    SimulationEngine engine = finished(60, 1.5, NORMAL);

    assertAcceptance(engine, 36, 33, 293.40, List.of(0, 0, 0, 2, 0, 0), 0);
  }

  @Test
  void acceptanceRunAc5() {
    assertAcceptance(finished(150, 1.0, NORMAL), 86, 83, 731.10, List.of(0, 1, 1, 5, 1, 1), 1);
  }

  @Test
  void acceptanceRunAc6() {
    SimulationEngine engine = finished(1440, 2.5, List.of(1.0, 2.0, 1.0, 2.0, 1.0, 1.0));

    assertAcceptance(engine, 576, 576, 5578.14, List.of(0, 4, 4, 32, 4, 4), 1);
  }
}
