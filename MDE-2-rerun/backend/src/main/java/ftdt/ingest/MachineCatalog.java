package ftdt.ingest;

import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

/**
 * The six machines of the line (SRS Table 1.2) and the MQTT signals of each machine type
 * (SRS Table 3.1).
 */
public final class MachineCatalog {

  public enum MachineType {
    SortingLine,
    VacuumGripper,
    ConveyorBelt,
    MultiProcessing,
    HighBay
  }

  /** Machine name to type, in process order. */
  private static final Map<String, MachineType> MACHINES = new LinkedHashMap<>();

  private static final Map<MachineType, Set<String>> SIGNALS = new EnumMap<>(MachineType.class);

  static {
    MACHINES.put("SortingLine01", MachineType.SortingLine);
    MACHINES.put("VacuumGripper02", MachineType.VacuumGripper);
    MACHINES.put("ConveyorBelt01", MachineType.ConveyorBelt);
    MACHINES.put("VacuumGripper01", MachineType.VacuumGripper);
    MACHINES.put("MultiProcessing01", MachineType.MultiProcessing);
    MACHINES.put("HighBay01", MachineType.HighBay);

    signals(MachineType.SortingLine,
        "isExecuting",
        "sortingLineActMotorConveyor",
        "command",
        "sortingLineActRedEjector",
        "sortingLineActBlueEjector",
        "sortingLineActWhiteEjector");
    signals(MachineType.VacuumGripper,
        "isExecuting",
        "vacuumSensRotEncoderCounter",
        "vacuumSensVerticalEncoderCounter",
        "vacuumSensArmEncoderCounter");
    signals(MachineType.ConveyorBelt,
        "isExecuting",
        "conveyorActForward");
    signals(MachineType.MultiProcessing,
        "isExecuting",
        "multiProcessingSensVacuumGripperAtOven",
        "multiProcessingSensVacuumGripperAtTurntable",
        "multiProcessingActGripperToOven",
        "multiProcessingActGripperToTurntable",
        "multiProcessingSensTurntablePosVacuum",
        "multiProcessingSensTurntablePosBelt",
        "multiProcessingSensTurntablePosSaw",
        "multiProcessingSensOven",
        "multiProcessingOvenLight",
        "multiProcessingCompressor");
    signals(MachineType.HighBay,
        "isExecuting",
        "highbayActCantileverForward",
        "highbayActCantileverBackward",
        "highbayActUp",
        "highbayActDown",
        "highbayActConveyorForward",
        "highbayActConveyorBackward",
        "highbaySensHorizontalEncoderCounter",
        "highbaySensVerticalEncoderCounter");
  }

  private static final List<String> NAMES = List.copyOf(MACHINES.keySet());

  private MachineCatalog() {
  }

  private static void signals(MachineType type, String... names) {
    SIGNALS.put(type, Collections.unmodifiableSet(new LinkedHashSet<>(List.of(names))));
  }

  /** The machine names in process order. */
  public static List<String> machineNames() {
    return NAMES;
  }

  /** The type of a machine, empty if the name is not in Table 1.2. */
  public static Optional<MachineType> typeOf(String machineName) {
    return Optional.ofNullable(MACHINES.get(machineName));
  }

  /** The signal names that Table 3.1 lists for a machine type. */
  public static Set<String> signalsOf(MachineType type) {
    return SIGNALS.get(type);
  }
}
