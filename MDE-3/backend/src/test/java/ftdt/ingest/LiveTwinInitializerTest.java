package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class LiveTwinInitializerTest extends FtdtMockTestSetup {

  LiveTwinInitializerTest() {
    super(ClientSetup.of(0));
  }

  /** Machine names of all live twins of all types. */
  private static List<String> allTwinNames() {
    List<String> names = new ArrayList<>();
    for (SortingLineTwin t : FtdtManager.getSortingLineTwinList()) {
      names.add(t.getMachineName());
    }
    for (VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      names.add(t.getMachineName());
    }
    for (ConveyorBeltTwin t : FtdtManager.getConveyorBeltTwinList()) {
      names.add(t.getMachineName());
    }
    for (MultiProcessingTwin t : FtdtManager.getMultiProcessingTwinList()) {
      names.add(t.getMachineName());
    }
    for (HighBayTwin t : FtdtManager.getHighBayTwinList()) {
      names.add(t.getMachineName());
    }
    return names;
  }

  private static void assertExactlyOneTwinPerMachine() {
    List<String> names = allTwinNames();
    assertEquals(6, names.size(), names.toString());
    for (String machine : MachineCatalog.machines()) {
      assertEquals(1, names.stream().filter(machine::equals).count(), machine);
    }
  }

  @Test
  void createsSixTwinsWithInitialValues() {
    getBackend().activate();
    LiveTwinInitializer.Result r = LiveTwinInitializer.ensureTwins();
    assertEquals(6, r.created);
    assertEquals(0, r.deleted);
    assertExactlyOneTwinPerMachine();

    // Types per machine
    assertEquals(1, FtdtManager.getSortingLineTwinList().size());
    assertEquals(2, FtdtManager.getVacuumGripperTwinList().size());
    assertEquals(1, FtdtManager.getConveyorBeltTwinList().size());
    assertEquals(1, FtdtManager.getMultiProcessingTwinList().size());
    assertEquals(1, FtdtManager.getHighBayTwinList().size());
    assertEquals("SortingLine01", FtdtManager.getSortingLineTwinList().get(0).getMachineName());
    assertEquals("ConveyorBelt01", FtdtManager.getConveyorBeltTwinList().get(0).getMachineName());
    assertEquals("MultiProcessing01",
        FtdtManager.getMultiProcessingTwinList().get(0).getMachineName());
    assertEquals("HighBay01", FtdtManager.getHighBayTwinList().get(0).getMachineName());

    // Table 3.1 initial values
    SortingLineTwin sl = FtdtManager.getSortingLineTwinList().get(0);
    assertEquals(MachineState.IDLE, sl.getState());
    assertFalse(sl.isConveyorRunning());
    assertEquals(Colour.NONE, sl.getColorPresent());
    assertEquals(Branch.NONE, sl.getEjectedToBranch());

    for (VacuumGripperTwin vg : FtdtManager.getVacuumGripperTwinList()) {
      assertEquals(MachineState.IDLE, vg.getState());
      assertEquals(0.0, vg.getRotation());
      assertEquals(0, vg.getHeight());
      assertEquals(0, vg.getForward());
    }

    ConveyorBeltTwin cb = FtdtManager.getConveyorBeltTwinList().get(0);
    assertEquals(MachineState.IDLE, cb.getState());
    assertFalse(cb.isForward());
    assertFalse(cb.isConveyorRunning());

    MultiProcessingTwin mp = FtdtManager.getMultiProcessingTwinList().get(0);
    assertEquals(GripperPosition.NONE, mp.getGripperPosition());
    assertFalse(mp.isTurntablePosVacuum());
    assertFalse(mp.isTurntablePosBelt());
    assertFalse(mp.isTurntablePosSaw());
    assertFalse(mp.isSensOven());
    assertFalse(mp.isOvenLight());
    assertFalse(mp.isCompressorOn());

    HighBayTwin hb = FtdtManager.getHighBayTwinList().get(0);
    assertEquals(MachineState.IDLE, hb.getState());
    assertFalse(hb.isCantileverForward());
    assertFalse(hb.isCantileverBackward());
    assertFalse(hb.isCantileverUp());
    assertFalse(hb.isCantileverDown());
    assertFalse(hb.isConveyorForward());
    assertFalse(hb.isConveyorBackward());
    assertEquals(0L, hb.getHorizontal());
    assertEquals(0L, hb.getHeight());
  }

  @Test
  void secondCallKeepsExistingTwins() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    long idBefore = FtdtManager.getHighBayTwinList().get(0).getGemId();
    LiveTwinInitializer.Result r = LiveTwinInitializer.ensureTwins();
    assertEquals(0, r.created);
    assertEquals(0, r.deleted);
    assertExactlyOneTwinPerMachine();
    assertEquals(idBefore, FtdtManager.getHighBayTwinList().get(0).getGemId());
  }

  @Test
  void deletesDuplicatesAndUnknownMachines() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    long keptId = FtdtManager.getSortingLineTwinList().get(0).getGemId();
    LocalDateTime now = LocalDateTime.now();
    // duplicate of a known machine, a twin of an unknown machine, a known name of the wrong type
    FtdtManager.sortingLineTwinBuilder().machineName("SortingLine01").timestamp(now).build().get();
    FtdtManager.sortingLineTwinBuilder().machineName("PunchingMachine01").timestamp(now)
        .build().get();
    FtdtManager.highBayTwinBuilder().machineName("SortingLine01").timestamp(now).build().get();

    LiveTwinInitializer.Result r = LiveTwinInitializer.ensureTwins();
    assertEquals(0, r.created);
    assertEquals(3, r.deleted);
    assertExactlyOneTwinPerMachine();
    assertEquals(keptId, FtdtManager.getSortingLineTwinList().get(0).getGemId());
  }

  @Test
  void recreatesMissingTwin() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    FtdtManager.deleteConveyorBeltTwin(FtdtManager.getConveyorBeltTwinList().get(0).getGemId());
    LiveTwinInitializer.Result r = LiveTwinInitializer.ensureTwins();
    assertEquals(1, r.created);
    assertExactlyOneTwinPerMachine();
  }
}
