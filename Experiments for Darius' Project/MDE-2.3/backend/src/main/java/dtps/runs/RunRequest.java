package dtps.runs;

import dtps.DtpsConstants;
import dtps.simulation.BatchOrder;
import dtps.simulation.RunParameters;
import dtps.simulation.SlotType;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * The parameters of a new run as the user states them (SRS Table 3.3): chances in percent and the recovery
 * time in seconds.
 *
 * @param machineKeys  comma-separated slot keys of a partial run; ignored for a full run
 * @param packageOrder the name of a {@link BatchOrder}
 * @param randomSeed   0 for a new random seed
 */
public record RunRequest(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
                         int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
                         int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount, String packageOrder,
                         int randomSeed, boolean verboseLog) {

  private static final long MILLIS_PER_SECOND = 1_000;

  /**
   * Why no run can be created from these parameters, if so. Any speed from 1 is accepted, also one outside
   * the presets of the form (interpretation I-23).
   */
  public Optional<String> problem() {
    if (simulationName == null || simulationName.isBlank()) {
      return Optional.of("The name is blank");
    }
    if (simulationSpeed < 1) {
      return Optional.of("The speed modifier is below 1");
    }
    if (isNoPercentage(errorChancePercent)) {
      return Optional.of("The error chance is not within 0 to 100 %");
    }
    if (isNoPercentage(nonRecoverableErrorChancePercent)) {
      return Optional.of("The non-recoverable share is not within 0 to 100 %");
    }
    if (maxRetriesPerPackage < 0 || errorRecoveryTimeSec < 0) {
      return Optional.of("Retries and recovery time must not be negative");
    }
    if (redPackagesCount < 0 || bluePackagesCount < 0) {
      return Optional.of("Workpiece counts must not be negative");
    }
    if (redPackagesCount > DtpsConstants.MAX_WORKPIECES_PER_COLOUR
        || bluePackagesCount > DtpsConstants.MAX_WORKPIECES_PER_COLOUR) {
      return Optional.of("More than " + DtpsConstants.MAX_WORKPIECES_PER_COLOUR + " workpieces of a colour");
    }
    if (redPackagesCount == 0 && bluePackagesCount == 0) {
      return Optional.of("There is no workpiece");
    }
    if (order().isEmpty()) {
      return Optional.of("Unknown package order '" + packageOrder + "'");
    }
    if (randomSeed < 0) {
      return Optional.of("The seed is negative");
    }
    if (!allMachines) {
      for (String key : keys()) {
        if (SlotType.ofSlotKey(key).isEmpty()) {
          return Optional.of("Unknown machine '" + key + "'");
        }
      }
      if (keys().isEmpty()) {
        return Optional.of("A partial run has no machine");
      }
    }
    return Optional.empty();
  }

  /** The slots of the run in line order. */
  public List<SlotType> slots() {
    if (allMachines) {
      return RunParameters.allSlots();
    }
    List<String> keys = keys();
    List<SlotType> slots = new ArrayList<>();
    for (SlotType type : SlotType.values()) {
      if (keys.contains(type.slotKey())) {
        slots.add(type);
      }
    }
    return slots;
  }

  /** The machine keys as a run stores them (interpretation I-22). */
  public String storedMachineKeys() {
    if (allMachines) {
      return "";
    }
    List<String> keys = new ArrayList<>();
    for (SlotType type : slots()) {
      keys.add(type.slotKey());
    }
    return String.join(",", keys);
  }

  public double errorChance() {
    return errorChancePercent / 100.0;
  }

  public double nonRecoverableChance() {
    return nonRecoverableErrorChancePercent / 100.0;
  }

  public long errorRecoveryTimeMs() {
    return errorRecoveryTimeSec * MILLIS_PER_SECOND;
  }

  /** What the engine executes. Only for a request without {@link #problem()}. */
  public RunParameters parameters(int seed) {
    return new RunParameters(simulationSpeed, allMachines, slots(), errorChance(), nonRecoverableChance(),
        maxRetriesPerPackage, errorRecoveryTimeMs(), redPackagesCount, bluePackagesCount, order().orElseThrow(),
        seed, verboseLog);
  }

  private Optional<BatchOrder> order() {
    for (BatchOrder order : BatchOrder.values()) {
      if (order.name().equals(packageOrder)) {
        return Optional.of(order);
      }
    }
    return Optional.empty();
  }

  private List<String> keys() {
    List<String> keys = new ArrayList<>();
    if (machineKeys != null) {
      for (String part : machineKeys.split(",")) {
        if (!part.isBlank()) {
          keys.add(part.trim());
        }
      }
    }
    return keys;
  }

  private static boolean isNoPercentage(int value) {
    return value < 0 || value > 100;
  }
}
