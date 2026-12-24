package dtps.simulation;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

/**
 * What a run is executed with.
 *
 * @param speed                 plant time divided by this is real time, at least 1
 * @param fullRun               all six slots one after another; otherwise the slots work in parallel
 * @param slots                 the slots of the run, kept in line order
 * @param errorChance           probability of an error per transition, 0 to 1
 * @param nonRecoverableChance  probability that an error is non-recoverable, 0 to 1
 * @param maxRetriesPerPackage  recoverable errors a workpiece may have without failing the slot
 * @param errorRecoveryTimeMs   plant time of a recovery
 * @param redPackagesCount      red workpieces
 * @param bluePackagesCount     blue workpieces
 * @param packageOrder          order of the workpieces
 * @param seed                  all random draws of the run derive from it
 * @param verboseLog            also log each workpiece started and each state entered
 */
public record RunParameters(int speed, boolean fullRun, List<SlotType> slots, double errorChance,
                            double nonRecoverableChance, int maxRetriesPerPackage, long errorRecoveryTimeMs,
                            int redPackagesCount, int bluePackagesCount, BatchOrder packageOrder, long seed,
                            boolean verboseLog) {

  public RunParameters {
    List<SlotType> selected = new ArrayList<>();
    for (SlotType type : SlotType.values()) {
      if (slots.contains(type)) {
        selected.add(type);
      }
    }
    slots = Collections.unmodifiableList(selected);
    if (speed < 1) {
      throw new IllegalArgumentException("The speed modifier must be at least 1");
    }
    if (slots.isEmpty()) {
      throw new IllegalArgumentException("A run needs at least one slot");
    }
    if (fullRun && !slots.equals(allSlots())) {
      throw new IllegalArgumentException("A full run has all slots");
    }
  }

  public static List<SlotType> allSlots() {
    return Arrays.asList(SlotType.values());
  }
}
