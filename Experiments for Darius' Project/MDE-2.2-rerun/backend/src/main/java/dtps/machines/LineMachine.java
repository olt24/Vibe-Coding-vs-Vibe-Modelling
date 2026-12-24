/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import java.util.Optional;

/** The six machines of the line in line order (SRS Table 1.2). */
@jsweet.lang.Erased
public enum LineMachine {
  SORTING_LINE("SortingLine01", "sortingLine", "sortingLine"),
  VACUUM_GRIPPER_1("VacuumGripper01", "vacuumGripper1", "vacuumGripper-1"),
  CONVEYOR_BELT("ConveyorBelt01", "conveyorBelt", "conveyorBelt"),
  VACUUM_GRIPPER_2("VacuumGripper02", "vacuumGripper2", "vacuumGripper-2"),
  MULTI_PROCESSING("MultiProcessing01", "multiProcessing", "multiProcessing"),
  HIGH_BAY("HighBay01", "highBay", "highBay");

  private final String machineId;
  private final String scheduleKey;
  private final String slotKey;

  LineMachine(String machineId, String scheduleKey, String slotKey) {
    this.machineId = machineId;
    this.scheduleKey = scheduleKey;
    this.slotKey = slotKey;
  }

  /** Topic segment 4. */
  public String machineId() {
    return machineId;
  }

  public String scheduleKey() {
    return scheduleKey;
  }

  public String slotKey() {
    return slotKey;
  }

  public static Optional<LineMachine> byMachineId(String machineId) {
    for (LineMachine machine : values()) {
      if (machine.machineId.equals(machineId)) {
        return Optional.of(machine);
      }
    }
    return Optional.empty();
  }

  public static Optional<LineMachine> bySlotKey(String slotKey) {
    for (LineMachine machine : values()) {
      if (machine.slotKey.equals(slotKey)) {
        return Optional.of(machine);
      }
    }
    return Optional.empty();
  }

  public static Optional<LineMachine> byScheduleKey(String scheduleKey) {
    for (LineMachine machine : values()) {
      if (machine.scheduleKey.equals(scheduleKey)) {
        return Optional.of(machine);
      }
    }
    return Optional.empty();
  }
}
