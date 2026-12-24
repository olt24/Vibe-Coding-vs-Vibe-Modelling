/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

import java.util.ArrayList;
import java.util.List;

/**
 * The configuration of a run. Chances are 0 to 1, times are plant milliseconds. A full run has all
 * six slots; the slots of a partial run are held in line order.
 */
@jsweet.lang.Erased
public record RunSettings(int speedModifier, double errorChance, double nonRecoverableErrorChance,
                          int maxRetriesPerPackage, long errorRecoveryTimeMs, long randomSeed,
                          int redPackagesCount, int bluePackagesCount, PackageOrder packageOrder,
                          boolean verboseLog, boolean fullSimulation, List<LineMachine> slots) {

  public RunSettings {
    if (speedModifier < 1) {
      throw new IllegalArgumentException("speed modifier below 1: " + speedModifier);
    }
    if (redPackagesCount < 0 || bluePackagesCount < 0 || redPackagesCount + bluePackagesCount < 1) {
      throw new IllegalArgumentException("a run needs at least one workpiece");
    }
    if (maxRetriesPerPackage < 0 || errorRecoveryTimeMs < 0) {
      throw new IllegalArgumentException("retries and recovery time must not be negative");
    }
    List<LineMachine> ordered = new ArrayList<>();
    for (LineMachine machine : LineMachine.values()) {
      if (fullSimulation || slots.contains(machine)) {
        ordered.add(machine);
      }
    }
    if (ordered.isEmpty()) {
      throw new IllegalArgumentException("a partial run needs at least one slot");
    }
    slots = List.copyOf(ordered);
  }
}
