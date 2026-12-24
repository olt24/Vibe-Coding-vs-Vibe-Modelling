/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import ftdt.ingest.MachineCatalog;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class LiveTwinInitializerTest extends FtdtMockTestSetup {

  LiveTwinInitializerTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() throws Exception {
    _init();
    getBackend().activate();
  }

  /** All live twins of all five types, sorted by machine name for stable assertions. */
  private static List<MachineData> allTwins() {
    List<MachineData> all = new ArrayList<>();
    all.addAll(FtdtManager.getSortingLineTwinList());
    all.addAll(FtdtManager.getVacuumGripperTwinList());
    all.addAll(FtdtManager.getConveyorBeltTwinList());
    all.addAll(FtdtManager.getMultiProcessingTwinList());
    all.addAll(FtdtManager.getHighBayTwinList());
    return all;
  }

  @Test
  void sixTwinsOnePerMachine() {
    LiveTwinInitializer.initialize();

    List<MachineData> twins = allTwins();
    assertEquals(6, twins.size());
    for (String name : MachineCatalog.machineNames()) {
      int count = 0;
      for (MachineData twin : twins) {
        if (name.equals(twin.getMachineName())) {
          count++;
        }
      }
      assertEquals(1, count, name);
    }
  }

  @Test
  void twinTypeMatchesMachine() {
    LiveTwinInitializer.initialize();

    assertEquals("SortingLine01", FtdtManager.getSortingLineTwinList().get(0).getMachineName());
    assertEquals(1, FtdtManager.getSortingLineTwinList().size());
    assertEquals(2, FtdtManager.getVacuumGripperTwinList().size());
    assertEquals(1, FtdtManager.getConveyorBeltTwinList().size());
    assertEquals("MultiProcessing01",
        FtdtManager.getMultiProcessingTwinList().get(0).getMachineName());
    assertEquals("HighBay01", FtdtManager.getHighBayTwinList().get(0).getMachineName());
    List<String> grippers = new ArrayList<>();
    for (VacuumGripperTwin twin : FtdtManager.getVacuumGripperTwinList()) {
      grippers.add(twin.getMachineName());
    }
    assertTrue(grippers.contains("VacuumGripper01"));
    assertTrue(grippers.contains("VacuumGripper02"));
  }

  @Test
  void initialValuesFollowTable31() {
    LiveTwinInitializer.initialize();

    for (MachineData twin : allTwins()) {
      assertEquals(MachineState.IDLE, twin.getState(), twin.getMachineName());
      assertNotNull(twin.getTimestamp(), twin.getMachineName());
    }
    SortingLineTwin sorting = FtdtManager.getSortingLineTwinList().get(0);
    assertFalse(sorting.isConveyorRunning());
    assertEquals(Colour.NONE, sorting.getColorPresent());
    assertEquals(Branch.NONE, sorting.getEjectedToBranch());
    for (VacuumGripperTwin gripper : FtdtManager.getVacuumGripperTwinList()) {
      assertEquals(0.0, gripper.getRotation(), 0.0);
      assertEquals(Integer.valueOf(0), gripper.getHeight());
      assertEquals(Integer.valueOf(0), gripper.getForward());
    }
    MultiProcessingTwin multi = FtdtManager.getMultiProcessingTwinList().get(0);
    assertEquals(GripperPosition.NONE, multi.getGripperPosition());
    assertFalse(multi.isTurntablePosVacuum());
    assertFalse(multi.isCompressorOn());
    HighBayTwin highBay = FtdtManager.getHighBayTwinList().get(0);
    assertFalse(highBay.isCantileverUp());
    assertEquals(Long.valueOf(0L), highBay.getHorizontal());
    assertEquals(Long.valueOf(0L), highBay.getHeight());
  }

  @Test
  void initializeTwiceKeepsSixAndTheSameObjects() {
    LiveTwinInitializer.initialize();
    long firstId = FtdtManager.getHighBayTwinList().get(0).getGemId();

    LiveTwinInitializer.initialize();

    assertEquals(6, allTwins().size());
    assertEquals(firstId, FtdtManager.getHighBayTwinList().get(0).getGemId());
  }

  @Test
  void duplicateTwinIsRemoved() {
    LiveTwinInitializer.initialize();
    FtdtManager.highBayTwinBuilder().machineName("HighBay01").state(MachineState.RUNNING)
        .timestamp(LocalDateTime.now()).build().get();
    assertEquals(2, FtdtManager.getHighBayTwinList().size());

    LiveTwinInitializer.initialize();

    assertEquals(1, FtdtManager.getHighBayTwinList().size());
    assertEquals(6, allTwins().size());
  }

  @Test
  void twinOfWrongTypeIsRemoved() {
    FtdtManager.sortingLineTwinBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .timestamp(LocalDateTime.now()).build().get();

    LiveTwinInitializer.initialize();

    assertEquals(1, FtdtManager.getSortingLineTwinList().size());
    assertEquals("SortingLine01", FtdtManager.getSortingLineTwinList().get(0).getMachineName());
    assertEquals(6, allTwins().size());
  }
}
