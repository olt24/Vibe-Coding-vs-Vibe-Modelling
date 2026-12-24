/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.util.Arrays;
import java.util.EnumSet;
import java.util.List;

/**
 * What a run is to do, with the values as a SimConfig holds them (SRS Table 5.1): chances
 * from 0 to 1, the recovery time in plant ms, and the seed that is used. A full run has all
 * six slots, whatever is given; slots are held in line order, each once.
 *
 * <p>It refuses only what no run can do. Messages for a user's input are the form's job.
 */
@jsweet.lang.Erased
public record RunConfig(boolean fullRun, List<SlotKey> slots, int speed, double errorChance,
                        double nonRecoverableErrorChance, int maxRetriesPerPackage,
                        long errorRecoveryTimeMs, long randomSeed, int redPackagesCount,
                        int bluePackagesCount, PackageOrder packageOrder, boolean verboseLog) {

  public RunConfig {
    if (fullRun) {
      slots = List.copyOf(Arrays.asList(SlotKey.values()));
    } else {
      require(slots != null && !slots.isEmpty(), "a partial run needs a slot");
      slots = List.copyOf(EnumSet.copyOf(slots));
    }
    require(speed >= 1, "the speed must be at least 1");
    require(errorChance >= 0 && errorChance <= 1, "the error chance must be from 0 to 1");
    require(nonRecoverableErrorChance >= 0 && nonRecoverableErrorChance <= 1,
        "the non-recoverable chance must be from 0 to 1");
    require(maxRetriesPerPackage >= 0, "the retries must not be negative");
    require(errorRecoveryTimeMs >= 0, "the recovery time must not be negative");
    require(redPackagesCount >= 0 && bluePackagesCount >= 0
        && redPackagesCount + bluePackagesCount >= 1, "a run needs a workpiece");
    require(packageOrder != null, "the order of the workpieces is missing");
  }

  private static void require(boolean condition, String message) {
    if (!condition) {
      throw new IllegalArgumentException(message);
    }
  }
}
