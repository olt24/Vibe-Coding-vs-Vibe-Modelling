/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

/**
 * The machines of SRS Table 1.2 in process order, their types and the signal names of SRS
 * Table 3.1 per type. Plain Java without generated or framework types.
 */
@jsweet.lang.Erased
public final class MachineCatalog {

  /** Machine name to machine type, in process order (Table 1.2). */
  private static final Map<String, MachineType> MACHINES = new LinkedHashMap<>();

  private static final Map<MachineType, List<String>> SIGNALS = new EnumMap<>(MachineType.class);

  static {
    MACHINES.put("SortingLine01", MachineType.SORTING_LINE);
    MACHINES.put("VacuumGripper02", MachineType.VACUUM_GRIPPER);
    MACHINES.put("ConveyorBelt01", MachineType.CONVEYOR_BELT);
    MACHINES.put("VacuumGripper01", MachineType.VACUUM_GRIPPER);
    MACHINES.put("MultiProcessing01", MachineType.MULTI_PROCESSING);
    MACHINES.put("HighBay01", MachineType.HIGH_BAY);

    // isExecuting sets state for every machine type (Table 3.1); the rest is per type.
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

  private static List<String> signals(String... names) {
    return Collections.unmodifiableList(Arrays.asList(names));
  }

  /** Machine names in process order. */
  public static List<String> machineNames() {
    return Collections.unmodifiableList(new ArrayList<>(MACHINES.keySet()));
  }

  /** The type of a machine, empty if the machine is not in Table 1.2. */
  public static Optional<MachineType> typeOf(String machineName) {
    return Optional.ofNullable(machineName == null ? null : MACHINES.get(machineName));
  }

  public static boolean isKnownMachine(String machineName) {
    return typeOf(machineName).isPresent();
  }

  /** Machine names of the given type, in process order. */
  public static List<String> machineNamesOf(MachineType type) {
    List<String> names = new ArrayList<>();
    for (Map.Entry<String, MachineType> entry : MACHINES.entrySet()) {
      if (entry.getValue() == type) {
        names.add(entry.getKey());
      }
    }
    return names;
  }

  /** Signal names that Table 3.1 lists for the given machine type. */
  public static List<String> signalsOf(MachineType type) {
    return SIGNALS.get(type);
  }
}
