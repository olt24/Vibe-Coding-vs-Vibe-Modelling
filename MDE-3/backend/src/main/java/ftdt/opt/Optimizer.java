package ftdt.opt;

import ftdt.sim.SharedRandom;
import ftdt.sim.SimConstants;
import java.util.ArrayList;
import java.util.List;

/**
 * Suggests parameters for a run (SRS OPT-3): random candidates are rated by the stored runs
 * nearest to them and the best candidate per goal is returned.
 */
@jsweet.lang.Erased
public final class Optimizer {

  static final double G_MIN = 1.0;
  static final double G_MAX = 5.0;
  static final double M_MIN = 0.5;
  static final double M_MAX = 2.0;

  private final SharedRandom random;

  public Optimizer(SharedRandom random) {
    this.random = random;
  }

  /**
   * One suggestion per goal, in the order of {@link OptimizationGoal}.
   *
   * @param run the run the suggestion is for; its T and s are copied
   * @param fixG keep g of the run
   * @param fixM keep the multiplier of each machine, six flags in process order
   */
  public List<Pick> suggest(RunVector run, RunIndex index, boolean fixG, boolean[] fixM) {
    if (fixM.length != RunVector.MACHINES) {
      throw new IllegalArgumentException("Six machine flags are needed");
    }
    int samples = SimConstants.PREDICTION_RANDOM_SAMPLES;
    List<RunIndex.Entry> entries = index.snapshot();

    double[][] candidates = new double[samples][];
    double[] packagesPerHour = new double[samples];
    double[] energyPerHour = new double[samples];
    double[] energyPerPackage = new double[samples];
    for (int i = 0; i < samples; i++) {
      candidates[i] = candidate(run, fixG, fixM);
      double[] mean = predict(candidates[i], entries);
      packagesPerHour[i] = mean[0];
      energyPerHour[i] = mean[1];
      energyPerPackage[i] = mean[0] == 0.0 ? 0.0 : mean[1] / mean[0];
    }

    int mostPackages = 0;
    int leastEnergyPerHour = 0;
    int leastEnergyPerPackage = 0;
    for (int i = 1; i < samples; i++) {
      if (packagesPerHour[i] > packagesPerHour[mostPackages]) {
        mostPackages = i;
      }
      if (energyPerHour[i] < energyPerHour[leastEnergyPerHour]) {
        leastEnergyPerHour = i;
      }
      if (energyPerPackage[i] < energyPerPackage[leastEnergyPerPackage]) {
        leastEnergyPerPackage = i;
      }
    }
    List<Pick> picks = new ArrayList<>(3);
    picks.add(pick(OptimizationGoal.MAX_PACKAGES_PER_HOUR, run, candidates, packagesPerHour,
        energyPerHour, energyPerPackage, mostPackages));
    picks.add(pick(OptimizationGoal.MIN_ENERGY_PER_HOUR, run, candidates, packagesPerHour,
        energyPerHour, energyPerPackage, leastEnergyPerHour));
    picks.add(pick(OptimizationGoal.MIN_ENERGY_PER_PACKAGE, run, candidates, packagesPerHour,
        energyPerHour, energyPerPackage, leastEnergyPerPackage));
    return picks;
  }

  private static Pick pick(OptimizationGoal goal, RunVector run, double[][] candidates,
      double[] packagesPerHour, double[] energyPerHour, double[] energyPerPackage, int i) {
    double[] c = candidates[i];
    double[] m = new double[RunVector.MACHINES];
    System.arraycopy(c, 1, m, 0, RunVector.MACHINES);
    RunVector vector = new RunVector(run.simulationDays, run.simulationHours,
        run.simulationMinutes, run.speedMultiplier, c[0], m);
    return new Pick(goal, vector, packagesPerHour[i], energyPerHour[i], energyPerPackage[i]);
  }

  /**
   * One candidate as g and the six multipliers in vector order. Values that are not fixed are
   * drawn in that order; fixed values draw nothing.
   */
  private double[] candidate(RunVector run, boolean fixG, boolean[] fixM) {
    double[] c = new double[RunVector.SIZE];
    c[0] = fixG ? run.g : drawn(G_MIN, G_MAX);
    for (int slot = 0; slot < RunVector.MACHINES; slot++) {
      boolean fixed = fixM[RunVector.PROCESS_INDEX[slot]];
      c[1 + slot] = fixed ? run.m(slot) : drawn(M_MIN, M_MAX);
    }
    return c;
  }

  /** Uniform in [low, high], rounded to one decimal. */
  private double drawn(double low, double high) {
    double value = low + random.nextDouble() * (high - low);
    return Math.round(value * 10.0) / 10.0;
  }

  /**
   * The mean packages per hour and energy per hour of the K stored runs nearest to the candidate
   * (Euclidean distance, ties to the lower ID); both 0 without stored runs.
   */
  static double[] predict(double[] candidate, List<RunIndex.Entry> entries) {
    int k = Math.min(SimConstants.K, entries.size());
    if (k == 0) {
      return new double[] {0.0, 0.0};
    }
    double[] bestDistance = new double[k];
    RunIndex.Entry[] best = new RunIndex.Entry[k];
    int count = 0;
    for (RunIndex.Entry entry : entries) {
      double d = 0.0;
      for (int j = 0; j < RunVector.SIZE; j++) {
        double diff = entry.vector[j] - candidate[j];
        d += diff * diff;
      }
      if (count == k) {
        double worst = bestDistance[k - 1];
        if (d > worst || (d == worst && entry.runId > best[k - 1].runId)) {
          continue;
        }
      }
      int at = count < k ? count : k - 1;
      while (at > 0 && (bestDistance[at - 1] > d
          || (bestDistance[at - 1] == d && best[at - 1].runId > entry.runId))) {
        bestDistance[at] = bestDistance[at - 1];
        best[at] = best[at - 1];
        at--;
      }
      bestDistance[at] = d;
      best[at] = entry;
      if (count < k) {
        count++;
      }
    }
    double packages = 0.0;
    double energy = 0.0;
    for (int i = 0; i < count; i++) {
      RunIndex.Entry e = best[i];
      if (e.tHours > 0.0) {
        packages += e.generatedPackages / e.tHours;
        energy += e.totalEnergy / e.tHours;
      }
    }
    return new double[] {packages / count, energy / count};
  }
}
