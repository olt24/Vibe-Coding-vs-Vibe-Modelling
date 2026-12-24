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

/** The engine against the hand trace of one package, AC-2, AC-3, AS-2 and its properties. */
class SimulationEngineTest {

  private static final int SL = 0;
  private static final int VG2 = 1;
  private static final int CB = 2;
  private static final int VG1 = 3;
  private static final int MP = 4;
  private static final int HB = 5;

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  private static SimulationEngine engine(double g, long seed) {
    return new SimulationEngine(g, ones(), new SharedRandom(seed));
  }

  /** An engine that only ever creates one package (g so large that no second is due). */
  private static SimulationEngine single(long advanceMs) {
    SimulationEngine engine = engine(10_000, 1);
    engine.advanceTo(advanceMs);
    return engine;
  }

  private static void assertStates(SimulationEngine e, String... names) {
    for (int i = 0; i < names.length; i++) {
      if (names[i] != null) {
        assertEquals(names[i], e.getStateName(i), "machine " + i + " at " + e.getTimeMs());
      }
    }
  }

  // --- the hand trace of D8 -------------------------------------------------------------------

  @Test
  void thePackageIsCreatedAtTimeZeroAndTheSortingLineRuns() {
    SimulationEngine e = single(1);
    assertEquals(1, e.getGeneratedPackages());
    assertEquals(0, e.getPackages().get(0).getId());
    assertEquals(0L, e.getPackages().get(0).getCreationMs());
    assertStates(e, "Running");
    assertEquals(SimMachineState.RUNNING, e.getTwinState(SL));
    assertEquals(e.getPackages().get(0), e.getHeldPackage(SL));
  }

  @Test
  void theSingleLoadWalksThroughEveryMilestoneOfTheTrace() {
    // each time is the instant of a change; the engine is advanced to one ms after it
    assertStates(single(5_281), e0(5_281), "P1toP2", null, null, null, null);
    assertStates(single(17_281), null, "P2toP3", null, null, null, null);
    assertEquals(1, single(17_281).getPackages().get(0).getTransfers());
    assertStates(single(33_281), null, "P3toP4", "WaitingGripper", null, null, null);
    assertStates(single(35_281), null, "P4", "Running", "IdleToConveyor", null, null);
    assertStates(single(38_961), null, null, "WaitingOutgoing", null, null, null);
    assertStates(single(42_281), null, null, "WaitingIncoming", "ConveyorToMultiIncoming",
        "WaitingIncoming", null);
    assertStates(single(47_281), null, null, null, "MultiIncomingToIdle2", "WaitingGripper", null);
    assertStates(single(52_281), null, null, null, "Idle2", "Running", null);
    assertStates(single(85_281), null, null, null, "Idle2ToIdle3", "WaitingOutgoing", null);
    assertStates(single(88_281), null, null, null, "Idle3", "WaitingOutgoing",
        "GettingReadyToReceive");
    assertStates(single(120_281), null, null, null, "Idle3ToMultiOutgoing", "WaitingOutgoing",
        "WaitingForGripperToLoad");
    assertStates(single(135_281), null, null, null, "MultiOutgoingToHighbay", "WaitingIncoming",
        "WaitingForGripperToLoad");
    assertStates(single(141_281), null, null, null, "HighbayToIdle3", null, "StoringPacket");
    SimulationEngine done = single(173_281);
    assertStates(done, null, null, null, null, null, "NotReadyToReceive");
    assertEquals(173_280L, done.getPackages().get(0).getCompletionMs());
  }

  /** The sorting line leaves Running to the outgoing state of the package colour. */
  private static String e0(long ms) {
    SimulationEngine e = single(ms);
    return "WaitingOutgoing" + switch (e.getPackages().get(0).getColour()) {
      case RED -> "Red";
      case BLUE -> "Blue";
      case WHITE -> "White";
    };
  }

  @Test
  void theMilestoneJustBeforeAnInstantHasNotChangedYet() {
    assertStates(single(5_280), "Running", "P1");
    assertStates(single(17_280), null, "P1toP2");
    assertStates(single(173_280), null, null, null, null, null, "StoringPacket");
  }

  @Test
  void theFirstPackageHasALeadTimeOf17328Seconds() {
    SimulationEngine e = single(200_000);
    LinePackage first = e.getPackages().get(0);
    assertTrue(first.isCompleted());
    assertEquals(173_280L, first.getCompletionMs() - first.getCreationMs());
    assertEquals(6, first.getTransfers());
    assertEquals(1, e.getCompletedPackages());
    assertNull(e.getHeldPackage(HB));
    assertEquals(-1, first.getHolder());
  }

  // --- acceptance values ----------------------------------------------------------------------

  private static void assertWithin5Percent(double expected, double actual, String what) {
    assertEquals(expected, actual, expected * 0.05, what);
  }

  @Test
  void ac2FiveMinutesWithGapOfFiveMinutes() {
    SimulationEngine e = engine(5, 1);
    e.advanceTo(300_000);
    e.finish();

    assertEquals(1, e.getGeneratedPackages());
    assertEquals(1, e.getCompletedPackages());
    LinePackage first = e.getPackages().get(0);
    assertEquals(173.28, (first.getCompletionMs() - first.getCreationMs()) / 1000.0, 1e-9);

    double[] expected = {2.14, 2.88, 2.10, 3.17, 2.88, 3.71};
    for (int i = 0; i < expected.length; i++) {
      assertWithin5Percent(expected[i], e.getEnergyWh(i), e.getMachineName(i));
    }
    assertWithin5Percent(16.88, e.getTotalEnergyWh(), "total energy");
    int[] steps = {1, 1, 1, 2, 1, 1};
    for (int i = 0; i < steps.length; i++) {
      assertEquals(steps[i], e.getProcessedSteps(i), e.getMachineName(i));
    }
  }

  @Test
  void ac3TenMinutesWithGapOfThreeMinutes() {
    SimulationEngine e = engine(3, 1);
    e.advanceTo(600_000);
    e.finish();

    assertEquals(4, e.getGeneratedPackages());
    assertEquals(3, e.getCompletedPackages());
    assertWithin5Percent(39.78, e.getTotalEnergyWh(), "total energy");
    assertEquals(Arrays.asList(0L, 180_000L, 360_000L, 540_000L), creationTimes(e));
  }

  private static List<Long> creationTimes(SimulationEngine e) {
    List<Long> times = new ArrayList<>();
    for (LinePackage p : e.getPackages()) {
      times.add(p.getCreationMs());
    }
    return times;
  }

  @Test
  void as2TheSortingLineRunsForFiveAndAHalfSecondsAtMultiplierOne() {
    SimulationEngine e = engine(10_000, 1);
    e.advanceTo(5_279);
    assertStates(e, "Running");
    e.advanceTo(5_281);
    assertTrue(e.getStateName(SL).startsWith("WaitingOutgoing"));
  }

  @Test
  void aMultiplierOfTwoHalvesTheDuration() {
    List<Double> m = ones();
    m.set(SL, 2.0);
    SimulationEngine e = new SimulationEngine(10_000, m, new SharedRandom(1));
    e.advanceTo(2_639);
    assertStates(e, "Running");
    e.advanceTo(2_641);
    assertTrue(e.getStateName(SL).startsWith("WaitingOutgoing"));
  }

  @Test
  void aSlowerMachineTakesLonger() {
    List<Double> m = ones();
    m.set(SL, 0.5);
    SimulationEngine e = new SimulationEngine(10_000, m, new SharedRandom(1));
    e.advanceTo(10_559);
    assertStates(e, "Running");
    e.advanceTo(10_561);
    assertTrue(e.getStateName(SL).startsWith("WaitingOutgoing"));
  }

  // --- creation -------------------------------------------------------------------------------

  @Test
  void aCreationThatIsDueWhileTheLineIsBusyWaitsUntilItIsFree() {
    // g = 0.05 min = 3 s: due at 3 s while SortingLine01 is still Running until 5.28 s, and it
    // holds its package until the transfer to VacuumGripper02 at 17.28 s
    SimulationEngine e = engine(0.05, 1);
    e.advanceTo(17_279);
    assertEquals(1, e.getGeneratedPackages());
    e.advanceTo(17_281);
    assertEquals(2, e.getGeneratedPackages());
    assertEquals(17_280L, e.getPackages().get(1).getCreationMs());
  }

  @Test
  void theCreationTimerRestartsAtTheActualCreation() {
    SimulationEngine e = engine(0.05, 1); // g = 3 s
    e.advanceTo(17_281);
    // package 1 was created at 17.28 s; the next is due 3 s later, at 20.28 s, but the line
    // holds package 1 until it has run and moved on, which happens at 17.28 + 5.28 s + wait
    long second = e.getPackages().get(1).getCreationMs();
    e.advanceTo(60_000);
    long third = e.getPackages().get(2).getCreationMs();
    assertTrue(third >= second + 3_000, second + " " + third);
  }

  // --- properties -----------------------------------------------------------------------------

  private static String fingerprint(SimulationEngine e) {
    StringBuilder text = new StringBuilder();
    text.append(e.getTimeMs()).append('|');
    for (int i = 0; i < e.getMachineCount(); i++) {
      text.append(e.getStateName(i)).append(',').append(e.getTwinState(i)).append(',')
          .append(e.getHeldPackage(i) == null ? -1 : e.getHeldPackage(i).getId()).append(',')
          .append(e.getEnergyWh(i)).append(',').append(e.getProcessedSteps(i)).append(';');
    }
    for (LinePackage p : e.getPackages()) {
      text.append(p.getId()).append(p.getColour()).append(p.getCreationMs()).append('/')
          .append(p.getCompletionMs()).append('/').append(p.getTransfers()).append(';');
    }
    return text.toString();
  }

  @Test
  void theSameSeedGivesTheSameColoursAndDifferentSeedsDiffer() {
    List<PackageColour> first = colours(engine(1, 99), 1_200_000);
    List<PackageColour> again = colours(engine(1, 99), 1_200_000);
    assertEquals(first, again);
    assertTrue(first.size() >= 10);
    boolean anyDifferent = false;
    for (long seed = 1; seed < 6 && !anyDifferent; seed++) {
      anyDifferent = !first.equals(colours(engine(1, seed), 1_200_000));
    }
    assertTrue(anyDifferent);
  }

  private static List<PackageColour> colours(SimulationEngine e, long ms) {
    e.advanceTo(ms);
    List<PackageColour> list = new ArrayList<>();
    for (LinePackage p : e.getPackages()) {
      list.add(p.getColour());
    }
    return list;
  }

  @Test
  void smallStepsGiveTheSameResultAsOneLargeStep() {
    SimulationEngine big = engine(1, 5);
    big.advanceTo(600_000);
    SimulationEngine small = engine(1, 5);
    for (long t = 50; t <= 600_000; t += 50) {
      small.advanceTo(t);
    }
    assertEquals(fingerprint(big), fingerprint(small));
    SimulationEngine odd = engine(1, 5);
    for (long t = 777; t < 600_000; t += 777) {
      odd.advanceTo(t);
    }
    odd.advanceTo(600_000);
    assertEquals(fingerprint(big), fingerprint(odd));
  }

  @Test
  void nothingIsProcessedAtTheEndInstantItself() {
    SimulationEngine e = engine(5, 1);
    e.advanceTo(300_000); // a creation is due exactly now
    assertEquals(1, e.getGeneratedPackages());
    e.advanceTo(300_001); // the next call processes the instant
    assertEquals(2, e.getGeneratedPackages());
    assertEquals(300_000L, e.getPackages().get(1).getCreationMs());
  }

  @Test
  void aFinishedRunDoesNotChangeAnyMore() {
    SimulationEngine e = engine(1, 3);
    e.advanceTo(400_000);
    e.finish();
    assertTrue(e.isFinished());
    String before = fingerprint(e);
    e.advanceTo(900_000);
    e.advanceTo(2_000_000);
    assertEquals(before, fingerprint(e));
    // packages still in the line are not completed
    int inLine = 0;
    for (LinePackage p : e.getPackages()) {
      if (!p.isCompleted()) {
        inLine++;
      }
    }
    assertTrue(inLine >= 1);
  }

  @Test
  void advancingBackwardsIsRejected() {
    SimulationEngine e = engine(1, 1);
    e.advanceTo(10_000);
    assertThrows(IllegalArgumentException.class, () -> e.advanceTo(9_999));
    e.advanceTo(10_000); // the same time is allowed and changes nothing
  }

  @Test
  void energyOnlyDependsOnTheSimulatedTime() {
    SimulationEngine e = engine(1, 1);
    e.advanceTo(100_000);
    double at100 = e.getTotalEnergyWh();
    SimulationEngine f = engine(1, 1);
    f.advanceTo(50_000);
    f.advanceTo(100_000);
    assertEquals(at100, f.getTotalEnergyWh(), 1e-12);
    assertTrue(at100 > 6 * SimConstants.IDLE_ENERGY_USAGE * 100.0 / 3600.0);
    assertTrue(at100 < 6 * SimConstants.ACTIVE_ENERGY_USAGE * 100.0 / 3600.0);
  }

  @Test
  void theInvariantsHoldOverALongRun() {
    // T = 12 min, g = 1.0: no machine receives more than 20 packages (VacuumGripper01 receives
    // every package twice), so heat plays no role yet
    SimulationEngine e = engine(1.0, 11);
    for (long t = 250; t <= 720_000; t += 250) {
      e.advanceTo(t);
      List<Integer> seen = new ArrayList<>();
      for (int i = 0; i < e.getMachineCount(); i++) {
        assertTrue(e.getStateIndex(i) >= 0
            && e.getStateIndex(i) < MachineModel.machine(i).getStates().size());
        LinePackage held = e.getHeldPackage(i);
        if (held != null) {
          assertFalse(seen.contains(held.getId()), "package in two machines");
          seen.add(held.getId());
          assertEquals(i, held.getHolder());
          assertFalse(held.isCompleted());
        }
      }
    }
    for (int i = 0; i < e.getGeneratedPackages(); i++) {
      assertEquals(i, e.getPackages().get(i).getId());
    }
    for (int i = 0; i < e.getMachineCount(); i++) {
      assertTrue(e.getProcessedSteps(i) <= 20, e.getMachineName(i) + " " + e.getProcessedSteps(i));
    }
    assertTrue(e.getGeneratedPackages() >= 5, "generated " + e.getGeneratedPackages());
    assertTrue(e.getCompletedPackages() >= 1);
    assertEquals(e.getGeneratedPackages(), e.getPackagesOfColour(PackageColour.RED)
        + e.getPackagesOfColour(PackageColour.BLUE) + e.getPackagesOfColour(PackageColour.WHITE));
  }

  @Test
  void thePackagesListCannotBeChanged() {
    SimulationEngine e = single(1);
    assertNotNull(e.getPackages());
    assertThrows(UnsupportedOperationException.class, () -> e.getPackages().clear());
  }

  @Test
  void invalidParametersAreRejected() {
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(0, ones(), new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1, new ArrayList<>(Arrays.asList(1.0, 1.0)), new SharedRandom(1)));
    List<Double> zero = ones();
    zero.set(2, 0.0);
    assertThrows(IllegalArgumentException.class,
        () -> new SimulationEngine(1, zero, new SharedRandom(1)));
    assertThrows(IllegalArgumentException.class, () -> new SimulationEngine(1, ones(), null));
  }
}
