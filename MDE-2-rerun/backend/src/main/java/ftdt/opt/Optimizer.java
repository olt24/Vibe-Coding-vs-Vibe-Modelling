package ftdt.opt;

import ftdt.Goal;
import ftdt.sim.SharedRandom;
import ftdt.sim.SimConstants;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

/** The computation of the parameter suggestions (SRS OPT-3). */
@Erased
public final class Optimizer {

  private static final double MIN_INTERVAL = 1.0;
  private static final double MAX_INTERVAL = 5.0;
  private static final double MIN_MULTIPLIER = 0.5;
  private static final double MAX_MULTIPLIER = 2.0;

  /** What the nearest stored runs let expect of parameters. */
  public record Prediction(double packagesPerHour, double energyPerHour, double energyPerPackage) {
  }

  /** The suggested parameters of a goal with what is predicted for them. */
  public record Candidate(RunVector parameters, Prediction prediction) {
  }

  private Optimizer() {
  }

  /**
   * The best of {@code PREDICTION_RANDOM_SAMPLES} candidates for every goal.
   *
   * @param run    the parameters of the run the suggestions are for
   * @param index  the stored runs
   * @param fixG   whether g stays at the run's value
   * @param fixM   for each machine, in process order, whether its multiplier stays at the run's value
   * @param random the generator of the draws (SIM-11)
   */
  public static Map<Goal, Candidate> suggest(RunVector run, RunIndex index, boolean fixG, boolean[] fixM,
                                             SharedRandom random) {
    if (fixM.length != run.multipliers().size()) {
      throw new IllegalArgumentException("One flag per machine is needed, not " + fixM.length);
    }
    RunIndex.Entry[] stored = index.byRunId();
    Map<Goal, Candidate> best = new EnumMap<>(Goal.class);
    for (int i = 0; i < SimConstants.PREDICTION_RANDOM_SAMPLES; i++) {
      RunVector parameters = draw(run, fixG, fixM, random);
      Candidate candidate = new Candidate(parameters,
          predict(stored, RunIndex.vectorOf(parameters.packageGenerationInterval(), parameters.multipliers())));
      for (Goal goal : Goal.values()) {
        Candidate leading = best.get(goal);
        // an equal prediction does not displace the earlier candidate
        if (leading == null || isBetter(goal, candidate.prediction(), leading.prediction())) {
          best.put(goal, candidate);
        }
      }
    }
    return best;
  }

  private static boolean isBetter(Goal goal, Prediction one, Prediction other) {
    return switch (goal) {
      case MAX_PACKAGES_PER_HOUR -> one.packagesPerHour() > other.packagesPerHour();
      case MIN_ENERGY_PER_HOUR -> one.energyPerHour() < other.energyPerHour();
      case MIN_ENERGY_PER_PACKAGE -> one.energyPerPackage() < other.energyPerPackage();
    };
  }

  /* OPT-3 step 1: T and s are the run's, g and the multipliers are drawn unless they are fixed. */
  private static RunVector draw(RunVector run, boolean fixG, boolean[] fixM, SharedRandom random) {
    double interval = fixG ? run.packageGenerationInterval() : uniform(random, MIN_INTERVAL, MAX_INTERVAL);
    List<Double> multipliers = new ArrayList<>(fixM.length);
    for (int machine = 0; machine < fixM.length; machine++) {
      multipliers.add(fixM[machine] ? run.multipliers().get(machine) : uniform(random, MIN_MULTIPLIER, MAX_MULTIPLIER));
    }
    return new RunVector(run.simulationDays(), run.simulationHours(), run.simulationMinutes(), run.speedMultiplier(),
        interval, List.copyOf(multipliers));
  }

  /** Uniform in the range, rounded to one decimal. */
  private static double uniform(SharedRandom random, double from, double to) {
    return Math.round((from + random.nextDouble() * (to - from)) * 10) / 10.0;
  }

  /** OPT-3 steps 2 and 3 for one candidate. */
  static Prediction predict(RunIndex.Entry[] stored, int[] vector) {
    int[] nearest = nearest(stored, vector);
    if (nearest.length == 0) {
      return new Prediction(0, 0, 0);
    }
    double packages = 0;
    double energy = 0;
    // added in the order of the IDs, so that the same runs always give the same means, bit by bit
    Arrays.sort(nearest);
    for (int position : nearest) {
      packages += stored[position].generatedPackages() / stored[position].hours();
      energy += stored[position].totalEnergy() / stored[position].hours();
    }
    double packagesPerHour = packages / nearest.length;
    double energyPerHour = energy / nearest.length;
    return new Prediction(packagesPerHour, energyPerHour, packagesPerHour == 0 ? 0 : energyPerHour / packagesPerHour);
  }

  /*
   * The positions of the K runs with the smallest distance. The runs come by ascending ID and a later
   * one only displaces a run that is strictly farther, so equal distances go by ID.
   */
  private static int[] nearest(RunIndex.Entry[] stored, int[] vector) {
    int[] positions = new int[SimConstants.K];
    long[] distances = new long[SimConstants.K];
    int found = 0;
    for (int position = 0; position < stored.length; position++) {
      long distance = squaredDistance(stored[position].vector(), vector);
      if (found == SimConstants.K && distance >= distances[found - 1]) {
        continue;
      }
      int place = found < SimConstants.K ? found++ : found - 1;
      while (place > 0 && distances[place - 1] > distance) {
        distances[place] = distances[place - 1];
        positions[place] = positions[place - 1];
        place--;
      }
      distances[place] = distance;
      positions[place] = position;
    }
    return Arrays.copyOf(positions, found);
  }

  private static long squaredDistance(int[] one, int[] other) {
    long sum = 0;
    for (int i = 0; i < one.length; i++) {
      long difference = one[i] - other[i];
      sum += difference * difference;
    }
    return sum;
  }
}
