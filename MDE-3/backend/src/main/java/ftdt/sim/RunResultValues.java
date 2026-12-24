package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The results that SRS Table 5.1 stores for a finished run (completed packages, packages per
 * colour, average lead time and energy per package are not stored), as plain values.
 */
@jsweet.lang.Erased
public final class RunResultValues {

  /** The stored results of one machine. */
  public static final class MachineValues {
    private final double energy;
    private final int overheatingCounter;
    private final int processedSteps;

    public MachineValues(double energy, int overheatingCounter, int processedSteps) {
      this.energy = energy;
      this.overheatingCounter = overheatingCounter;
      this.processedSteps = processedSteps;
    }

    /** Energy in Wh. */
    public double energy() {
      return energy;
    }

    public int overheatingCounter() {
      return overheatingCounter;
    }

    public int processedSteps() {
      return processedSteps;
    }
  }

  private final int expectedPackages;
  private final int generatedPackages;
  private final int estimatedThroughput;
  private final double realThroughput;
  private final int estimatedTimePerPackage;
  private final double realTimePerPackage;
  private final List<Integer> packagesPerHour;
  private final double totalEnergy;
  private final List<Double> energySeries;
  private final List<MachineValues> machines;

  /**
   * @param machines the six machine results in process order
   * @throws IllegalArgumentException if there are not exactly six machine results
   */
  public RunResultValues(int expectedPackages, int generatedPackages, int estimatedThroughput,
      double realThroughput, int estimatedTimePerPackage, double realTimePerPackage,
      List<Integer> packagesPerHour, double totalEnergy, List<Double> energySeries,
      List<MachineValues> machines) {
    if (machines == null || machines.size() != SimConstants.MACHINES.size()) {
      throw new IllegalArgumentException("Exactly " + SimConstants.MACHINES.size()
          + " machine results are needed, one per machine in process order");
    }
    this.expectedPackages = expectedPackages;
    this.generatedPackages = generatedPackages;
    this.estimatedThroughput = estimatedThroughput;
    this.realThroughput = realThroughput;
    this.estimatedTimePerPackage = estimatedTimePerPackage;
    this.realTimePerPackage = realTimePerPackage;
    this.packagesPerHour = Collections.unmodifiableList(new ArrayList<>(packagesPerHour));
    this.totalEnergy = totalEnergy;
    this.energySeries = Collections.unmodifiableList(new ArrayList<>(energySeries));
    this.machines = Collections.unmodifiableList(new ArrayList<>(machines));
  }

  public int expectedPackages() {
    return expectedPackages;
  }

  public int generatedPackages() {
    return generatedPackages;
  }

  public int estimatedThroughput() {
    return estimatedThroughput;
  }

  public double realThroughput() {
    return realThroughput;
  }

  public int estimatedTimePerPackage() {
    return estimatedTimePerPackage;
  }

  public double realTimePerPackage() {
    return realTimePerPackage;
  }

  public List<Integer> packagesPerHour() {
    return packagesPerHour;
  }

  public double totalEnergy() {
    return totalEnergy;
  }

  public List<Double> energySeries() {
    return energySeries;
  }

  /** The six machine results in process order. */
  public List<MachineValues> machines() {
    return machines;
  }
}
