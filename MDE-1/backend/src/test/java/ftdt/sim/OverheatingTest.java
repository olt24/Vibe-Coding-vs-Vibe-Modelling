package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Heat, cooling and overheating (SRS MOD-5, MOD-6) and the acceptance runs AC-4 to AC-6. */
class OverheatingTest {

  private static final int VG2 = 1;
  private static final int VG1 = 3;

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static SimulationEngine engine(double g, List<Double> m, long seed) {
    return new SimulationEngine(g, m, new SharedRandom(seed));
  }

  private static int[] heat(SimulationEngine e) {
    int[] levels = new int[e.getMachineCount()];
    for (int i = 0; i < levels.length; i++) {
      levels[i] = e.getHeatLevel(i);
    }
    return levels;
  }

  private static int[] overheating(SimulationEngine e) {
    int[] counts = new int[e.getMachineCount()];
    for (int i = 0; i < counts.length; i++) {
      counts[i] = e.getOverheatingCount(i);
    }
    return counts;
  }

  /** Tolerance for package counts: the larger of 1 and 5 %. */
  private static void assertCount(int expected, int actual, String what) {
    assertEquals(expected, actual, Math.max(1.0, expected * 0.05), what);
  }

  private static void assertCounts(int[] expected, int[] actual) {
    for (int i = 0; i < expected.length; i++) {
      assertEquals(expected[i], actual[i], 1, "machine " + i + " " + Arrays.toString(actual));
    }
  }

  // --- heat and cooling -----------------------------------------------------------------------

  @Test
  void transfersAddHeatAndACreationDoesNot() {
    SimulationEngine e = engine(10_000, ones(), 1); // one package only
    e.advanceTo(179_999);
    assertEquals(Arrays.toString(new int[] {0, 1, 1, 2, 1, 1}), Arrays.toString(heat(e)));
  }

  @Test
  void everyLevelDropsByOneAtEachCoolingTimeNotBelowZero() {
    SimulationEngine e = engine(10_000, ones(), 1);
    e.advanceTo(180_000); // the cooling instant itself is not processed yet
    assertEquals(Arrays.toString(new int[] {0, 1, 1, 2, 1, 1}), Arrays.toString(heat(e)));
    e.advanceTo(180_001);
    assertEquals(Arrays.toString(new int[] {0, 0, 0, 1, 0, 0}), Arrays.toString(heat(e)));
    e.advanceTo(360_001);
    assertEquals(Arrays.toString(new int[] {0, 0, 0, 0, 0, 0}), Arrays.toString(heat(e)));
    e.advanceTo(900_000);
    assertEquals(Arrays.toString(new int[] {0, 0, 0, 0, 0, 0}), Arrays.toString(heat(e)));
  }

  @Test
  void coolingIsNotDividedByTheMultiplier() {
    List<Double> m = new ArrayList<>(Arrays.asList(2.0, 2.0, 2.0, 2.0, 2.0, 2.0));
    SimulationEngine e = engine(10_000, m, 1);
    e.advanceTo(179_999);
    assertEquals(1, e.getHeatLevel(VG2));
    e.advanceTo(180_001);
    assertEquals(0, e.getHeatLevel(VG2));
  }

  // --- the phases -----------------------------------------------------------------------------

  /** The AC-4 run up to just after the first overheating event. */
  private static SimulationEngine firstOverheating() {
    SimulationEngine e = engine(1.5, ones(), 1);
    e.advanceTo(3_600_000);
    assertFalse(e.getOverheatingEvents().isEmpty());
    return e;
  }

  private static SimulationEngine engineAt(long ms) {
    SimulationEngine e = engine(1.5, ones(), 1);
    e.advanceTo(ms);
    return e;
  }

  @Test
  void theMachineDrawsNoPowerWhenOverheatedAndRestartPowerWhileRestarting() {
    OverheatingEvent first = firstOverheating().getOverheatingEvents().get(0);
    int machine = first.getMachine();
    long t = first.getTimeMs();

    SimulationEngine a = engineAt(t + 1); // just after the event
    double atEvent = a.getEnergyWh(machine);
    assertEquals(SimMachineState.OVERHEATED, a.getTwinState(machine));
    assertTrue(a.isOverheated(machine));
    assertEquals(0, a.getHeatLevel(machine));

    SimulationEngine b = engineAt(t + 30_000); // end of the overheated phase
    assertEquals(atEvent, b.getEnergyWh(machine), 1.0 / 3_600_000 * 120); // 0 W: no change
    assertEquals(SimMachineState.OVERHEATED, b.getTwinState(machine));

    SimulationEngine c = engineAt(t + 35_000); // end of the restart
    double restartWh = c.getEnergyWh(machine) - b.getEnergyWh(machine);
    assertEquals(SimConstants.RESTART_ENERGY_USAGE * 5.0 / 3600.0, restartWh, 1e-9);

    SimulationEngine d = engineAt(t + 35_001);
    assertFalse(d.isOverheated(machine));
    assertTrue(d.getTwinState(machine) == SimMachineState.RUNNING
        || d.getTwinState(machine) == SimMachineState.IDLE);
  }

  @Test
  void theEnergyDuringTheOverheatedPhaseIsExactlyZero() {
    OverheatingEvent first = firstOverheating().getOverheatingEvents().get(0);
    int machine = first.getMachine();
    long t = first.getTimeMs();
    double start = engineAt(t).getEnergyWh(machine); // events at t are not processed yet
    SimulationEngine mid = engineAt(t + 1);
    // the single millisecond before the event instant was normal power; after it, 0 W
    SimulationEngine late = engineAt(t + 29_999);
    assertEquals(mid.getEnergyWh(machine), late.getEnergyWh(machine), 1e-12);
    assertTrue(start <= mid.getEnergyWh(machine));
  }

  @Test
  void theEnteredStateIsVisibleAndItsTimerStartsOnlyAfterThePause() {
    OverheatingEvent first = firstOverheating().getOverheatingEvents().get(0);
    int machine = first.getMachine();
    long t = first.getTimeMs();
    SimulationEngine at = engineAt(t + 1);
    String entered = at.getStateName(machine);
    assertNotNull(at.getHeldPackage(machine));
    // nothing changes during the whole pause
    for (long dt : new long[] {10_000, 29_999, 30_000, 34_999}) {
      SimulationEngine during = engineAt(t + dt);
      assertEquals(entered, during.getStateName(machine), "at +" + dt);
      assertEquals(at.getHeldPackage(machine).getId(), during.getHeldPackage(machine).getId());
    }
    // the timer starts at t + 35 s: the state is still there at t + 35 s + duration - 1
    MachineModel.StateDef def = MachineModel.machine(machine).getStates()
        .get(at.getStateIndex(machine));
    assertTrue(def.isActivity(), entered);
    long duration = Math.round(def.getDurationSeconds() * 1000.0);
    assertEquals(entered, engineAt(t + 35_000 + duration - 1).getStateName(machine));
    assertFalse(entered.equals(engineAt(t + 35_000 + duration + 1).getStateName(machine)));
  }

  @Test
  void aFrozenMachineDoesNotReceiveOrEject() {
    OverheatingEvent first = firstOverheating().getOverheatingEvents().get(0);
    int machine = first.getMachine();
    long t = first.getTimeMs();
    SimulationEngine at = engineAt(t + 1);
    LinePackage held = at.getHeldPackage(machine);
    int transfers = held.getTransfers();
    SimulationEngine late = engineAt(t + 34_999);
    assertEquals(held.getId(), late.getHeldPackage(machine).getId());
    assertEquals(transfers, late.getHeldPackage(machine).getTransfers());
    assertEquals(at.getProcessedSteps(machine), late.getProcessedSteps(machine));
  }

  // --- acceptance runs ------------------------------------------------------------------------

  private static List<Long> creations(SimulationEngine e) {
    List<Long> times = new ArrayList<>();
    for (LinePackage p : e.getPackages()) {
      times.add(p.getCreationMs());
    }
    return times;
  }

  @Test
  void ac4OneHourWithGapOfOneAndAHalfMinutes() {
    SimulationEngine e = engine(1.5, ones(), 1);
    e.advanceTo(3_600_000);
    e.finish();
    assertCount(36, e.getGeneratedPackages(), "generated");
    assertCount(33, e.getCompletedPackages(), "completed");
    assertEquals(2, e.getOverheatingEvents().size(), overheatingText(e));
    assertEquals(2, e.getOverheatingCount(VG1));
    assertEquals(0, e.getOverheatingCount(VG2));
    assertEquals(293.40, e.getTotalEnergyWh(), 293.40 * 0.05);
    // packages per hour: all 36 packages were created in the first hour
    assertEquals(36, creations(e).size());
  }

  private static String overheatingText(SimulationEngine e) {
    StringBuilder text = new StringBuilder();
    for (OverheatingEvent event : e.getOverheatingEvents()) {
      text.append(event.getMachineName()).append('@').append(event.getTimeMs()).append(' ');
    }
    return text.toString();
  }

  @Test
  void ac5DefaultRunOf150MinutesWithGapOfOneMinute() {
    SimulationEngine e = engine(1.0, ones(), 1);
    e.advanceTo(150 * 60_000L);
    e.finish();
    assertCount(86, e.getGeneratedPackages(), "generated");
    assertCount(83, e.getCompletedPackages(), "completed");
    assertCounts(new int[] {0, 1, 1, 5, 1, 1}, overheating(e));
    assertEquals(731.10, e.getTotalEnergyWh(), 731.10 * 0.05);
  }

  @Test
  void ac6OneDayWithFasterGrippers() {
    List<Double> m = ones();
    m.set(VG1, 2.0);
    m.set(VG2, 2.0);
    SimulationEngine e = engine(2.5, m, 1);
    long start = System.nanoTime();
    e.advanceTo(1440 * 60_000L);
    e.finish();
    long millis = (System.nanoTime() - start) / 1_000_000;
    assertTrue(millis < 5_000, millis + " ms");
    assertCount(576, e.getGeneratedPackages(), "generated");
    assertCount(576, e.getCompletedPackages(), "completed");
    assertCounts(new int[] {0, 4, 4, 32, 4, 4}, overheating(e));
    assertEquals(5578.14, e.getTotalEnergyWh(), 5578.14 * 0.05);
  }

  // --- invariants and determinism -------------------------------------------------------------

  @Test
  void invariantsHoldInALongRunWithOverheating() {
    SimulationEngine e = engine(1.0, ones(), 3);
    int[] counted = new int[6];
    for (long t = 500; t <= 150 * 60_000L; t += 500) {
      e.advanceTo(t);
      for (int i = 0; i < 6; i++) {
        assertTrue(e.getHeatLevel(i) >= 0 && e.getHeatLevel(i) <= SimConstants.HEAT_THRESHOLD,
            "heat " + e.getHeatLevel(i));
      }
    }
    long previous = -1;
    for (OverheatingEvent event : e.getOverheatingEvents()) {
      assertTrue(event.getTimeMs() >= previous);
      previous = event.getTimeMs();
      counted[event.getMachine()]++;
    }
    for (int i = 0; i < 6; i++) {
      assertEquals(counted[i], e.getOverheatingCount(i));
    }
    assertTrue(e.getOverheatingEvents().size() > 0);
    assertThrows(UnsupportedOperationException.class, () -> e.getOverheatingEvents().clear());
  }

  private static String fingerprint(SimulationEngine e) {
    StringBuilder text = new StringBuilder();
    text.append(e.getTimeMs()).append('|').append(e.getTotalEnergyWh()).append('|');
    for (int i = 0; i < 6; i++) {
      text.append(e.getStateName(i)).append(e.getTwinState(i)).append(e.getHeatLevel(i))
          .append(',').append(e.getOverheatingCount(i)).append(',')
          .append(e.getProcessedSteps(i)).append(';');
    }
    text.append(overheatingText(e)).append(e.getGeneratedPackages())
        .append('/').append(e.getCompletedPackages());
    return text.toString();
  }

  @Test
  void smallStepsGiveTheSameResultAsOneStepWithOverheating() {
    SimulationEngine big = engine(1.5, ones(), 5);
    big.advanceTo(3_600_000);
    SimulationEngine small = engine(1.5, ones(), 5);
    for (long t = 50; t <= 3_600_000; t += 50) {
      small.advanceTo(t);
    }
    assertEquals(fingerprint(big), fingerprint(small));
    assertTrue(big.getOverheatingEvents().size() > 0);
  }

  @Test
  void theSameSeedGivesTheSameEvents() {
    SimulationEngine a = engine(1.0, ones(), 9);
    a.advanceTo(150 * 60_000L);
    SimulationEngine b = engine(1.0, ones(), 9);
    b.advanceTo(150 * 60_000L);
    assertEquals(overheatingText(a), overheatingText(b));
    assertEquals(fingerprint(a), fingerprint(b));
  }
}
