package ftdt.ingest;

import ftdt.sim.SimConstants;
import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

/**
 * Machine catalog of the production line (SRS Table 1.2) with the signals that
 * Table 3.1 uses per machine type. Pure Java, no framework types.
 */
@jsweet.lang.Erased
public final class MachineCatalog {

  /** Machine types of SRS Table 1.2. */
  public enum MachineType {
    SORTING_LINE, VACUUM_GRIPPER, CONVEYOR_BELT, MULTI_PROCESSING, HIGH_BAY
  }

  private static final Map<String, MachineType> TYPE_BY_MACHINE = Map.of(
      "SortingLine01", MachineType.SORTING_LINE,
      "VacuumGripper02", MachineType.VACUUM_GRIPPER,
      "ConveyorBelt01", MachineType.CONVEYOR_BELT,
      "VacuumGripper01", MachineType.VACUUM_GRIPPER,
      "MultiProcessing01", MachineType.MULTI_PROCESSING,
      "HighBay01", MachineType.HIGH_BAY);

  private static final Map<MachineType, Set<String>> SIGNALS = new EnumMap<>(MachineType.class);

  static {
    // isExecuting sets state (and conveyorRunning of the belt) for every machine type.
    SIGNALS.put(MachineType.SORTING_LINE, signals("isExecuting",
        "sortingLineActMotorConveyor", "command",
        "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector"));
    SIGNALS.put(MachineType.VACUUM_GRIPPER, signals("isExecuting",
        "vacuumSensRotEncoderCounter", "vacuumSensVerticalEncoderCounter",
        "vacuumSensArmEncoderCounter"));
    SIGNALS.put(MachineType.CONVEYOR_BELT, signals("isExecuting", "conveyorActForward"));
    SIGNALS.put(MachineType.MULTI_PROCESSING, signals("isExecuting",
        "multiProcessingSensVacuumGripperAtOven", "multiProcessingSensVacuumGripperAtTurntable",
        "multiProcessingActGripperToOven", "multiProcessingActGripperToTurntable",
        "multiProcessingSensTurntablePosVacuum", "multiProcessingSensTurntablePosBelt",
        "multiProcessingSensTurntablePosSaw", "multiProcessingSensOven",
        "multiProcessingOvenLight", "multiProcessingCompressor"));
    SIGNALS.put(MachineType.HIGH_BAY, signals("isExecuting",
        "highbayActCantileverForward", "highbayActCantileverBackward",
        "highbayActUp", "highbayActDown",
        "highbayActConveyorForward", "highbayActConveyorBackward",
        "highbaySensHorizontalEncoderCounter", "highbaySensVerticalEncoderCounter"));
  }

  private MachineCatalog() {
  }

  private static Set<String> signals(String... names) {
    return Collections.unmodifiableSet(new LinkedHashSet<>(Arrays.asList(names)));
  }

  /** The six machine names in process order (SRS Table 1.2). */
  public static List<String> machines() {
    return SimConstants.MACHINES;
  }

  /** The type of a machine, empty if the name is not one of the six machines. */
  public static Optional<MachineType> typeOf(String machineName) {
    return Optional.ofNullable(TYPE_BY_MACHINE.get(machineName));
  }

  /** The signal names of SRS Table 3.1 for a machine type. */
  public static Set<String> signalsOf(MachineType type) {
    return SIGNALS.get(type);
  }

  /** Whether the signal is in Table 3.1 for the machine's type; false for unknown machines. */
  public static boolean isAllowedSignal(String machineName, String signal) {
    Optional<MachineType> type = typeOf(machineName);
    return type.isPresent() && SIGNALS.get(type.get()).contains(signal);
  }
}
