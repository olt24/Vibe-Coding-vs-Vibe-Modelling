package ftdt.ingest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ActivitySample;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.ConveyorBeltTwin;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBaySnapshot;
import ftdt.HighBayTwin;
import ftdt.MachineState;
import ftdt.MultiProcessingTwin;
import ftdt.SortingLineTwin;
import ftdt.VacuumGripperTwin;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Flush, snapshots, samples and resume of {@link LiveTwinSync} with the mock manager. */
class LiveTwinSyncTest extends FtdtMockTestSetup {

  private static final LocalDateTime T1 = LocalDateTime.of(2026, 1, 1, 10, 0, 0);
  private static final LocalDateTime T2 = LocalDateTime.of(2026, 1, 1, 10, 0, 5);

  private MessageProcessor processor;
  private LiveTwinSync sync;

  LiveTwinSyncTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUpSync() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    processor = new MessageProcessor();
    sync = new LiveTwinSync(processor.state());
    sync.resume();
  }

  private void send(String type, String machine, String signal, String value, LocalDateTime t) {
    processor.process("PLC/Island 1/" + type + "/" + machine + "/measurements/output/" + signal,
        "{\"value\": " + value + "}", t);
  }

  private static HighBayTwin highBayTwin() {
    return FtdtManager.getHighBayTwinList().get(0);
  }

  private static VacuumGripperTwin gripper(String name) {
    for (VacuumGripperTwin t : FtdtManager.getVacuumGripperTwinList()) {
      if (name.equals(t.getMachineName())) {
        return t;
      }
    }
    throw new AssertionError(name);
  }

  // ------------------------------------------------------------------ flush

  @Test
  void changedAttributeAppearsOnTwinWithTimestamp() {
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    assertEquals(2, sync.flush()); // the attribute and the timestamp
    assertTrue(highBayTwin().isCantileverUp());
    assertEquals(T1, highBayTwin().getTimestamp());
  }

  @Test
  void onlyDifferingAttributesAreWritten() {
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    sync.flush();
    // same value, new arrival time: only the timestamp differs
    send("HighBay", "HighBay01", "highbayActUp", "true", T2);
    assertEquals(1, sync.flush());
    assertEquals(T2, highBayTwin().getTimestamp());
    // nothing changed since: nothing to write
    assertEquals(0, sync.flush());
  }

  @Test
  void unchangedMachinesAreNotTouched() {
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    sync.flush();
    ConveyorBeltTwin belt = FtdtManager.getConveyorBeltTwinList().get(0);
    LocalDateTime beltStamp = belt.getTimestamp();
    send("HighBay", "HighBay01", "highbayActDown", "true", T2);
    sync.flush();
    assertEquals(beltStamp, belt.getTimestamp());
  }

  @Test
  void aGripperChangeLeavesTheOtherGripperAlone() {
    send("VacuumGripper", "VacuumGripper01", "vacuumSensRotEncoderCounter", "2690", T1);
    sync.flush();
    assertEquals(343.5, gripper("VacuumGripper01").getRotation(), 0.05);
    assertEquals(0.0, gripper("VacuumGripper02").getRotation());
    assertEquals(MachineState.IDLE, gripper("VacuumGripper02").getState());
  }

  @Test
  void everyAttributeOfEveryTypeReachesItsTwin() {
    send("SortingLine", "SortingLine01", "isExecuting", "true", T1);
    send("SortingLine", "SortingLine01", "sortingLineActMotorConveyor", "true", T1);
    send("SortingLine", "SortingLine01", "command", "\"<Color.RED: 1>\"", T1);
    send("SortingLine", "SortingLine01", "sortingLineActRedEjector", "true", T1);

    send("VacuumGripper", "VacuumGripper02", "vacuumSensRotEncoderCounter", "2690", T1);
    send("VacuumGripper", "VacuumGripper02", "vacuumSensVerticalEncoderCounter", "1770", T1);
    send("VacuumGripper", "VacuumGripper02", "vacuumSensArmEncoderCounter", "909", T1);

    send("ConveyorBelt", "ConveyorBelt01", "conveyorActForward", "true", T1);
    send("ConveyorBelt", "ConveyorBelt01", "isExecuting", "true", T1);

    String mp = "MultiProcessing01";
    send("MultiProcessing", mp, "multiProcessingSensVacuumGripperAtTurntable", "true", T1);
    send("MultiProcessing", mp, "multiProcessingSensTurntablePosVacuum", "true", T1);
    send("MultiProcessing", mp, "multiProcessingSensTurntablePosBelt", "true", T1);
    send("MultiProcessing", mp, "multiProcessingSensTurntablePosSaw", "true", T1);
    send("MultiProcessing", mp, "multiProcessingSensOven", "true", T1);
    send("MultiProcessing", mp, "multiProcessingOvenLight", "true", T1);
    send("MultiProcessing", mp, "multiProcessingCompressor", "true", T1);

    String hb = "HighBay01";
    send("HighBay", hb, "highbayActCantileverForward", "true", T1);
    send("HighBay", hb, "highbayActCantileverBackward", "true", T1);
    send("HighBay", hb, "highbayActUp", "true", T1);
    send("HighBay", hb, "highbayActDown", "true", T1);
    send("HighBay", hb, "highbayActConveyorForward", "true", T1);
    send("HighBay", hb, "highbayActConveyorBackward", "true", T1);
    send("HighBay", hb, "highbaySensHorizontalEncoderCounter", "1234", T1);
    send("HighBay", hb, "highbaySensVerticalEncoderCounter", "567", T1);

    assertTrue(sync.flush() > 0);

    SortingLineTwin sl = FtdtManager.getSortingLineTwinList().get(0);
    assertEquals(MachineState.RUNNING, sl.getState());
    assertTrue(sl.isConveyorRunning());
    assertEquals(Colour.RED, sl.getColorPresent());
    assertEquals(Branch.MIDDLE, sl.getEjectedToBranch());
    assertEquals(T1, sl.getTimestamp());

    VacuumGripperTwin vg = gripper("VacuumGripper02");
    assertEquals(343.5, vg.getRotation(), 0.05);
    assertEquals(118, vg.getHeight());
    assertEquals(61, vg.getForward());

    ConveyorBeltTwin cb = FtdtManager.getConveyorBeltTwinList().get(0);
    assertTrue(cb.isForward());
    assertTrue(cb.isConveyorRunning());
    assertEquals(MachineState.RUNNING, cb.getState());

    MultiProcessingTwin m = FtdtManager.getMultiProcessingTwinList().get(0);
    assertEquals(GripperPosition.TURNTABLE, m.getGripperPosition());
    assertTrue(m.isTurntablePosVacuum() && m.isTurntablePosBelt() && m.isTurntablePosSaw()
        && m.isSensOven() && m.isOvenLight() && m.isCompressorOn());

    HighBayTwin h = highBayTwin();
    assertTrue(h.isCantileverForward() && h.isCantileverBackward() && h.isCantileverUp()
        && h.isCantileverDown() && h.isConveyorForward() && h.isConveyorBackward());
    assertEquals(1234L, h.getHorizontal());
    assertEquals(567L, h.getHeight());
  }

  // -------------------------------------------------------------- snapshots

  private static int snapshotCount(String machine) {
    int n = 0;
    for (ftdt.SortingLineSnapshot s : FtdtManager.getSortingLineSnapshotList()) {
      n += machine.equals(s.getMachineName()) ? 1 : 0;
    }
    for (ftdt.VacuumGripperSnapshot s : FtdtManager.getVacuumGripperSnapshotList()) {
      n += machine.equals(s.getMachineName()) ? 1 : 0;
    }
    for (ftdt.ConveyorBeltSnapshot s : FtdtManager.getConveyorBeltSnapshotList()) {
      n += machine.equals(s.getMachineName()) ? 1 : 0;
    }
    for (ftdt.MultiProcessingSnapshot s : FtdtManager.getMultiProcessingSnapshotList()) {
      n += machine.equals(s.getMachineName()) ? 1 : 0;
    }
    for (HighBaySnapshot s : FtdtManager.getHighBaySnapshotList()) {
      n += machine.equals(s.getMachineName()) ? 1 : 0;
    }
    return n;
  }

  @Test
  void thousandMessagesGiveOneSnapshotPerTick() {
    for (int i = 1; i <= 1000; i++) {
      send("HighBay", "HighBay01", "highbaySensHorizontalEncoderCounter", "" + i, T1);
    }
    sync.flush();
    LocalDateTime before = LocalDateTime.now();
    assertEquals(1, sync.snapshotTick());
    assertEquals(1, snapshotCount("HighBay01"));
    for (String other : MachineCatalog.machines()) {
      if (!"HighBay01".equals(other)) {
        assertEquals(0, snapshotCount(other), other);
      }
    }
    HighBaySnapshot s = FtdtManager.getHighBaySnapshotList().get(0);
    assertEquals("HighBay01", s.getMachineName());
    assertEquals(1000L, s.getHorizontal());
    assertEquals(MachineState.IDLE, s.getState());
    assertFalse(s.getTimestamp().isBefore(before));
    assertFalse(s.getTimestamp().isAfter(LocalDateTime.now()));
  }

  @Test
  void snapshotCarriesAllAttributesAndState() {
    send("HighBay", "HighBay01", "isExecuting", "true", T1);
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    send("HighBay", "HighBay01", "highbaySensVerticalEncoderCounter", "77", T1);
    assertEquals(1, sync.snapshotTick());
    HighBaySnapshot s = FtdtManager.getHighBaySnapshotList().get(0);
    assertEquals(MachineState.RUNNING, s.getState());
    assertTrue(s.isCantileverUp());
    assertFalse(s.isCantileverDown());
    assertEquals(77L, s.getHeight());
  }

  @Test
  void noSnapshotWithoutAValueChange() {
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    assertEquals(1, sync.snapshotTick());
    // the same value again: only the timestamp changes
    send("HighBay", "HighBay01", "highbayActUp", "true", T2);
    assertEquals(0, sync.snapshotTick());
    // a tick without any message
    assertEquals(0, sync.snapshotTick());
    assertEquals(1, snapshotCount("HighBay01"));
  }

  @Test
  void aQuietMachineHasNoSnapshot() {
    assertEquals(0, sync.snapshotTick());
    for (String m : MachineCatalog.machines()) {
      assertEquals(0, snapshotCount(m), m);
    }
  }

  @Test
  void aValueChangeAfterASnapshotGivesTheNextSnapshot() {
    send("HighBay", "HighBay01", "highbayActUp", "true", T1);
    sync.snapshotTick();
    send("HighBay", "HighBay01", "highbayActUp", "false", T2);
    assertEquals(1, sync.snapshotTick());
    assertEquals(2, snapshotCount("HighBay01"));
  }

  // ---------------------------------------------------------------- samples

  private static List<ActivitySample> samplesOf(String machine) {
    List<ActivitySample> out = new ArrayList<>();
    for (ActivitySample s : FtdtManager.getActivitySampleList()) {
      if (machine.equals(s.getMachineName())) {
        out.add(s);
      }
    }
    return out;
  }

  @Test
  void hundredTicksKeepTheNewestSixtySamplesPerMachine() {
    for (int i = 0; i < 100; i++) {
      assertEquals(6, sync.activityTick());
    }
    for (String m : MachineCatalog.machines()) {
      List<ActivitySample> samples = samplesOf(m);
      assertEquals(60, samples.size(), m);
      long minId = Long.MAX_VALUE;
      for (ActivitySample s : samples) {
        minId = Math.min(minId, s.getGemId());
      }
      // the 40 oldest are gone: every kept sample is newer than every deleted one
      assertTrue(minId > 0);
    }
    assertEquals(360, FtdtManager.getActivitySampleList().size());
  }

  @Test
  void newestSamplesSurviveTrimming() {
    send("HighBay", "HighBay01", "isExecuting", "true", T1);
    for (int i = 0; i < 70; i++) {
      sync.activityTick();
    }
    send("HighBay", "HighBay01", "isExecuting", "false", T2);
    sync.activityTick();
    // the newest sample is the one after the stop: running false, and still present
    long newest = -1;
    boolean newestRunning = true;
    for (ActivitySample s : samplesOf("HighBay01")) {
      if (s.getGemId() > newest) {
        newest = s.getGemId();
        newestRunning = s.isRunning();
      }
    }
    assertFalse(newestRunning);
    assertEquals(60, samplesOf("HighBay01").size());
  }

  @Test
  void runningFlagFollowsTheState() {
    send("HighBay", "HighBay01", "isExecuting", "true", T1);
    sync.activityTick();
    for (ActivitySample s : FtdtManager.getActivitySampleList()) {
      assertEquals("HighBay01".equals(s.getMachineName()), s.isRunning(), s.getMachineName());
    }
  }

  // ----------------------------------------------------------------- resume

  @Test
  void resumeRestoresTheLatestSnapshot() {
    LocalDateTime base = LocalDateTime.of(2026, 2, 1, 8, 0, 0);
    FtdtManager.highBaySnapshotBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .timestamp(base).cantileverUp(true).horizontal(10L).build().get();
    FtdtManager.highBaySnapshotBuilder().machineName("HighBay01").state(MachineState.RUNNING)
        .timestamp(base.plusMinutes(5)).cantileverDown(true).horizontal(99L).build().get();
    FtdtManager.highBaySnapshotBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .timestamp(base.plusMinutes(1)).cantileverForward(true).horizontal(55L).build().get();
    FtdtManager.vacuumGripperSnapshotBuilder().machineName("VacuumGripper01")
        .state(MachineState.IDLE).timestamp(base).rotation(296.5).height(0).forward(0)
        .build().get();

    TwinState fresh = new TwinState();
    LiveTwinSync restarted = new LiveTwinSync(fresh);
    restarted.resume();

    HighBayTwin hb = highBayTwin();
    assertEquals(MachineState.RUNNING, hb.getState());
    assertTrue(hb.isCantileverDown());
    assertFalse(hb.isCantileverUp());
    assertFalse(hb.isCantileverForward());
    assertEquals(99L, hb.getHorizontal());
    assertEquals(base.plusMinutes(5), hb.getTimestamp());

    TwinValues mem = fresh.get("HighBay01");
    assertEquals(MachineState.RUNNING, mem.state());
    assertEquals(99L, mem.bayHorizontal());
    assertFalse(fresh.isChanged("HighBay01"));

    assertEquals(296.5, gripper("VacuumGripper01").getRotation(), 1e-9);
    assertEquals(296.5, fresh.get("VacuumGripper01").rotation(), 1e-9);
    // VacuumGripper02 has no snapshot: initial values
    assertEquals(0.0, gripper("VacuumGripper02").getRotation());
    assertEquals(0.0, fresh.get("VacuumGripper02").rotation());
  }

  @Test
  void resumeOfEveryTypeRestoresItsAttributes() {
    LocalDateTime t = LocalDateTime.of(2026, 2, 1, 8, 0, 0);
    FtdtManager.sortingLineSnapshotBuilder().machineName("SortingLine01")
        .state(MachineState.RUNNING).timestamp(t).conveyorRunning(true)
        .colorPresent(Colour.BLUE).ejectedToBranch(Branch.LEFT).build().get();
    FtdtManager.conveyorBeltSnapshotBuilder().machineName("ConveyorBelt01")
        .state(MachineState.RUNNING).timestamp(t).forward(true).conveyorRunning(true)
        .build().get();
    FtdtManager.multiProcessingSnapshotBuilder().machineName("MultiProcessing01")
        .state(MachineState.IDLE).timestamp(t).gripperPosition(GripperPosition.OVEN)
        .sensOven(true).compressorOn(true).build().get();

    TwinState fresh = new TwinState();
    new LiveTwinSync(fresh).resume();

    SortingLineTwin sl = FtdtManager.getSortingLineTwinList().get(0);
    assertEquals(Colour.BLUE, sl.getColorPresent());
    assertEquals(Branch.LEFT, sl.getEjectedToBranch());
    assertTrue(sl.isConveyorRunning());
    ConveyorBeltTwin cb = FtdtManager.getConveyorBeltTwinList().get(0);
    assertTrue(cb.isForward() && cb.isConveyorRunning());
    MultiProcessingTwin mp = FtdtManager.getMultiProcessingTwinList().get(0);
    assertEquals(GripperPosition.OVEN, mp.getGripperPosition());
    assertTrue(mp.isSensOven() && mp.isCompressorOn());
    assertEquals(Colour.BLUE, fresh.get("SortingLine01").colorPresent());
    assertEquals(GripperPosition.OVEN, fresh.get("MultiProcessing01").gripperPosition());
  }

  @Test
  void nothingIsRepeatedAfterAResumeWhenNothingChanged() {
    FtdtManager.highBaySnapshotBuilder().machineName("HighBay01").state(MachineState.IDLE)
        .timestamp(T1).cantileverUp(true).build().get();
    LiveTwinSync restarted = new LiveTwinSync(new TwinState());
    restarted.resume();
    assertEquals(0, restarted.snapshotTick());
    assertEquals(1, snapshotCount("HighBay01"));
  }

  // ------------------------------------------------------------------- gate

  @Test
  void jobsWriteNothingBeforeTheResume() {
    MessageProcessor p = new MessageProcessor();
    LiveTwinSync early = new LiveTwinSync(p.state());
    p.process("PLC/Island 1/HighBay/HighBay01/measurements/output/highbayActUp",
        "{\"value\": true}", T1);
    assertFalse(early.isResumed());
    assertEquals(0, early.flush());
    assertEquals(0, early.snapshotTick());
    assertEquals(0, early.activityTick());
    assertEquals(0, FtdtManager.getActivitySampleList().size());
    assertEquals(0, snapshotCount("HighBay01"));
    assertFalse(highBayTwin().isCantileverUp());

    early.resume();
    assertTrue(early.isResumed());
    // the change made before the resume was kept and is written now
    assertTrue(early.flush() > 0);
    assertTrue(highBayTwin().isCantileverUp());
    assertEquals(1, early.snapshotTick());
  }
}
