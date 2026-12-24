/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import java.util.Optional;

/** Configured type names (SRS Table 3.2) that have a subclass in the domain model. */
@jsweet.lang.Erased
public enum MachineType {
  SORTING_LINE("SortingLine"),
  VACUUM_GRIPPER("VacuumGripper"),
  CONVEYOR_BELT("ConveyorBelt"),
  MULTI_PROCESSING("MultiProcessingwithOven"),
  HIGH_BAY("HighBay");

  private final String configuredName;

  MachineType(String configuredName) {
    this.configuredName = configuredName;
  }

  public static Optional<MachineType> byName(String configuredName) {
    for (MachineType type : values()) {
      if (type.configuredName.equals(configuredName)) {
        return Optional.of(type);
      }
    }
    return Optional.empty();
  }
}
