package ftdt;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

/** Shared checks on the live twins held by the active manager. */
final class LiveTwinAssertions {

  private LiveTwinAssertions() {
  }

  /** All live twins, ordered by ID, which is the order of creation. */
  static List<MachineData> liveTwins() {
    List<MachineData> twins = new ArrayList<>();
    twins.addAll(FtdtManager.getSortingLineTwinList());
    twins.addAll(FtdtManager.getVacuumGripperTwinList());
    twins.addAll(FtdtManager.getConveyorBeltTwinList());
    twins.addAll(FtdtManager.getMultiProcessingTwinList());
    twins.addAll(FtdtManager.getHighBayTwinList());
    twins.sort(Comparator.comparingLong(MachineData::getGemId));
    return twins;
  }

  static List<String> liveTwinNames() {
    return liveTwins().stream().map(MachineData::getMachineName).collect(Collectors.toList());
  }

  static List<Long> liveTwinIds() {
    return liveTwins().stream().map(MachineData::getGemId).collect(Collectors.toList());
  }

  /** One twin per machine, each of the matching type, with the initial values of Table 3.1. */
  static void assertSixInitialTwins() {
    List<MachineData> twins = liveTwins();
    assertEquals(
        List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
            "MultiProcessing01", "HighBay01"),
        liveTwinNames());
    for (MachineData twin : twins) {
      assertEquals(MachineState.IDLE, twin.getState());
      assertNotNull(twin.getTimestamp());
    }

    assertEquals(1, FtdtManager.getSortingLineTwinList().size());
    SortingLineTwin sorting = (SortingLineTwin) twins.get(0);
    assertFalse(sorting.isConveyorRunning());
    assertEquals(Colour.NONE, sorting.getColorPresent());
    assertEquals(Branch.NONE, sorting.getEjectedToBranch());

    assertEquals(2, FtdtManager.getVacuumGripperTwinList().size());
    for (int i : new int[] {1, 3}) {
      VacuumGripperTwin gripper = (VacuumGripperTwin) twins.get(i);
      assertEquals(0.0, gripper.getRotation());
      assertEquals(0, gripper.getHeight());
      assertEquals(0, gripper.getForward());
    }

    assertEquals(1, FtdtManager.getConveyorBeltTwinList().size());
    ConveyorBeltTwin belt = (ConveyorBeltTwin) twins.get(2);
    assertFalse(belt.isForward());
    assertFalse(belt.isConveyorRunning());

    assertEquals(1, FtdtManager.getMultiProcessingTwinList().size());
    MultiProcessingTwin processing = (MultiProcessingTwin) twins.get(4);
    assertEquals(GripperPosition.NONE, processing.getGripperPosition());
    assertFalse(processing.isTurntablePosVacuum());
    assertFalse(processing.isTurntablePosBelt());
    assertFalse(processing.isTurntablePosSaw());
    assertFalse(processing.isSensOven());
    assertFalse(processing.isOvenLight());
    assertFalse(processing.isCompressorOn());

    assertEquals(1, FtdtManager.getHighBayTwinList().size());
    HighBayTwin highBay = (HighBayTwin) twins.get(5);
    assertFalse(highBay.isCantileverForward());
    assertFalse(highBay.isCantileverBackward());
    assertFalse(highBay.isCantileverUp());
    assertFalse(highBay.isCantileverDown());
    assertFalse(highBay.isConveyorForward());
    assertFalse(highBay.isConveyorBackward());
    assertEquals(0L, highBay.getHorizontal());
    assertEquals(0L, highBay.getHeight());
  }
}
