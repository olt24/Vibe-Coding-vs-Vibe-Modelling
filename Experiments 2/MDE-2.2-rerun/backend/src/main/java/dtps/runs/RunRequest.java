/* (c) https://github.com/MontiCore/monticore */

package dtps.runs;

import dtps.machines.LineMachine;
import dtps.simulation.PackageOrder;
import dtps.simulation.RunSettings;

import java.util.ArrayList;
import java.util.List;
import java.util.function.IntSupplier;

/** The parameters of a new run as Table 3.3 names them. */
@jsweet.lang.Erased
public record RunRequest(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
                         int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
                         int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount,
                         String packageOrder, int randomSeed, boolean verboseLog) {

  /**
   * The engine settings of this request.
   *
   * @param newSeed draws the seed that replaces a configured 0
   * @throws IllegalArgumentException naming the value that does not allow a run
   */
  public RunSettings settings(IntSupplier newSeed) {
    require(simulationName != null && !simulationName.isBlank(), "the name is blank");
    require(simulationSpeed >= 1, "the speed modifier is below 1");
    require(isPercent(errorChancePercent), "the error chance is not 0 to 100 %");
    require(isPercent(nonRecoverableErrorChancePercent), "the non-recoverable share is not 0 to 100 %");
    require(maxRetriesPerPackage >= 0, "the retries are negative");
    require(errorRecoveryTimeSec >= 0, "the recovery time is negative");
    require(redPackagesCount >= 0 && bluePackagesCount >= 0, "a workpiece count is negative");
    require((long) redPackagesCount + bluePackagesCount >= 1, "there is no workpiece");
    require((long) redPackagesCount + bluePackagesCount <= Integer.MAX_VALUE, "there are too many workpieces");
    require(randomSeed >= 0, "the seed is negative");
    PackageOrder order = order();
    List<LineMachine> slots = allMachines ? List.of() : slots();
    require(allMachines || !slots.isEmpty(), "a partial run names no machine");
    return new RunSettings(simulationSpeed, errorChancePercent / 100.0, nonRecoverableErrorChancePercent / 100.0,
        maxRetriesPerPackage, errorRecoveryTimeSec * 1000L, randomSeed == 0 ? newSeed.getAsInt() : randomSeed,
        redPackagesCount, bluePackagesCount, order, verboseLog, allMachines, slots);
  }

  private PackageOrder order() {
    for (PackageOrder order : PackageOrder.values()) {
      if (order.name().equals(packageOrder)) {
        return order;
      }
    }
    throw new IllegalArgumentException("unknown package order " + packageOrder);
  }

  private List<LineMachine> slots() {
    List<LineMachine> slots = new ArrayList<>();
    if (machineKeys == null || machineKeys.isBlank()) {
      return slots;
    }
    for (String key : machineKeys.split(",", -1)) {
      slots.add(LineMachine.bySlotKey(key.trim())
          .orElseThrow(() -> new IllegalArgumentException("unknown machine key '" + key + "'")));
    }
    return slots;
  }

  private static boolean isPercent(int value) {
    return value >= 0 && value <= 100;
  }

  private static void require(boolean condition, String problem) {
    if (!condition) {
      throw new IllegalArgumentException(problem);
    }
  }
}
