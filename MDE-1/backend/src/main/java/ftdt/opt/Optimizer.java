/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

import ftdt.sim.SharedRandom;
import ftdt.sim.SimConstants;
import java.util.ArrayList;
import java.util.List;

/**
 * The computation of the parameter suggestions (SRS OPT-3, steps 1 to 4). Pure Java: all random
 * numbers come from the shared generator, so that with a fixed seed and the same index two calls
 * give the same suggestions (SIM-11).
 */
@jsweet.lang.Erased
public final class Optimizer {

  static final double G_MIN = 1.0;
  static final double G_MAX = 5.0;
  static final double M_MIN = 0.5;
  static final double M_MAX = 2.0;

  private Optimizer() {
  }

  /**
   * Computes one suggestion per goal.
   *
   * @param run the run whose parameters are copied (T and s, and g and the multipliers if fixed)
   * @param index the stored runs
   * @param fixG whether g keeps the run's value
   * @param fixM per machine in process order whether its multiplier keeps the run's value
   * @param random the shared generator
   * @return exactly three suggestions in the order of {@link Objective}
   */
  public static List<SuggestionResult> suggest(RunVector run, RunIndex index, boolean fixG,
      boolean[] fixM, SharedRandom random) {
    return suggest(run, index.snapshot(), fixG, fixM, random);
  }

  /** The same for a snapshot of the index. */
  public static List<SuggestionResult> suggest(RunVector run, IndexEntry[] entries, boolean fixG,
      boolean[] fixM, SharedRandom random) {
    if (fixM == null || fixM.length != RunVector.MACHINES) {
      throw new IllegalArgumentException("Six flags for the multipliers are needed");
    }
    int samples = SimConstants.PREDICTION_RANDOM_SAMPLES;
    double[] bestValue = new double[Objective.values().length];
    double[] bestG = new double[bestValue.length];
    double[][] bestM = new double[bestValue.length][];
    double[][] bestPrediction = new double[bestValue.length][];
    for (int c = 0; c < samples; c++) {
      double g = fixG ? run.getG() : draw(random, G_MIN, G_MAX);
      double[] m = new double[RunVector.MACHINES];
      for (int i = 0; i < m.length; i++) {
        m[i] = fixM[i] ? run.getM(i) : draw(random, M_MIN, M_MAX);
      }
      double[] prediction = predict(entries, RunVector.distanceVector(g, m));
      for (Objective objective : Objective.values()) {
        int k = objective.ordinal();
        double value = valueOf(objective, prediction);
        // strict comparison: a tie keeps the earlier candidate
        if (c == 0 || better(objective, value, bestValue[k])) {
          bestValue[k] = value;
          bestG[k] = g;
          bestM[k] = m;
          bestPrediction[k] = prediction;
        }
      }
    }
    List<SuggestionResult> result = new ArrayList<>();
    for (Objective objective : Objective.values()) {
      int k = objective.ordinal();
      result.add(new SuggestionResult(objective, run, bestG[k], bestM[k], bestPrediction[k][0],
          bestPrediction[k][1], bestPrediction[k][2]));
    }
    return result;
  }

  /** A value drawn uniformly from [min, max] and rounded to one decimal. */
  static double draw(SharedRandom random, double min, double max) {
    double value = min + (max - min) * random.nextDouble();
    return Math.round(value * 10.0) / 10.0;
  }

  /**
   * The predictions for a candidate vector: packages per hour, energy per hour and energy per
   * package, as means over the K nearest runs (step 2 and 3); all 0 without stored runs.
   */
  static double[] predict(IndexEntry[] entries, double[] vector) {
    int k = Math.min(SimConstants.K, entries.length);
    if (k == 0) {
      return new double[] {0.0, 0.0, 0.0};
    }
    double[] distance = new double[k];
    long[] id = new long[k];
    int[] position = new int[k];
    int filled = 0;
    for (int e = 0; e < entries.length; e++) {
      double d = entries[e].squaredDistance(vector);
      long runId = entries[e].getRunId();
      if (filled == k) {
        int last = k - 1;
        if (d > distance[last] || (d == distance[last] && runId > id[last])) {
          continue;
        }
      }
      int at = filled < k ? filled : k - 1;
      while (at > 0 && (distance[at - 1] > d || (distance[at - 1] == d && id[at - 1] > runId))) {
        if (at < k) {
          distance[at] = distance[at - 1];
          id[at] = id[at - 1];
          position[at] = position[at - 1];
        }
        at--;
      }
      distance[at] = d;
      id[at] = runId;
      position[at] = e;
      if (filled < k) {
        filled++;
      }
    }
    double packages = 0.0;
    double energy = 0.0;
    for (int i = 0; i < filled; i++) {
      IndexEntry entry = entries[position[i]];
      double hours = entry.getTotalHours();
      if (hours > 0.0) {
        packages += entry.getGeneratedPackages() / hours;
        energy += entry.getTotalEnergy() / hours;
      }
    }
    packages /= filled;
    energy /= filled;
    double perPackage = packages == 0.0 ? 0.0 : energy / packages;
    return new double[] {packages, energy, perPackage};
  }

  private static double valueOf(Objective objective, double[] prediction) {
    switch (objective) {
      case MAX_PACKAGES_PER_HOUR:
        return prediction[0];
      case MIN_ENERGY_PER_HOUR:
        return prediction[1];
      default:
        return prediction[2];
    }
  }

  private static boolean better(Objective objective, double value, double best) {
    return objective == Objective.MAX_PACKAGES_PER_HOUR ? value > best : value < best;
  }
}
