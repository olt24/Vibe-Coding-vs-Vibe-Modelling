package ftdt.opt;

import ftdt.Goal;
import ftdt.sim.SharedRandom;
import ftdt.sim.SimConstants;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The computation of SRS OPT-3 on hand-made indexes. */
class OptimizerTest {

  private static final long SEED = 4711;
  private static final boolean[] NONE_FIXED = new boolean[6];
  private static final boolean[] ALL_FIXED = {true, true, true, true, true, true};

  private static List<Double> all(double multiplier) {
    return Collections.nCopies(6, multiplier);
  }

  private static RunVector run(double interval, List<Double> multipliers) {
    return new RunVector(0, 2, 30, 7, interval, multipliers);
  }

  private static RunIndex.Entry entry(long id, double interval, double multiplier, int packages, double energy,
                                      long minutes) {
    return RunIndex.Entry.of(id, interval, all(multiplier), packages, energy, minutes);
  }

  private static RunIndex index(RunIndex.Entry... entries) {
    RunIndex index = new RunIndex();
    for (RunIndex.Entry entry : entries) {
      index.put(entry);
    }
    return index;
  }

  private static RunIndex sixRuns() {
    return index(entry(1, 1.0, 1.0, 36, 293.4, 60), entry(2, 1.5, 0.5, 20, 500, 60),
        entry(3, 3.0, 1.2, 50, 400, 150), entry(4, 4.5, 2.0, 60, 900, 120),
        entry(5, 2.0, 1.6, 10, 80, 30), entry(6, 5.0, 0.8, 70, 1500, 600));
  }

  private static SharedRandom configuredGenerator() {
    String before = System.setProperty(SharedRandom.SEED_SETTING, Long.toString(SEED));
    try {
      return SharedRandom.configured();
    } finally {
      if (before == null) {
        System.clearProperty(SharedRandom.SEED_SETTING);
      } else {
        System.setProperty(SharedRandom.SEED_SETTING, before);
      }
    }
  }

  private static void assertOneDecimalWithin(double value, double from, double to) {
    assertTrue(value >= from && value <= to, value + " outside [" + from + ", " + to + "]");
    assertEquals(Math.round(value * 10) / 10.0, value, "one decimal");
  }

  @Test
  void aFixedSeedGivesTheSameSuggestionsEveryTime() {
    RunVector run = run(1.0, all(1.0));

    Map<Goal, Optimizer.Candidate> first =
        Optimizer.suggest(run, sixRuns(), false, NONE_FIXED, configuredGenerator());
    Map<Goal, Optimizer.Candidate> second =
        Optimizer.suggest(run, sixRuns(), false, NONE_FIXED, configuredGenerator());

    assertEquals(3, first.size());
    assertEquals(first, second);
  }

  @Test
  void keepsWhatIsFixedAndDrawsTheRestInItsRange() {
    List<Double> multipliers = List.of(1.0, 0.7, 1.3, 1.9, 0.5, 2.0);
    boolean[] fixedGripper = {false, false, false, true, false, false};

    for (Optimizer.Candidate suggested : Optimizer.suggest(run(2.7, multipliers), sixRuns(), true, fixedGripper,
        new SharedRandom(SEED)).values()) {
      RunVector parameters = suggested.parameters();
      assertEquals(2.7, parameters.packageGenerationInterval());
      assertEquals(0, parameters.simulationDays());
      assertEquals(2, parameters.simulationHours());
      assertEquals(30, parameters.simulationMinutes());
      assertEquals(7, parameters.speedMultiplier());
      assertEquals(6, parameters.multipliers().size());
      assertEquals(1.9, parameters.multipliers().get(3));
      parameters.multipliers().forEach(m -> assertOneDecimalWithin(m, 0.5, 2.0));
    }
    for (Optimizer.Candidate suggested : Optimizer.suggest(run(2.7, multipliers), sixRuns(), false, NONE_FIXED,
        new SharedRandom(SEED)).values()) {
      assertOneDecimalWithin(suggested.parameters().packageGenerationInterval(), 1.0, 5.0);
    }
  }

  @Test
  void withoutStoredRunsEverythingIsZeroAndTheFirstCandidateWins() {
    Random draws = new Random(SEED);
    double interval = Math.round((1.0 + draws.nextDouble() * 4.0) * 10) / 10.0;
    List<Double> multipliers = new ArrayList<>();
    for (int i = 0; i < 6; i++) {
      multipliers.add(Math.round((0.5 + draws.nextDouble() * 1.5) * 10) / 10.0);
    }

    Map<Goal, Optimizer.Candidate> best =
        Optimizer.suggest(run(1.0, all(1.0)), new RunIndex(), false, NONE_FIXED, new SharedRandom(SEED));

    for (Goal goal : Goal.values()) {
      assertEquals(new Optimizer.Prediction(0, 0, 0), best.get(goal).prediction());
      assertEquals(interval, best.get(goal).parameters().packageGenerationInterval());
      assertEquals(multipliers, best.get(goal).parameters().multipliers());
    }
  }

  @Test
  void predictsTheMeanRatesOfTheSelectedRunsPerConfiguredHour() {
    RunIndex index = index(entry(1, 1.0, 1.0, 30, 300, 60), entry(2, 1.0, 1.0, 60, 1000, 120));

    Optimizer.Prediction predicted = Optimizer.suggest(run(1.0, all(1.0)), index, true, ALL_FIXED,
        new SharedRandom(SEED)).get(Goal.MAX_PACKAGES_PER_HOUR).prediction();

    assertEquals(30.0, predicted.packagesPerHour(), 1e-9);
    assertEquals(400.0, predicted.energyPerHour(), 1e-9);
    assertEquals(400.0 / 30, predicted.energyPerPackage(), 1e-9);
  }

  @Test
  void aPredictionWithoutPackagesHasNoEnergyPerPackage() {
    Optimizer.Prediction predicted =
        Optimizer.predict(index(entry(1, 1.0, 1.0, 0, 50, 60)).byRunId(), RunIndex.vectorOf(1.0, all(1.0)));

    assertEquals(new Optimizer.Prediction(0, 50, 0), predicted);
  }

  @Test
  void takesTheNearestRunsAndAmongEquallyNearOnesTheLowerIds() {
    // two at distance 0; six at distance 0.1, of which only three places are left
    RunIndex index = index(entry(10, 1.0, 1.0, 1, 0, 60), entry(11, 1.0, 1.0, 1, 0, 60),
        entry(8, 1.1, 1.0, 1000, 0, 60), entry(7, 0.9, 1.0, 1000, 0, 60),
        entry(3, 1.1, 1.0, 10, 0, 60), entry(4, 0.9, 1.0, 10, 0, 60),
        entry(5, 1.1, 1.0, 10, 0, 60), entry(9, 0.9, 1.0, 1000, 0, 60),
        // far away
        entry(1, 5.0, 2.0, 100000, 0, 60));

    Optimizer.Prediction predicted = Optimizer.predict(index.byRunId(), RunIndex.vectorOf(1.0, all(1.0)));

    assertEquals(SimConstants.K, 5);
    assertEquals((1 + 1 + 10 + 10 + 10) / 5.0, predicted.packagesPerHour(), 1e-9);
  }

  @Test
  void theVectorFollowsTheOrderOfOpt3() {
    // given in process order: SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, ...
    assertArrayEquals(new int[] {30, 5, 7, 8, 6, 9, 10},
        RunIndex.vectorOf(3.0, List.of(0.5, 0.6, 0.7, 0.8, 0.9, 1.0)));
  }

  @Test
  void eachGoalSuggestsParametersNearTheRunsThatServeIt() {
    RunIndex index = new RunIndex();
    for (int i = 0; i < 5; i++) {
      // fast: most packages. frugal: least energy. efficient: least energy per package
      index.put(entry(1 + i, 1.0, 2.0, 100, 2000, 60));
      index.put(entry(11 + i, 5.0, 0.5, 10, 300, 60));
      index.put(entry(21 + i, 3.0, 1.2, 80, 800, 60));
    }

    Map<Goal, Optimizer.Candidate> best =
        Optimizer.suggest(run(1.0, all(1.0)), index, false, NONE_FIXED, new SharedRandom(SEED));

    assertEquals(100.0, best.get(Goal.MAX_PACKAGES_PER_HOUR).prediction().packagesPerHour(), 1e-9);
    assertEquals(300.0, best.get(Goal.MIN_ENERGY_PER_HOUR).prediction().energyPerHour(), 1e-9);
    assertEquals(10.0, best.get(Goal.MIN_ENERGY_PER_PACKAGE).prediction().energyPerPackage(), 1e-9);
  }

  @Test
  void twentyThousandStoredRunsAreSearchedInLessThanTenSeconds() {
    Random random = new Random(SEED);
    RunIndex index = new RunIndex();
    for (int id = 0; id < 20_000; id++) {
      List<Double> multipliers = new ArrayList<>();
      for (int i = 0; i < 6; i++) {
        multipliers.add((5 + random.nextInt(16)) / 10.0);
      }
      index.put(RunIndex.Entry.of(id, (10 + random.nextInt(41)) / 10.0, multipliers, random.nextInt(100),
          random.nextDouble() * 1000, 60));
    }

    long begin = System.nanoTime();
    Optimizer.suggest(run(1.0, all(1.0)), index, false, NONE_FIXED, new SharedRandom(SEED));
    long millis = (System.nanoTime() - begin) / 1_000_000;

    System.out.println("PER-4: suggestions from 20,000 runs in " + millis + " ms");
    assertTrue(millis < 10_000, "took " + millis + " ms");
  }
}
