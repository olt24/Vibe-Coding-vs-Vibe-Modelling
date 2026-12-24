/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import org.junit.jupiter.api.Test;

class MachineCatalogTest {

  @Test
  void machinesAreInProcessOrder() {
    assertEquals(Arrays.asList("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
        "VacuumGripper01", "MultiProcessing01", "HighBay01"), MachineCatalog.machineNames());
  }

  @Test
  void everyMachineHasItsType() {
    assertEquals(MachineType.SORTING_LINE, MachineCatalog.typeOf("SortingLine01").get());
    assertEquals(MachineType.VACUUM_GRIPPER, MachineCatalog.typeOf("VacuumGripper01").get());
    assertEquals(MachineType.VACUUM_GRIPPER, MachineCatalog.typeOf("VacuumGripper02").get());
    assertEquals(MachineType.CONVEYOR_BELT, MachineCatalog.typeOf("ConveyorBelt01").get());
    assertEquals(MachineType.MULTI_PROCESSING, MachineCatalog.typeOf("MultiProcessing01").get());
    assertEquals(MachineType.HIGH_BAY, MachineCatalog.typeOf("HighBay01").get());
  }

  @Test
  void unknownMachineIsReported() {
    assertFalse(MachineCatalog.typeOf("Punching01").isPresent());
    assertFalse(MachineCatalog.isKnownMachine("Punching01"));
    assertFalse(MachineCatalog.typeOf(null).isPresent());
  }

  @Test
  void machinesOfTypeKeepProcessOrder() {
    assertEquals(Arrays.asList("VacuumGripper02", "VacuumGripper01"),
        MachineCatalog.machineNamesOf(MachineType.VACUUM_GRIPPER));
  }

  @Test
  void isExecutingBelongsToEveryType() {
    for (MachineType type : MachineType.values()) {
      assertTrue(MachineCatalog.signalsOf(type).contains("isExecuting"), type.name());
    }
  }

  @Test
  void commandBelongsToSortingLineOnly() {
    for (MachineType type : MachineType.values()) {
      assertEquals(type == MachineType.SORTING_LINE,
          MachineCatalog.signalsOf(type).contains("command"), type.name());
    }
  }

  @Test
  void signalListsFollowTable31() {
    assertEquals(6, MachineCatalog.signalsOf(MachineType.SORTING_LINE).size());
    assertEquals(4, MachineCatalog.signalsOf(MachineType.VACUUM_GRIPPER).size());
    assertEquals(2, MachineCatalog.signalsOf(MachineType.CONVEYOR_BELT).size());
    assertEquals(11, MachineCatalog.signalsOf(MachineType.MULTI_PROCESSING).size());
    assertEquals(9, MachineCatalog.signalsOf(MachineType.HIGH_BAY).size());
    assertFalse(MachineCatalog.signalsOf(MachineType.VACUUM_GRIPPER)
        .contains("highbaySensHorizontalEncoderCounter"));
  }

  @Test
  void highBayUpAndDownUseTable31Names() {
    assertTrue(MachineCatalog.signalsOf(MachineType.HIGH_BAY).contains("highbayActUp"));
    assertTrue(MachineCatalog.signalsOf(MachineType.HIGH_BAY).contains("highbayActDown"));
    assertFalse(MachineCatalog.signalsOf(MachineType.HIGH_BAY).contains("highbayActCantileverUp"));
    assertFalse(MachineCatalog.signalsOf(MachineType.HIGH_BAY).contains("highbayActCantileverDown"));
  }
}
