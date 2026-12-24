package ftdt;

import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Checks the initial values of SRS Table 3.1 as defined in the domain model. */
class TwinModelTest extends FtdtMockTestSetup {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13);

  TwinModelTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void sortingLineTwinStartsWithInitialValues() {
    getBackend().activate();
    SortingLineTwin twin = FtdtManager.sortingLineTwinBuilder()
        .machineName("SortingLine01")
        .timestamp(TIME)
        .build()
        .orElseThrow();

    assertEquals("SortingLine01", twin.getMachineName());
    assertEquals(TIME, twin.getTimestamp());
    assertEquals(MachineState.IDLE, twin.getState());
    assertFalse(twin.isConveyorRunning());
    assertEquals(Colour.NONE, twin.getColorPresent());
    assertEquals(Branch.NONE, twin.getEjectedToBranch());
  }

  @Test
  void vacuumGripperTwinStartsWithInitialValues() {
    getBackend().activate();
    VacuumGripperTwin twin = FtdtManager.vacuumGripperTwinBuilder()
        .machineName("VacuumGripper01")
        .timestamp(TIME)
        .build()
        .orElseThrow();

    assertEquals(MachineState.IDLE, twin.getState());
    assertEquals(0.0, twin.getRotation());
    assertEquals(0, twin.getHeight());
    assertEquals(0, twin.getForward());
  }

  @Test
  void conveyorBeltTwinStartsWithInitialValues() {
    getBackend().activate();
    ConveyorBeltTwin twin = FtdtManager.conveyorBeltTwinBuilder()
        .machineName("ConveyorBelt01")
        .timestamp(TIME)
        .build()
        .orElseThrow();

    assertEquals(MachineState.IDLE, twin.getState());
    assertFalse(twin.isForward());
    assertFalse(twin.isConveyorRunning());
  }

  @Test
  void multiProcessingTwinStartsWithInitialValues() {
    getBackend().activate();
    MultiProcessingTwin twin = FtdtManager.multiProcessingTwinBuilder()
        .machineName("MultiProcessing01")
        .timestamp(TIME)
        .build()
        .orElseThrow();

    assertEquals(MachineState.IDLE, twin.getState());
    assertEquals(GripperPosition.NONE, twin.getGripperPosition());
    assertFalse(twin.isTurntablePosVacuum());
    assertFalse(twin.isTurntablePosBelt());
    assertFalse(twin.isTurntablePosSaw());
    assertFalse(twin.isSensOven());
    assertFalse(twin.isOvenLight());
    assertFalse(twin.isCompressorOn());
  }

  @Test
  void highBayTwinStartsWithInitialValues() {
    getBackend().activate();
    HighBayTwin twin = FtdtManager.highBayTwinBuilder()
        .machineName("HighBay01")
        .timestamp(TIME)
        .build()
        .orElseThrow();

    assertEquals(MachineState.IDLE, twin.getState());
    assertFalse(twin.isCantileverForward());
    assertFalse(twin.isCantileverBackward());
    assertFalse(twin.isCantileverUp());
    assertFalse(twin.isCantileverDown());
    assertFalse(twin.isConveyorForward());
    assertFalse(twin.isConveyorBackward());
    assertEquals(0L, twin.getHorizontal());
    assertEquals(0L, twin.getHeight());
  }

  @Test
  void snapshotAndActivitySampleKeepTheirValues() {
    getBackend().activate();
    HighBaySnapshot snapshot = FtdtManager.highBaySnapshotBuilder()
        .machineName("HighBay01")
        .timestamp(TIME)
        .state(MachineState.RUNNING)
        .horizontal(1200L)
        .build()
        .orElseThrow();
    ActivitySample sample = FtdtManager.activitySampleBuilder()
        .machineName("HighBay01")
        .timestamp(TIME)
        .running(true)
        .build()
        .orElseThrow();

    assertEquals(MachineState.RUNNING, snapshot.getState());
    assertEquals(1200L, snapshot.getHorizontal());
    assertEquals("HighBay01", sample.getMachineName());
    assertEquals(TIME, sample.getTimestamp());
    assertTrue(sample.isRunning());
  }
}
