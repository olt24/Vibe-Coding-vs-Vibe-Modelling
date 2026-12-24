package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Heat, cooling and overheating (MOD-5, MOD-6) and the acceptance values AC-4 to AC-6. */
class OverheatingTest {

  private static final int SORTING = MachineModel.SORTING_LINE;
  private static final int VG02 = MachineModel.VACUUM_GRIPPER_02;
  private static final int VG01 = MachineModel.VACUUM_GRIPPER_01;

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static SimulationEngine engine(long minutes, double g, List<Double> m, long seed) {
    return new SimulationEngine(minutes * 60_000L, g, m, new SharedRandom(seed));
  }

  private static SimulationEngine run(long minutes, double g, List<Double> m, long seed) {
    SimulationEngine e = engine(minutes, g, m, seed);
    e.advanceTo(minutes * 60_000L);
    return e;
  }

  private static void assertWithin(double expected, double actual, double fraction, String what) {
    assertTrue(Math.abs(actual - expected) <= expected * fraction,
        what + ": expected " + expected + " +/- " + fraction * 100 + " % but was " + actual);
  }

  private static void assertCount(int expected, int actual, String what) {
    long tolerance = Math.max(1, Math.round(expected * 0.05));
    assertTrue(Math.abs(expected - actual) <= tolerance,
        what + ": expected " + expected + " +/- " + tolerance + " but was " + actual);
  }

  // ----------------------------------------------------------------- heat and cooling

  @Test
  void transfersAddHeatAndCreationDoesNot() {
    SimulationEngine e = engine(5, 5, ones(), 1);
    assertEquals(0, e.heatLevel(SORTING));
    e.advanceTo(17_279);
    assertEquals(0, e.heatLevel(VG02));
    e.advanceTo(17_280);
    assertEquals(1, e.heatLevel(VG02));
    assertEquals(0, e.heatLevel(SORTING));
    e.advanceTo(150_000);
    assertEquals(2, e.heatLevel(VG01), "VacuumGripper01 receives each package twice");
  }

  @Test
  void coolingHappensAtMultiplesOf180SecondsAndStopsAtZero() {
    SimulationEngine e = engine(10, 5, ones(), 1);
    e.advanceTo(179_999);
    assertEquals(1, e.heatLevel(VG02));
    e.advanceTo(180_000);
    assertEquals(0, e.heatLevel(VG02));
    e.advanceTo(360_000);
    assertEquals(0, e.heatLevel(VG02), "not below 0");
  }

  @Test
  void coolingIsNotScaledByTheMultiplier() {
    SimulationEngine e = engine(10, 5, Arrays.asList(1.0, 2.0, 1.0, 1.0, 1.0, 1.0), 1);
    e.advanceTo(100_000);
    assertEquals(1, e.heatLevel(VG02));
    e.advanceTo(179_999);
    assertEquals(1, e.heatLevel(VG02));
    e.advanceTo(180_000);
    assertEquals(0, e.heatLevel(VG02));
  }

  // ----------------------------------------------------------------- overheating mechanics

  private static OverheatingEvent firstEvent(long minutes, double g, List<Double> m, long seed) {
    SimulationEngine e = run(minutes, g, m, seed);
    assertFalse(e.overheatingEvents().isEmpty());
    return e.overheatingEvents().get(0);
  }

  @Test
  void anOverheatingEventIsCountedLoggedAndResetsHeat() {
    OverheatingEvent ev = firstEvent(60, 1.5, ones(), 42);
    SimulationEngine e = engine(60, 1.5, ones(), 42);
    e.advanceTo(ev.timeMs() - 1);
    assertEquals(0, e.overheatingCounter(ev.machine()));
    assertEquals(SimConstants.HEAT_THRESHOLD, e.heatLevel(ev.machine()));
    assertNotEquals(TwinState.OVERHEATED, e.twinState(ev.machine()));
    e.advanceTo(ev.timeMs());
    assertEquals(1, e.overheatingCounter(ev.machine()));
    assertEquals(0, e.heatLevel(ev.machine()));
    assertEquals(TwinState.OVERHEATED, e.twinState(ev.machine()));
    assertEquals(1, e.overheatingEvents().size());
    assertEquals(SimConstants.MACHINES.get(ev.machine()), e.overheatingEvents().get(0).machineName());
  }

  @Test
  void powerIsZeroThenRestartPowerThenActivityResumesWithFullDuration() {
    OverheatingEvent ev = firstEvent(60, 1.5, ones(), 42);
    int m = ev.machine();
    long t = ev.timeMs();
    SimulationEngine e = engine(60, 1.5, ones(), 42);
    e.advanceTo(t);
    String entered = e.stateName(m);
    MachineModel.State state = MachineModel.of(m).state(entered);
    assertTrue(state.isTimed(), "the machines that overheat here enter an activity");

    double before = e.energyWh(m);
    e.advanceTo(t + 29_999);
    assertEquals(before, e.energyWh(m), 1e-12, "0 W during the overheated phase");
    assertEquals(TwinState.OVERHEATED, e.twinState(m));
    assertEquals(entered, e.stateName(m), "the state machine is already in the entered state");

    e.advanceTo(t + 30_000);
    double restartStart = e.energyWh(m);
    e.advanceTo(t + 34_999);
    assertEquals(60.0 * 4_999 / 3_600_000.0, e.energyWh(m) - restartStart, 1e-9);
    assertEquals(TwinState.OVERHEATED, e.twinState(m));

    e.advanceTo(t + 35_000);
    assertEquals(TwinState.RUNNING, e.twinState(m));
    assertEquals(entered, e.stateName(m));
    long length = Math.round(state.durationSeconds() * 1000);
    e.advanceTo(t + 35_000 + length - 1);
    assertEquals(entered, e.stateName(m), "the activity starts after the phases");
    e.advanceTo(t + 35_000 + length);
    assertNotEquals(entered, e.stateName(m));
  }

  @Test
  void aMultiplierOfTwoHalvesThePhases() {
    List<Double> m = Arrays.asList(1.0, 2.0, 1.0, 2.0, 1.0, 1.0);
    OverheatingEvent ev = firstEvent(1440, 2.5, m, 42);
    int machine = ev.machine();
    double factor = m.get(machine);
    long phase1 = Math.round(30_000 / factor);
    long phase2 = Math.round(5_000 / factor);
    SimulationEngine e = engine(1440, 2.5, m, 42);
    e.advanceTo(ev.timeMs() + phase1 + phase2 - 1);
    assertEquals(TwinState.OVERHEATED, e.twinState(machine));
    e.advanceTo(ev.timeMs() + phase1 + phase2);
    assertNotEquals(TwinState.OVERHEATED, e.twinState(machine));
  }

  @Test
  void otherMachinesSeeTheFrozenMachineInItsEnteredState() {
    OverheatingEvent ev = firstEvent(60, 1.5, ones(), 42);
    SimulationEngine e = engine(60, 1.5, ones(), 42);
    e.advanceTo(ev.timeMs());
    // the package is held by the frozen machine and cannot leave before the phases are over
    assertTrue(e.heldPackage(ev.machine()) != null);
    Package p = e.heldPackage(ev.machine());
    e.advanceTo(ev.timeMs() + 34_999);
    assertEquals(p, e.heldPackage(ev.machine()));
  }

  @Test
  void overheatingEventsAreListedInOrder() {
    SimulationEngine e = run(150, 1.0, ones(), 3);
    long last = -1;
    int sum = 0;
    for (OverheatingEvent ev : e.overheatingEvents()) {
      assertTrue(ev.timeMs() >= last);
      last = ev.timeMs();
    }
    for (int i = 0; i < 6; i++) {
      sum += e.overheatingCounter(i);
    }
    assertEquals(sum, e.overheatingEvents().size());
  }

  // ----------------------------------------------------------------- acceptance values

  @Test
  void ac4() {
    SimulationEngine e = run(60, 1.5, ones(), 42);
    assertCount(36, e.generatedPackages(), "generated");
    assertCount(33, e.completedPackages(), "completed");
    assertEquals(2, e.overheatingEvents().size());
    for (OverheatingEvent ev : e.overheatingEvents()) {
      assertEquals(VG01, ev.machine(), "both events at VacuumGripper01");
    }
    assertWithin(293.40, e.totalEnergyWh(), 0.05, "total energy");
  }

  @Test
  void ac5() {
    SimulationEngine e = run(150, 1.0, ones(), 42);
    assertCount(86, e.generatedPackages(), "generated");
    assertCount(83, e.completedPackages(), "completed");
    int[] expected = {0, 1, 1, 5, 1, 1};
    for (int i = 0; i < 6; i++) {
      assertTrue(Math.abs(expected[i] - e.overheatingCounter(i)) <= 1,
          SimConstants.MACHINES.get(i) + " overheating " + e.overheatingCounter(i));
    }
    assertWithin(731.10, e.totalEnergyWh(), 0.05, "total energy");
  }

  @Test
  void ac6() {
    List<Double> m = Arrays.asList(1.0, 2.0, 1.0, 2.0, 1.0, 1.0);
    SimulationEngine e = run(1440, 2.5, m, 42);
    assertCount(576, e.generatedPackages(), "generated");
    assertCount(576, e.completedPackages(), "completed");
    int[] expected = {0, 4, 4, 32, 4, 4};
    for (int i = 0; i < 6; i++) {
      assertTrue(Math.abs(expected[i] - e.overheatingCounter(i)) <= 1,
          SimConstants.MACHINES.get(i) + " overheating " + e.overheatingCounter(i));
    }
    assertWithin(5578.14, e.totalEnergyWh(), 0.05, "total energy");
  }

  @Test
  void acceptanceResultsHoldForOtherSeeds() {
    // the line is deterministic apart from colours, which do not change the timing
    for (long seed = 1; seed <= 3; seed++) {
      SimulationEngine e = run(150, 1.0, ones(), seed);
      assertEquals(86, e.generatedPackages());
      assertWithin(731.10, e.totalEnergyWh(), 0.05, "total energy");
    }
  }
}
