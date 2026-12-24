package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The engine without pacing: acceptance values AC-2 and AC-3 and the rules MOD-1 to MOD-10. */
class SimulationEngineTest {

  private static final int SORTING = MachineModel.SORTING_LINE;
  private static final int VG02 = MachineModel.VACUUM_GRIPPER_02;
  private static final int BELT = MachineModel.CONVEYOR_BELT;
  private static final int VG01 = MachineModel.VACUUM_GRIPPER_01;
  private static final int MULTI = MachineModel.MULTI_PROCESSING;
  private static final int HIGH_BAY = MachineModel.HIGH_BAY;

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static SimulationEngine engine(int minutes, double g, List<Double> m, long seed) {
    return new SimulationEngine(minutes * 60_000L, g, m, new SharedRandom(seed));
  }

  private static void assertWithin(double expected, double actual, double fraction, String what) {
    assertTrue(Math.abs(actual - expected) <= expected * fraction,
        what + ": expected " + expected + " +/- " + fraction * 100 + " % but was " + actual);
  }

  // ----------------------------------------------------------------- start

  @Test
  void startsInTheInitialStatesWithPackageZeroInTheSortingLine() {
    SimulationEngine e = engine(5, 5, ones(), 1);
    assertEquals("Running", e.stateName(SORTING));
    assertEquals("P1", e.stateName(VG02));
    assertEquals("WaitingIncoming", e.stateName(BELT));
    assertEquals("Idle", e.stateName(VG01));
    assertEquals("WaitingIncoming", e.stateName(MULTI));
    assertEquals("NotReadyToReceive", e.stateName(HIGH_BAY));
    assertEquals(1, e.generatedPackages());
    assertEquals(0, e.packages().get(0).id());
    assertEquals(0, e.packages().get(0).creationMs());
    assertEquals(e.packages().get(0), e.heldPackage(SORTING));
    for (int i = 1; i < 6; i++) {
      assertNull(e.heldPackage(i));
    }
  }

  // ----------------------------------------------------------------- AS-2, durations

  @Test
  void sortingLineRunsForExactly528Milliseconds() {
    SimulationEngine e = engine(5, 5, ones(), 1);
    e.advanceTo(5279);
    assertEquals("Running", e.stateName(SORTING));
    assertEquals(TwinState.RUNNING, e.twinState(SORTING));
    e.advanceTo(5280);
    assertTrue(e.stateName(SORTING).startsWith("WaitingOutgoing"));
    assertEquals(TwinState.IDLE, e.twinState(SORTING));
  }

  @Test
  void aMultiplierOfTwoHalvesTheActivity() {
    SimulationEngine e = engine(5, 5, Arrays.asList(2.0, 1.0, 1.0, 1.0, 1.0, 1.0), 1);
    e.advanceTo(2639);
    assertEquals("Running", e.stateName(SORTING));
    e.advanceTo(2640);
    assertTrue(e.stateName(SORTING).startsWith("WaitingOutgoing"));
  }

  @Test
  void aMultiplierOfHalfDoublesTheActivity() {
    SimulationEngine e = engine(5, 5, Arrays.asList(0.5, 1.0, 1.0, 1.0, 1.0, 1.0), 1);
    e.advanceTo(10559);
    assertEquals("Running", e.stateName(SORTING));
    e.advanceTo(10560);
    assertTrue(e.stateName(SORTING).startsWith("WaitingOutgoing"));
  }

  @Test
  void sortingLineStateFollowsThePackageColour() {
    for (long seed = 0; seed < 20; seed++) {
      SimulationEngine e = engine(5, 5, ones(), seed);
      PackageColour c = e.packages().get(0).colour();
      e.advanceTo(5280);
      String expected = c == PackageColour.RED ? "WaitingOutgoingRed"
          : c == PackageColour.BLUE ? "WaitingOutgoingBlue" : "WaitingOutgoingWhite";
      // E1 needs VacuumGripper02 in P2, which is not the case yet, so the sorting line holds it
      assertEquals(expected, e.stateName(SORTING), "seed " + seed);
    }
  }

  // ----------------------------------------------------------------- flow

  @Test
  void aTransferTakesNoTime() {
    SimulationEngine e = engine(5, 5, ones(), 1);
    e.advanceTo(17_279); // VacuumGripper02 is still in P1toP2 (5.28 + 12 = 17.28 s)
    assertEquals("P1toP2", e.stateName(VG02));
    assertNotNull(e.heldPackage(SORTING));
    e.advanceTo(17_280);
    assertEquals("P2toP3", e.stateName(VG02), "VacuumGripper02 took the package at once");
    assertNull(e.heldPackage(SORTING));
    assertNotNull(e.heldPackage(VG02));
    assertEquals(1, e.heldPackage(VG02).transfers());
    assertTrue(e.stateName(SORTING).startsWith("WaitingOutgoing"), "eject: stays");
  }

  @Test
  void everyEdgeMovesThePackageInTheInstantTheSourceIsReady() {
    // E2: VacuumGripper02 finishes P2toP3 at 33.28 s; the belt takes the package at once
    SimulationEngine e = engine(5, 5, ones(), 1);
    e.advanceTo(33_279);
    assertEquals("P2toP3", e.stateName(VG02));
    assertEquals("WaitingIncoming", e.stateName(BELT));
    e.advanceTo(33_280);
    assertEquals("P3toP4", e.stateName(VG02));
    assertEquals("WaitingGripper", e.stateName(BELT));
    assertNotNull(e.heldPackage(BELT));
    assertNull(e.heldPackage(VG02));
    // E3: the belt finishes Running at 38.96 s but VacuumGripper01 reaches Conveyor at 42.28 s
    e.advanceTo(42_279);
    assertNotNull(e.heldPackage(BELT));
    e.advanceTo(42_280);
    assertNull(e.heldPackage(BELT));
    assertNotNull(e.heldPackage(VG01));
    assertEquals("ConveyorToMultiIncoming", e.stateName(VG01));
    // E4: at 47.28 s the package is in MultiProcessing01
    e.advanceTo(47_280);
    assertNotNull(e.heldPackage(MULTI));
    assertNull(e.heldPackage(VG01));
    // E5 at 135.28 s and E6 at 141.28 s
    e.advanceTo(135_280);
    assertNotNull(e.heldPackage(VG01));
    assertNull(e.heldPackage(MULTI));
    e.advanceTo(141_280);
    assertNotNull(e.heldPackage(HIGH_BAY));
    assertEquals("StoringPacket", e.stateName(HIGH_BAY));
    assertEquals(6, e.packages().get(0).transfers());
  }

  @Test
  void theSeedIsReadFromThePropertyWhenTheEnvironmentHasNone() {
    org.junit.jupiter.api.Assumptions.assumeTrue(System.getenv(SharedRandom.SEED_NAME) == null);
    String old = System.getProperty(SharedRandom.SEED_NAME);
    try {
      System.setProperty(SharedRandom.SEED_NAME, "123");
      assertEquals(new SharedRandom(123).nextInt(1000),
          SharedRandom.fromEnvironment().nextInt(1000));
      System.setProperty(SharedRandom.SEED_NAME, "not-a-number");
      SharedRandom.fromEnvironment().nextInt(3); // logs a warning and uses a random seed
    } finally {
      if (old == null) {
        System.clearProperty(SharedRandom.SEED_NAME);
      } else {
        System.setProperty(SharedRandom.SEED_NAME, old);
      }
    }
  }

  @Test
  void noPackageIsHeldByTwoMachines() {
    // no two machines hold the same package
    SimulationEngine f = engine(30, 1, ones(), 7);
    for (long t = 0; t <= 30 * 60_000L; t += 500) {
      f.advanceTo(t);
      List<Package> seen = new ArrayList<>();
      for (int i = 0; i < 6; i++) {
        Package p = f.heldPackage(i);
        if (p != null) {
          assertFalse(seen.contains(p), "package held twice at " + t);
          seen.add(p);
        }
      }
    }
  }

  @Test
  void firstMatchingExitWins() {
    // Idle3 (a) before (b) before (c): drive the line until VacuumGripper01 first reaches Idle3
    SimulationEngine e = engine(5, 5, ones(), 3);
    e.advanceTo(88_279);
    assertEquals("Idle2ToIdle3", e.stateName(VG01));
    e.advanceTo(88_280);
    // HighBay01 is not ready yet, so (a) does not hold; the conveyor and multi conditions of (b)
    // and (c) do not hold either with the package in MultiProcessing01
    assertEquals("Idle3", e.stateName(VG01));
    assertEquals("GettingReadyToReceive", e.stateName(HIGH_BAY));
    e.advanceTo(120_279);
    assertEquals("Idle3", e.stateName(VG01));
    e.advanceTo(120_280);
    assertEquals("Idle3ToMultiOutgoing", e.stateName(VG01));
    assertEquals("WaitingForGripperToLoad", e.stateName(HIGH_BAY));
  }

  // ----------------------------------------------------------------- AC-2

  @Test
  void ac2OnePackage() {
    SimulationEngine e = engine(5, 5, ones(), 42);
    e.advanceTo(5 * 60_000L);
    assertEquals(1, e.generatedPackages());
    assertEquals(1, e.completedPackages());
    Package p = e.packages().get(0);
    assertEquals(173_280L, p.completionMs() - p.creationMs());
    assertEquals(6, p.transfers());
    double[] expected = {2.14, 2.88, 2.10, 3.17, 2.88, 3.71};
    for (int i = 0; i < 6; i++) {
      assertWithin(expected[i], e.energyWh(i), 0.05, SimConstants.MACHINES.get(i));
    }
    assertWithin(16.88, e.totalEnergyWh(), 0.05, "total");
    int[] steps = {1, 1, 1, 2, 1, 1};
    for (int i = 0; i < 6; i++) {
      assertEquals(steps[i], e.processedSteps(i), SimConstants.MACHINES.get(i));
    }
    assertEquals(0, countHeld(e), "the completed package left the line");
  }

  private static int countHeld(SimulationEngine e) {
    int n = 0;
    for (int i = 0; i < 6; i++) {
      if (e.heldPackage(i) != null) {
        n++;
      }
    }
    return n;
  }

  @Test
  void noPackageIsCreatedAtTheEndOfTheRun() {
    SimulationEngine e = engine(5, 5, ones(), 42);
    e.advanceTo(5 * 60_000L);
    assertEquals(1, e.generatedPackages());
    e.advanceTo(10 * 60_000L);
    assertEquals(1, e.generatedPackages());
    assertEquals(5 * 60_000L, e.now());
  }

  // ----------------------------------------------------------------- AC-3

  @Test
  void ac3FourPackagesThreeCompleted() {
    SimulationEngine e = engine(10, 3, ones(), 42);
    e.advanceTo(10 * 60_000L);
    assertEquals(4, e.generatedPackages());
    assertEquals(3, e.completedPackages());
    assertWithin(39.78, e.totalEnergyWh(), 0.05, "total energy");
    long[] created = {0, 180_000, 360_000, 540_000};
    for (int i = 0; i < 4; i++) {
      assertEquals(created[i], e.packages().get(i).creationMs());
      assertEquals(i, e.packages().get(i).id());
    }
  }

  @Test
  void blockedCreationHappensWhenTheSortingLineIsEmpty() {
    // g = 0.05 min = 3 s is shorter than the 17.28 s the first package needs to leave
    SimulationEngine e = engine(5, 0.05, ones(), 5);
    e.advanceTo(17_279);
    assertEquals(1, e.generatedPackages(), "blocked while the first package is in the line");
    e.advanceTo(17_280);
    assertEquals(2, e.generatedPackages());
    assertEquals(17_280L, e.packages().get(1).creationMs());
    // the next interval counts from the creation instant
    e.advanceTo(17_280 + 2_999);
    assertEquals(2, e.generatedPackages());
  }

  // ----------------------------------------------------------------- seed (SIM-11)

  private static List<PackageColour> colours(long seed) {
    SimulationEngine e = engine(60, 1, ones(), seed);
    e.advanceTo(60 * 60_000L);
    List<PackageColour> out = new ArrayList<>();
    for (Package p : e.packages()) {
      out.add(p.colour());
    }
    return out;
  }

  @Test
  void aFixedSeedGivesTheSameColourSequence() {
    assertEquals(colours(99), colours(99));
    assertTrue(colours(99).size() > 20);
  }

  @Test
  void differentSeedsGiveDifferentSequences() {
    assertFalse(colours(1).equals(colours(2)));
  }

  @Test
  void allThreeColoursOccur() {
    List<PackageColour> c = colours(5);
    assertTrue(c.contains(PackageColour.RED));
    assertTrue(c.contains(PackageColour.BLUE));
    assertTrue(c.contains(PackageColour.WHITE));
  }

  @Test
  void twoRunsWithTheSameSeedAreIdentical() {
    SimulationEngine a = engine(120, 1, ones(), 11);
    SimulationEngine b = engine(120, 1, ones(), 11);
    a.advanceTo(120 * 60_000L);
    b.advanceTo(120 * 60_000L);
    assertEquals(a.totalEnergyWh(), b.totalEnergyWh());
    assertEquals(a.completedPackages(), b.completedPackages());
    for (int i = 0; i < 6; i++) {
      assertEquals(a.stateName(i), b.stateName(i));
      assertEquals(a.processedSteps(i), b.processedSteps(i));
    }
  }

  @Test
  void pacingDoesNotChangeTheResult() {
    SimulationEngine one = engine(150, 1, ones(), 4);
    one.advanceTo(150 * 60_000L);
    SimulationEngine many = engine(150, 1, ones(), 4);
    for (long t = 0; t <= 150 * 60_000L; t += 7_919) {
      many.advanceTo(t);
    }
    many.advanceTo(150 * 60_000L);
    assertEquals(one.generatedPackages(), many.generatedPackages());
    assertEquals(one.completedPackages(), many.completedPackages());
    assertEquals(one.totalEnergyWh(), many.totalEnergyWh(), 1e-9);
  }

  @Test
  void colourCountsAddUp() {
    SimulationEngine e = engine(60, 1, ones(), 8);
    e.advanceTo(60 * 60_000L);
    assertEquals(e.generatedPackages(), e.packagesOfColour(PackageColour.RED)
        + e.packagesOfColour(PackageColour.BLUE) + e.packagesOfColour(PackageColour.WHITE));
  }

  // ----------------------------------------------------------------- finish (MOD-10)

  @Test
  void afterFinishNothingChanges() {
    SimulationEngine e = engine(60, 1, ones(), 8);
    e.advanceTo(30 * 60_000L);
    int generated = e.generatedPackages();
    int completed = e.completedPackages();
    double energy = e.totalEnergyWh();
    long now = e.now();
    String[] states = new String[6];
    for (int i = 0; i < 6; i++) {
      states[i] = e.stateName(i);
    }
    e.finish();
    assertTrue(e.isFinished());
    e.advanceTo(60 * 60_000L);
    assertEquals(generated, e.generatedPackages());
    assertEquals(completed, e.completedPackages());
    assertEquals(energy, e.totalEnergyWh());
    assertEquals(now, e.now());
    for (int i = 0; i < 6; i++) {
      assertEquals(states[i], e.stateName(i));
    }
  }

  @Test
  void packagesStillInTheLineAreNotCompletedByFinish() {
    SimulationEngine e = engine(10, 3, ones(), 42);
    e.advanceTo(10 * 60_000L);
    e.finish();
    assertEquals(4, e.generatedPackages());
    assertEquals(3, e.completedPackages());
    assertEquals(1, countHeld(e));
  }

  // ----------------------------------------------------------------- long runs, input

  @Test
  void aDayRunsFastAndEnergyIsPlausible() {
    long start = System.nanoTime();
    SimulationEngine e = new SimulationEngine(24 * 60 * 60_000L, 2.5, ones(), new SharedRandom(1));
    e.advanceTo(24 * 60 * 60_000L);
    long ms = (System.nanoTime() - start) / 1_000_000;
    assertTrue(ms < 3000, "took " + ms + " ms");
    assertEquals(576, e.generatedPackages());
    // between all idle and all active for 24 h and six machines
    assertTrue(e.totalEnergyWh() > 6 * 24 * 24.0);
    assertTrue(e.totalEnergyWh() < 6 * 24 * 120.0);
  }

  @Test
  void invalidInputIsRejected() {
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1000, 1, Arrays.asList(1.0), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1000, 0, ones(), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class, () -> new SimulationEngine(1000, 1,
        Arrays.asList(1.0, 1.0, 0.0, 1.0, 1.0, 1.0), new SharedRandom(1)));
  }

  @Test
  void seedTextIsParsedFromTheEnvironmentOrIgnored() {
    assertEquals(new SharedRandom(5).nextInt(1000), SharedRandom.fromSeedText("5").nextInt(1000));
    assertEquals(new SharedRandom(5).nextInt(1000), SharedRandom.fromSeedText(" 5 ").nextInt(1000));
    SharedRandom.fromSeedText("abc").nextInt(3);
    SharedRandom.fromSeedText(null).nextInt(3);
  }
}
