/* (c) https://github.com/MontiCore/monticore */

package dtps.machines;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The machine IDs and keys of SRS Table 1.2. */
class LineMachineTest {

  @Test
  void holdsTheIdsAndKeysOfTable12InLineOrder() {
    List<String> rows = new ArrayList<>();
    for (LineMachine machine : LineMachine.values()) {
      rows.add(machine.machineId() + " " + machine.scheduleKey() + " " + machine.slotKey());
    }
    assertEquals(List.of(
        "SortingLine01 sortingLine sortingLine",
        "VacuumGripper01 vacuumGripper1 vacuumGripper-1",
        "ConveyorBelt01 conveyorBelt conveyorBelt",
        "VacuumGripper02 vacuumGripper2 vacuumGripper-2",
        "MultiProcessing01 multiProcessing multiProcessing",
        "HighBay01 highBay highBay"), rows);
  }

  @Test
  void findsAMachineByEachIdAndKeyAndNothingByAnother() {
    for (LineMachine machine : LineMachine.values()) {
      assertSame(machine, LineMachine.byMachineId(machine.machineId()).orElseThrow());
      assertSame(machine, LineMachine.byScheduleKey(machine.scheduleKey()).orElseThrow());
      assertSame(machine, LineMachine.bySlotKey(machine.slotKey()).orElseThrow());
    }
    assertTrue(LineMachine.byMachineId("PunchingMachine01").isEmpty());
    // the two kinds of key do not stand in for each other
    assertTrue(LineMachine.byScheduleKey("vacuumGripper-1").isEmpty());
    assertTrue(LineMachine.bySlotKey("vacuumGripper1").isEmpty());
  }
}
