/* (c) https://github.com/MontiCore/monticore */

package ftdt.opt;

/**
 * One stored run in the {@link RunIndex}: its id, its parameter vector in the order of the
 * distance computation, T in hours and, once it is finished, its generated packages and total
 * energy. Created with 0 for both results; {@link RunIndex#update} changes them.
 */
@jsweet.lang.Erased
public final class IndexEntry {

  private final long runId;
  private final double[] vector;
  private final double totalHours;
  private volatile int generatedPackages;
  private volatile double totalEnergy;

  public IndexEntry(long runId, double[] vector, double totalHours, int generatedPackages,
      double totalEnergy) {
    if (vector == null || vector.length != 7) {
      throw new IllegalArgumentException("The vector has seven values");
    }
    this.runId = runId;
    this.vector = vector.clone();
    this.totalHours = totalHours;
    this.generatedPackages = generatedPackages;
    this.totalEnergy = totalEnergy;
  }

  public long getRunId() {
    return runId;
  }

  /** The value at the position of the distance vector. */
  public double getVector(int position) {
    return vector[position];
  }

  public double getTotalHours() {
    return totalHours;
  }

  public int getGeneratedPackages() {
    return generatedPackages;
  }

  public double getTotalEnergy() {
    return totalEnergy;
  }

  void setResults(int generatedPackages, double totalEnergy) {
    this.generatedPackages = generatedPackages;
    this.totalEnergy = totalEnergy;
  }

  /** The squared Euclidean distance to the vector. */
  double squaredDistance(double[] other) {
    double sum = 0.0;
    for (int i = 0; i < vector.length; i++) {
      double d = vector[i] - other[i];
      sum += d * d;
    }
    return sum;
  }
}
