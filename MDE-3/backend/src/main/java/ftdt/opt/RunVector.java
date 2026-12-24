package ftdt.opt;

import java.util.ArrayList;
import java.util.List;

/**
 * The parameters of a run as the optimization sees them (SRS OPT-3): T as days, hours and
 * minutes, the speed s, the package generation interval g and the six machine multipliers. The
 * multipliers are kept in the vector order of the SRS (SortingLine01, ConveyorBelt01,
 * VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01); the process order of Table 1.2
 * (SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01,
 * HighBay01) is used at the borders: the factory method, {@link #multipliersInProcessOrder()}
 * and the fixed flags of {@link Optimizer}.
 */
@jsweet.lang.Erased
public final class RunVector {

  /** Number of machines. */
  public static final int MACHINES = 6;

  /** Length of the distance vector: g and the six multipliers. */
  public static final int SIZE = 7;

  /** For each slot of the vector order, the index of that machine in the process order. */
  static final int[] PROCESS_INDEX = {0, 2, 3, 1, 4, 5};

  public final int simulationDays;
  public final int simulationHours;
  public final int simulationMinutes;
  public final int speedMultiplier;
  public final double g;
  private final double[] m;

  /** @param multipliersInVectorOrder six multipliers in the vector order of the SRS */
  public RunVector(int simulationDays, int simulationHours, int simulationMinutes,
      int speedMultiplier, double g, double[] multipliersInVectorOrder) {
    if (multipliersInVectorOrder.length != MACHINES) {
      throw new IllegalArgumentException("A run has " + MACHINES + " machine multipliers");
    }
    this.simulationDays = simulationDays;
    this.simulationHours = simulationHours;
    this.simulationMinutes = simulationMinutes;
    this.speedMultiplier = speedMultiplier;
    this.g = g;
    this.m = multipliersInVectorOrder.clone();
  }

  /** A vector from the six multipliers in process order, as the run parameters store them. */
  public static RunVector fromProcessOrder(int days, int hours, int minutes, int speed, double g,
      List<Double> multipliersInProcessOrder) {
    double[] vectorOrder = new double[MACHINES];
    for (int slot = 0; slot < MACHINES; slot++) {
      vectorOrder[slot] = multipliersInProcessOrder.get(PROCESS_INDEX[slot]);
    }
    return new RunVector(days, hours, minutes, speed, g, vectorOrder);
  }

  /** The multiplier in a slot of the vector order. */
  public double m(int slot) {
    return m[slot];
  }

  /** The six multipliers in process order, in a new list. */
  public List<Double> multipliersInProcessOrder() {
    Double[] ordered = new Double[MACHINES];
    for (int slot = 0; slot < MACHINES; slot++) {
      ordered[PROCESS_INDEX[slot]] = m[slot];
    }
    List<Double> list = new ArrayList<>(MACHINES);
    for (Double value : ordered) {
      list.add(value);
    }
    return list;
  }

  /** The vector used for distances: g, then the six multipliers in vector order. */
  public double[] distanceVector() {
    double[] v = new double[SIZE];
    v[0] = g;
    System.arraycopy(m, 0, v, 1, MACHINES);
    return v;
  }

  /** T in hours as configured. */
  public double tHours() {
    return simulationDays * 24.0 + simulationHours + simulationMinutes / 60.0;
  }
}
