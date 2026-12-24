package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.sim.SharedRandom;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import org.junit.jupiter.api.Test;

/** The computation of SRS OPT-3: candidates, nearest runs, predictions, best per goal. */
class OptimizerTest {

  private static final long SEED = 20260518L;

  private static IndexEntry entry(long id, double g, double[] processOrder, int generated,
      double energy, double hours) {
    return new IndexEntry(id, RunVector.distanceVector(g, processOrder), hours, generated,
        energy);
  }

  private static double[] ms(double v) {
    return new double[] {v, v, v, v, v, v};
  }

  private static RunIndex sixRuns() {
    RunIndex index = new RunIndex();
    index.add(entry(1, 1.0, ms(1.0), 86, 500.0, 2.5));
    index.add(entry(2, 2.0, ms(1.5), 120, 640.0, 2.5));
    index.add(entry(3, 3.0, ms(0.5), 60, 300.0, 2.5));
    index.add(entry(4, 1.5, ms(2.0), 150, 900.0, 5.0));
    index.add(entry(5, 4.0, ms(1.0), 40, 280.0, 2.5));
    index.add(entry(6, 5.0, ms(1.2), 30, 200.0, 1.0));
    return index;
  }

  private static RunVector run(double g, double[] m) {
    return new RunVector(0, 2, 30, 2, g, m);
  }

  private static boolean oneDecimal(double value) {
    return Math.abs(value * 10.0 - Math.round(value * 10.0)) < 1e-9;
  }

  private static void assertSame(SuggestionResult a, SuggestionResult b) {
    assertEquals(a.getObjective(), b.getObjective());
    assertEquals(a.getG(), b.getG());
    for (int i = 0; i < 6; i++) {
      assertEquals(a.getM(i), b.getM(i));
    }
    assertEquals(a.getPredictedPackagesPerHour(), b.getPredictedPackagesPerHour());
    assertEquals(a.getPredictedEnergyPerHour(), b.getPredictedEnergyPerHour());
    assertEquals(a.getPredictedEnergyPerPackage(), b.getPredictedEnergyPerPackage());
  }

  @Test
  void withAFixedSeedTwoCallsChooseTheSameCandidates() {
    RunIndex index = sixRuns();
    boolean[] none = new boolean[6];
    List<SuggestionResult> first = Optimizer.suggest(run(2.0, ms(1.0)), index, false, none,
        new SharedRandom(SEED));
    List<SuggestionResult> second = Optimizer.suggest(run(2.0, ms(1.0)), index, false, none,
        new SharedRandom(SEED));
    assertEquals(3, first.size());
    for (int i = 0; i < 3; i++) {
      assertSame(first.get(i), second.get(i));
      assertEquals(Objective.values()[i], first.get(i).getObjective());
    }
    List<SuggestionResult> other = Optimizer.suggest(run(2.0, ms(1.0)), index, false, none,
        new SharedRandom(SEED + 1));
    boolean differs = false;
    for (int i = 0; i < 3; i++) {
      differs |= other.get(i).getG() != first.get(i).getG()
          || other.get(i).getM(0) != first.get(i).getM(0);
    }
    assertTrue(differs, "another seed gives other candidates");
  }

  @Test
  void aRunWithFixedGGetsSuggestionsWithItsGItsTAndSAndMultipliersInRange() {
    RunVector run = new RunVector(0, 3, 45, 7, 2.6, ms(1.0));
    List<SuggestionResult> suggestions = Optimizer.suggest(run, sixRuns(), true, new boolean[6],
        new SharedRandom(SEED));
    for (SuggestionResult s : suggestions) {
      assertEquals(2.6, s.getG());
      assertEquals(0, s.getDays());
      assertEquals(3, s.getHours());
      assertEquals(45, s.getMinutes());
      assertEquals(7, s.getSpeedMultiplier());
      for (int i = 0; i < 6; i++) {
        assertTrue(s.getM(i) >= 0.5 && s.getM(i) <= 2.0, "m " + s.getM(i));
        assertTrue(oneDecimal(s.getM(i)), "one decimal " + s.getM(i));
      }
    }
  }

  @Test
  void unfixedParametersStayInTheirRangesWithOneDecimal() {
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, ms(1.0)), sixRuns(), false,
        new boolean[6], new SharedRandom(SEED));
    for (SuggestionResult s : suggestions) {
      assertTrue(s.getG() >= 1.0 && s.getG() <= 5.0, "g " + s.getG());
      assertTrue(oneDecimal(s.getG()));
    }
  }

  @Test
  void fixedMultipliersKeepTheValueOfTheRun() {
    double[] runM = {1.1, 1.2, 1.3, 1.4, 1.5, 1.6};
    boolean[] fix = {true, false, true, false, false, true};
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, runM), sixRuns(), false,
        fix, new SharedRandom(SEED));
    for (SuggestionResult s : suggestions) {
      assertEquals(1.1, s.getM(0));
      assertEquals(1.3, s.getM(2));
      assertEquals(1.6, s.getM(5));
    }
  }

  @Test
  void withAnEmptyIndexAllPredictionsAreZeroAndAllGoalsGetTheFirstCandidate() {
    RunIndex empty = new RunIndex();
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, ms(1.0)), empty, false,
        new boolean[6], new SharedRandom(SEED));
    SharedRandom replay = new SharedRandom(SEED);
    double firstG = Optimizer.draw(replay, 1.0, 5.0);
    double[] firstM = new double[6];
    for (int i = 0; i < 6; i++) {
      firstM[i] = Optimizer.draw(replay, 0.5, 2.0);
    }
    for (SuggestionResult s : suggestions) {
      assertEquals(0.0, s.getPredictedPackagesPerHour());
      assertEquals(0.0, s.getPredictedEnergyPerHour());
      assertEquals(0.0, s.getPredictedEnergyPerPackage());
      assertEquals(firstG, s.getG());
      for (int i = 0; i < 6; i++) {
        assertEquals(firstM[i], s.getM(i));
      }
    }
  }

  @Test
  void whenAllPredictionsAreEqualTheEarlierCandidateWins() {
    RunIndex one = new RunIndex();
    one.add(entry(1, 1.0, ms(1.0), 86, 500.0, 2.5));
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, ms(1.0)), one, false,
        new boolean[6], new SharedRandom(SEED));
    assertSame(suggestions.get(0), suggestions.get(1), true);
    assertSame(suggestions.get(1), suggestions.get(2), true);
    assertEquals(86 / 2.5, suggestions.get(0).getPredictedPackagesPerHour(), 1e-9);
    assertEquals(500.0 / 2.5, suggestions.get(0).getPredictedEnergyPerHour(), 1e-9);
    assertEquals(500.0 / 86, suggestions.get(0).getPredictedEnergyPerPackage(), 1e-9);
  }

  private static void assertSame(SuggestionResult a, SuggestionResult b, boolean ignoreGoal) {
    assertEquals(a.getG(), b.getG());
    for (int i = 0; i < 6; i++) {
      assertEquals(a.getM(i), b.getM(i));
    }
  }

  @Test
  void theKNearestRunsAreSelectedAndTiesGoToTheLowerRunId() {
    IndexEntry[] same = new IndexEntry[7];
    for (int i = 0; i < 7; i++) {
      long id = 7 - i; // stored in descending id order
      same[i] = entry(id, 1.0, ms(1.0), (int) id * 10, id * 100.0, 1.0);
    }
    double[] prediction = Optimizer.predict(same, RunVector.distanceVector(1.0, ms(1.0)));
    assertEquals(30.0, prediction[0], 1e-9); // runs 1 to 5: (10 + 20 + 30 + 40 + 50) / 5
    assertEquals(300.0, prediction[1], 1e-9);
    assertEquals(10.0, prediction[2], 1e-9);
  }

  @Test
  void theNearestRunsByDistanceAreChosen() {
    IndexEntry[] entries = new IndexEntry[8];
    for (int i = 0; i < 8; i++) {
      entries[i] = entry(i + 1, 1.0 + i * 0.5, ms(1.0), (i + 1) * 10, 100.0, 1.0);
    }
    // closest to g = 1.1: g = 1.0, 1.5, 2.0, 2.5, 3.0 (runs 1 to 5)
    double[] prediction = Optimizer.predict(entries, RunVector.distanceVector(1.1, ms(1.0)));
    assertEquals(30.0, prediction[0], 1e-9);
    // closest to g = 4.4: g = 4.5, 4.0, 3.5, 3.0, 2.5 (runs 8, 7, 6, 5, 4)
    double[] far = Optimizer.predict(entries, RunVector.distanceVector(4.4, ms(1.0)));
    assertEquals(60.0, far[0], 1e-9);
  }

  @Test
  void fewerThanKRunsAreAllUsed() {
    IndexEntry[] two = {entry(1, 1.0, ms(1.0), 10, 100.0, 1.0),
        entry(2, 5.0, ms(2.0), 30, 300.0, 1.0)};
    double[] prediction = Optimizer.predict(two, RunVector.distanceVector(3.0, ms(1.0)));
    assertEquals(20.0, prediction[0], 1e-9);
    assertEquals(200.0, prediction[1], 1e-9);
  }

  @Test
  void theDistanceVectorHasTheOrderOfTheSrsNotTheProcessOrder() {
    double[] process = {1, 2, 3, 4, 5, 6}; // SL, VG2, CB, VG1, MP, HB
    double[] v = RunVector.distanceVector(9.0, process);
    assertEquals(9.0, v[0]);
    assertEquals(1.0, v[1]); // SortingLine01
    assertEquals(3.0, v[2]); // ConveyorBelt01
    assertEquals(4.0, v[3]); // VacuumGripper01
    assertEquals(2.0, v[4]); // VacuumGripper02
    assertEquals(5.0, v[5]); // MultiProcessing01
    assertEquals(6.0, v[6]); // HighBay01
  }

  @Test
  void aStoredRunThatIsStillRunningCountsWithZeroResults() {
    IndexEntry[] entries = {entry(1, 1.0, ms(1.0), 0, 0.0, 2.5)};
    double[] prediction = Optimizer.predict(entries, RunVector.distanceVector(1.0, ms(1.0)));
    assertEquals(0.0, prediction[0]);
    assertEquals(0.0, prediction[2], "energy per package is 0 without packages per hour");
  }

  @Test
  void theBestCandidatePerGoalHasTheBestPrediction() {
    RunIndex index = sixRuns();
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, ms(1.0)), index, false,
        new boolean[6], new SharedRandom(SEED));
    SuggestionResult packages = suggestions.get(0);
    SuggestionResult energyHour = suggestions.get(1);
    SuggestionResult energyPackage = suggestions.get(2);
    assertTrue(packages.getPredictedPackagesPerHour() >= energyHour.getPredictedPackagesPerHour());
    assertTrue(packages.getPredictedPackagesPerHour() >= energyPackage.getPredictedPackagesPerHour());
    assertTrue(energyHour.getPredictedEnergyPerHour() <= packages.getPredictedEnergyPerHour());
    assertTrue(energyPackage.getPredictedEnergyPerPackage()
        <= packages.getPredictedEnergyPerPackage());
    assertNotEquals(0.0, packages.getPredictedPackagesPerHour());
  }

  @Test
  void with20000IndexEntriesTheComputationTakesUnder10Seconds() {
    Random random = new Random(3);
    IndexEntry[] entries = new IndexEntry[20_000];
    for (int i = 0; i < entries.length; i++) {
      double[] m = new double[6];
      for (int j = 0; j < 6; j++) {
        m[j] = 0.5 + Math.round(random.nextDouble() * 15) / 10.0;
      }
      entries[i] = entry(i + 1, 1.0 + Math.round(random.nextDouble() * 40) / 10.0, m,
          random.nextInt(200), random.nextDouble() * 1000.0, 2.5);
    }
    long start = System.currentTimeMillis();
    List<SuggestionResult> suggestions = Optimizer.suggest(run(2.0, ms(1.0)), entries, false,
        new boolean[6], new SharedRandom(SEED));
    long millis = System.currentTimeMillis() - start;
    System.out.println("suggest with 20000 entries took " + millis + " ms");
    assertEquals(3, suggestions.size());
    assertTrue(millis < 10_000, "took " + millis + " ms");
  }

  @Test
  void theIndexAddsUpdatesAndReplaces() {
    RunIndex index = new RunIndex();
    index.add(entry(1, 1.0, ms(1.0), 0, 0.0, 2.5));
    assertEquals(1, index.size());
    assertTrue(index.update(1, 86, 500.0));
    assertEquals(86, index.get(1).getGeneratedPackages());
    assertEquals(500.0, index.get(1).getTotalEnergy());
    assertTrue(!index.update(99, 1, 1.0));
    index.add(entry(1, 2.0, ms(1.0), 5, 5.0, 2.5));
    assertEquals(1, index.size(), "same run id replaces");
    List<Long> ids = new ArrayList<>();
    for (IndexEntry e : index.snapshot()) {
      ids.add(e.getRunId());
    }
    assertEquals(List.of(1L), ids);
    index.clear();
    assertEquals(0, index.size());
  }
}
