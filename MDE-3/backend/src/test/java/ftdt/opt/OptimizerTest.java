package ftdt.opt;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.sim.SharedRandom;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The optimization of SRS OPT-3: candidates, nearest runs, predictions and the best per goal. */
class OptimizerTest {

  private static final List<Double> ONES = Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  private static final boolean[] NONE_FIXED = new boolean[6];

  private static RunVector run(double g, List<Double> m) {
    return RunVector.fromProcessOrder(0, 2, 30, 20, g, m);
  }

  private static double[] candidate(double g) {
    return new double[] {g, 1.0, 1.0, 1.0, 1.0, 1.0, 1.0};
  }

  /** An entry at g with the given generated packages, energy and T = 1 h. */
  private static void add(RunIndex index, long id, double g, int generated, double energy) {
    index.put(id, RunVector.fromProcessOrder(0, 1, 0, 1, g, ONES), generated, energy);
  }

  private static boolean oneDecimal(double v) {
    return Math.abs(v * 10.0 - Math.round(v * 10.0)) < 1e-9;
  }

  // ----------------------------------------------------------------- candidates

  @Test
  void aFixedGAndTheRunsTAndSpeedAreKeptAndTheMultipliersAreInRange() {
    RunIndex index = new RunIndex();
    for (int i = 0; i < 6; i++) {
      add(index, i + 1, 1.0 + i, 10 * i, 5.0 * i);
    }
    RunVector base = run(2.3, Arrays.asList(1.0, 1.1, 1.2, 1.3, 1.4, 1.5));
    List<Pick> picks = new Optimizer(new SharedRandom(42)).suggest(base, index, true, NONE_FIXED);
    assertEquals(3, picks.size());
    for (Pick p : picks) {
      assertEquals(2.3, p.vector.g, 0.0);
      assertEquals(0, p.vector.simulationDays);
      assertEquals(2, p.vector.simulationHours);
      assertEquals(30, p.vector.simulationMinutes);
      assertEquals(20, p.vector.speedMultiplier);
      for (double m : p.vector.multipliersInProcessOrder()) {
        assertTrue(m >= 0.5 && m <= 2.0, "m = " + m);
        assertTrue(oneDecimal(m), "m = " + m);
      }
    }
  }

  @Test
  void anUnfixedGIsInRangeWithOneDecimal() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 10, 5.0);
    for (Pick p : new Optimizer(new SharedRandom(1)).suggest(run(2.3, ONES), index, false,
        NONE_FIXED)) {
      assertTrue(p.vector.g >= 1.0 && p.vector.g <= 5.0, "g = " + p.vector.g);
      assertTrue(oneDecimal(p.vector.g));
    }
  }

  @Test
  void whenEverythingIsFixedTheSuggestionIsTheRun() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 10, 5.0);
    RunVector base = run(2.3, Arrays.asList(0.5, 0.6, 0.7, 0.8, 0.9, 1.0));
    boolean[] all = {true, true, true, true, true, true};
    for (Pick p : new Optimizer(new SharedRandom(1)).suggest(base, index, true, all)) {
      assertEquals(2.3, p.vector.g, 0.0);
      assertEquals(base.multipliersInProcessOrder(), p.vector.multipliersInProcessOrder());
    }
  }

  @Test
  void aFixedMultiplierIsTheRunsAndTheOthersAreDrawn() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 10, 5.0);
    RunVector base = run(2.3, Arrays.asList(1.9, 1.0, 1.0, 1.0, 1.0, 1.0));
    boolean[] fixed = {true, false, false, false, false, false}; // SortingLine01 fixed
    for (Pick p : new Optimizer(new SharedRandom(5)).suggest(base, index, false, fixed)) {
      assertEquals(1.9, p.vector.multipliersInProcessOrder().get(0), 0.0);
    }
  }

  @Test
  void twoCallsWithTheSameSeedGiveTheSameSuggestions() {
    RunIndex index = new RunIndex();
    for (int i = 0; i < 6; i++) {
      add(index, i + 1, 1.0 + 0.5 * i, 10 + 7 * i, 5.0 + 3 * i);
    }
    RunVector base = run(2.3, ONES);
    List<Pick> a = new Optimizer(new SharedRandom(99)).suggest(base, index, false, NONE_FIXED);
    List<Pick> b = new Optimizer(new SharedRandom(99)).suggest(base, index, false, NONE_FIXED);
    for (int i = 0; i < 3; i++) {
      assertArrayEquals(a.get(i).vector.distanceVector(), b.get(i).vector.distanceVector(), 0.0);
      assertEquals(a.get(i).packagesPerHour, b.get(i).packagesPerHour, 0.0);
      assertEquals(a.get(i).goal, b.get(i).goal);
    }
  }

  @Test
  void thePicksComeInTheOrderOfTheGoals() {
    List<Pick> picks = new Optimizer(new SharedRandom(3)).suggest(run(1.0, ONES), new RunIndex(),
        false, NONE_FIXED);
    assertEquals(OptimizationGoal.MAX_PACKAGES_PER_HOUR, picks.get(0).goal);
    assertEquals(OptimizationGoal.MIN_ENERGY_PER_HOUR, picks.get(1).goal);
    assertEquals(OptimizationGoal.MIN_ENERGY_PER_PACKAGE, picks.get(2).goal);
  }

  // ----------------------------------------------------------------- empty index

  @Test
  void withAnEmptyIndexAllPredictionsAreZeroAndEveryGoalGetsTheFirstCandidate() {
    SharedRandom replay = new SharedRandom(7);
    double g = Math.round((1.0 + replay.nextDouble() * 4.0) * 10.0) / 10.0;
    double[] expected = new double[7];
    expected[0] = g;
    for (int i = 1; i < 7; i++) {
      expected[i] = Math.round((0.5 + replay.nextDouble() * 1.5) * 10.0) / 10.0;
    }
    List<Pick> picks = new Optimizer(new SharedRandom(7)).suggest(run(2.3, ONES), new RunIndex(),
        false, NONE_FIXED);
    for (Pick p : picks) {
      assertEquals(0.0, p.packagesPerHour, 0.0);
      assertEquals(0.0, p.energyPerHour, 0.0);
      assertEquals(0.0, p.energyPerPackage, 0.0);
      assertArrayEquals(expected, p.vector.distanceVector(), 0.0);
    }
  }

  // ----------------------------------------------------------------- nearest runs

  @Test
  void theMeanIsOverTheFiveNearestRuns() {
    List<RunIndex.Entry> entries = new ArrayList<>();
    RunIndex index = new RunIndex();
    for (int i = 1; i <= 7; i++) {
      add(index, i, i, 10 * i, 100.0 * i); // g = 1..7, packages and energy grow with g
    }
    double[] mean = Optimizer.predict(candidate(1.0), index.snapshot());
    // the five nearest to g = 1.0 are the runs with g 1..5: mean of 10..50 and of 100..500
    assertEquals(30.0, mean[0], 1e-9);
    assertEquals(300.0, mean[1], 1e-9);
    entries.addAll(index.snapshot());
    assertEquals(7, entries.size());
  }

  @Test
  void fewerThanKRunsAreAllUsed() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 10, 100.0);
    add(index, 2, 5.0, 20, 200.0);
    add(index, 3, 3.0, 60, 600.0);
    double[] mean = Optimizer.predict(candidate(1.0), index.snapshot());
    assertEquals(30.0, mean[0], 1e-9);
    assertEquals(300.0, mean[1], 1e-9);
  }

  @Test
  void ties_goToTheLowerRunId() {
    RunIndex index = new RunIndex();
    for (long id = 6; id >= 1; id--) { // inserted in descending order
      add(index, id, 2.0, (int) id, 10.0 * id);
    }
    double[] mean = Optimizer.predict(candidate(2.0), index.snapshot());
    // runs 1..5 are chosen: mean of 1..5 is 3, not the 4 of runs 2..6
    assertEquals(3.0, mean[0], 1e-9);
    assertEquals(30.0, mean[1], 1e-9);
  }

  @Test
  void aTieAtTheBoundaryKeepsTheLowerIdsOnly() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 10, 0.0); // distance 0
    for (long id = 2; id <= 4; id++) {
      add(index, id, 1.0, 20, 0.0); // distance 0, too
    }
    for (long id = 10; id <= 12; id++) { // three runs at the same larger distance
      add(index, id, 2.0, (int) (id * 100), 0.0);
    }
    double[] mean = Optimizer.predict(candidate(1.0), index.snapshot());
    // four exact runs and one place left: run 10 wins the tie against 11 and 12
    assertEquals((10 + 20 + 20 + 20 + 1000) / 5.0, mean[0], 1e-9);
  }

  @Test
  void anUnfinishedRunWithoutResultsCounts() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 0, 0.0); // created, not finished: 0 packages
    add(index, 2, 1.0, 40, 80.0);
    double[] mean = Optimizer.predict(candidate(1.0), index.snapshot());
    assertEquals(20.0, mean[0], 1e-9);
    assertEquals(40.0, mean[1], 1e-9);
  }

  @Test
  void theMeanUsesEachRunsOwnTInHours() {
    RunIndex index = new RunIndex();
    index.put(1, RunVector.fromProcessOrder(0, 3, 0, 1, 1.0, ONES), 60, 300.0); // 3 h
    index.put(2, RunVector.fromProcessOrder(0, 1, 30, 1, 1.0, ONES), 45, 150.0); // 1.5 h
    double[] mean = Optimizer.predict(candidate(1.0), index.snapshot());
    assertEquals((20.0 + 30.0) / 2.0, mean[0], 1e-9);
    assertEquals((100.0 + 100.0) / 2.0, mean[1], 1e-9);
  }

  @Test
  void withoutRunsThePredictionIsZero() {
    double[] mean = Optimizer.predict(candidate(1.0), new ArrayList<RunIndex.Entry>());
    assertArrayEquals(new double[] {0.0, 0.0}, mean, 0.0);
  }

  // ----------------------------------------------------------------- goals

  @Test
  void theEnergyPerPackageIsZeroWhenNoPackagesArePredicted() {
    RunIndex index = new RunIndex();
    add(index, 1, 1.0, 0, 100.0);
    for (Pick p : new Optimizer(new SharedRandom(2)).suggest(run(1.0, ONES), index, false,
        NONE_FIXED)) {
      assertEquals(0.0, p.packagesPerHour, 0.0);
      assertEquals(100.0, p.energyPerHour, 1e-9);
      assertEquals(0.0, p.energyPerPackage, 0.0);
    }
  }

  @Test
  void eachGoalGetsTheBestCandidateOfItsKind() {
    RunIndex index = new RunIndex();
    long id = 1;
    for (int i = 0; i < 5; i++) { // a good cluster: small g and m, many packages, little energy
      index.put(id++, new RunVector(0, 1, 0, 1, 1.0,
          new double[] {0.5, 0.5, 0.5, 0.5, 0.5, 0.5}), 100, 50.0);
    }
    for (int i = 0; i < 5; i++) { // a bad cluster: large g and m, few packages, much energy
      index.put(id++, new RunVector(0, 1, 0, 1, 5.0,
          new double[] {2.0, 2.0, 2.0, 2.0, 2.0, 2.0}), 10, 500.0);
    }
    List<Pick> picks = new Optimizer(new SharedRandom(11)).suggest(run(3.0, ONES), index, false,
        NONE_FIXED);
    Pick most = picks.get(0);
    Pick leastEnergy = picks.get(1);
    Pick leastPerPackage = picks.get(2);
    assertEquals(100.0, most.packagesPerHour, 1e-9, "a candidate inside the good cluster");
    assertEquals(50.0, leastEnergy.energyPerHour, 1e-9);
    assertEquals(0.5, leastPerPackage.energyPerPackage, 1e-9);
    assertTrue(most.vector.g < 3.0);
  }
}
