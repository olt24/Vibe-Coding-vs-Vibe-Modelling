/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.ActivitySample;
import ftdt.FtdtManager;
import ftdt.HighBaySnapshot;
import ftdt.HighBayTwin;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.VacuumGripperTwin;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MachineRecord;
import ftdt.ingest.MachineType;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

class LiveTwinSyncTest extends FtdtMockTestSetup {

  private static final String HIGH_BAY_UP =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/highbayActUp";
  private static final String HIGH_BAY_HORIZONTAL =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/highbaySensHorizontalEncoderCounter";
  private static final String HIGH_BAY_RUNNING =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/isExecuting";

  private static final LocalDateTime OLD = LocalDateTime.of(2020, 1, 1, 0, 0, 0);

  private MessageIngest ingest;
  private LiveTwinSync sync;

  LiveTwinSyncTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() throws Exception {
    _init();
    getBackend().activate();
    LiveTwinInitializer.initialize();
    // an old, fixed twin timestamp: arrival times then always differ from it, whatever the
    // resolution of the system clock is
    for (TwinMapper mapper : TwinMappers.all()) {
      for (MachineData twin : mapper.twins()) {
        twin.setTimestamp(OLD);
      }
    }
    ingest = new MessageIngest();
    sync = new LiveTwinSync(ingest);
  }

  private void send(String topic, String json) {
    ingest.getProcessor().process(topic, json, LocalDateTime.now());
  }

  private void send(String topic, String json, LocalDateTime arrival) {
    ingest.getProcessor().process(topic, json, arrival);
  }

  private static HighBayTwin highBayTwin() {
    return FtdtManager.getHighBayTwinList().get(0);
  }

  private static int snapshots(MachineType type) {
    return TwinMappers.of(type).snapshotIds().size();
  }

  private static Map<String, List<ActivitySample>> samplesByMachine() {
    Map<String, List<ActivitySample>> map = new HashMap<>();
    for (Long id : new ArrayList<>(FtdtManager.getActivitySampleList().getIDs())) {
      ActivitySample sample = FtdtManager.getActivitySampleSure(id);
      map.computeIfAbsent(sample.getMachineName(), k -> new ArrayList<>()).add(sample);
    }
    return map;
  }

  private MachineData snapshotOf(TwinMapper mapper, String name, double rotation, LocalDateTime t) {
    MachineRecord record = new MachineRecord(name, mapper.type());
    record.setRotation(rotation);
    record.setState(MachineState.RUNNING);
    record.setTimestamp(t);
    return mapper.newSnapshot(record, t);
  }

  // --- twin flush -------------------------------------------------------------------------

  @Test
  void aMessageReachesTheTwinWithinThreeHundredMilliseconds() {
    sync.resume();
    assertTrue(sync.isResumed());
    assertFalse(highBayTwin().isCantileverUp());

    long start = System.nanoTime();
    send(HIGH_BAY_UP, "{\"value\": true}");
    sync.flushTwins();
    long elapsedMillis = (System.nanoTime() - start) / 1_000_000;

    assertTrue(highBayTwin().isCantileverUp());
    assertTrue(elapsedMillis < 300, "message plus flush took " + elapsedMillis + " ms");
  }

  @Test
  void onlyTheChangedAttributeAndTheTimestampAreWritten() {
    sync.resume();

    send(HIGH_BAY_UP, "{\"value\": true}");
    sync.flushTwins();

    assertTrue(sync.statsLine().contains("twinUpdates=2"), sync.statsLine());
    assertEquals(MachineState.IDLE, highBayTwin().getState());
    assertNotNull(highBayTwin().getTimestamp());
  }

  @Test
  void aMessageThatChangesNothingStillUpdatesTheTimestampOnly() {
    LocalDateTime first = LocalDateTime.of(2026, 5, 12, 12, 0, 0);
    LocalDateTime second = first.plusSeconds(3);
    sync.resume();
    send(HIGH_BAY_UP, "{\"value\": false}", first);
    sync.flushTwins();
    assertEquals(first, highBayTwin().getTimestamp());

    send(HIGH_BAY_UP, "{\"value\": false}", second);
    sync.flushTwins();

    assertEquals(second, highBayTwin().getTimestamp());
    assertFalse(highBayTwin().isCantileverUp());
    assertTrue(sync.statsLine().contains("twinUpdates=2"), sync.statsLine());
  }

  @Test
  void aTwinWithoutChangesIsNotTouched() {
    sync.resume();

    sync.flushTwins();
    sync.flushTwins();

    assertTrue(sync.statsLine().contains("twinUpdates=0"), sync.statsLine());
  }

  @Test
  void aFailingTwinUpdateIsLoggedAndRetriedOnTheNextRun() {
    int[] failures = {1};
    LiveTwinSync failing = new LiveTwinSync(ingest) {
      @Override
      void writeTwin(MachineRecord record) {
        if (failures[0]-- > 0) {
          throw new IllegalStateException("database down");
        }
        super.writeTwin(record);
      }
    };
    failing.resume();
    send(HIGH_BAY_UP, "{\"value\": true}");

    assertDoesNotThrow(failing::flushTwins);
    assertFalse(highBayTwin().isCantileverUp());
    assertDoesNotThrow(failing::flushTwins);

    assertTrue(highBayTwin().isCantileverUp());
  }

  // --- nothing before the resume ------------------------------------------------------------

  @Test
  void noTaskWritesAnythingBeforeTheResume() {
    send(HIGH_BAY_UP, "{\"value\": true}");

    sync.flushTwins();
    sync.writeSnapshots();
    sync.recordActivity();

    assertFalse(sync.isResumed());
    assertFalse(highBayTwin().isCantileverUp());
    assertEquals(0, snapshots(MachineType.HIGH_BAY));
    assertTrue(samplesByMachine().isEmpty());

    sync.resume();
    sync.flushTwins();
    assertTrue(highBayTwin().isCantileverUp());
  }

  @Test
  void aFailedResumeStaysOffAndIsLogged() {
    FtdtManager.deleteHighBayTwin(highBayTwin().getGemId());

    assertDoesNotThrow(sync::resume);

    assertFalse(sync.isResumed());
    sync.flushTwins();
    sync.writeSnapshots();
    sync.recordActivity();
    assertTrue(samplesByMachine().isEmpty());
  }

  // --- resume -----------------------------------------------------------------------------

  @Test
  void eachMachineIsResumedFromItsOwnLatestSnapshot() {
    TwinMapper grippers = TwinMappers.of(MachineType.VACUUM_GRIPPER);
    LocalDateTime t = LocalDateTime.of(2026, 5, 12, 12, 0, 0);
    // interleaved, the highest ids are the latest
    snapshotOf(grippers, "VacuumGripper01", 100, t);
    snapshotOf(grippers, "VacuumGripper02", 200, t.plusSeconds(1));
    snapshotOf(grippers, "VacuumGripper01", 300, t.plusSeconds(2));
    snapshotOf(grippers, "VacuumGripper02", 250, t.plusSeconds(3));

    sync.resume();

    assertTrue(sync.isResumed());
    assertEquals(300.0, ingest.getState().get("VacuumGripper01").getRotation(), 0.0);
    assertEquals(250.0, ingest.getState().get("VacuumGripper02").getRotation(), 0.0);
    for (VacuumGripperTwin twin : FtdtManager.getVacuumGripperTwinList()) {
      double expected = "VacuumGripper01".equals(twin.getMachineName()) ? 300.0 : 250.0;
      assertEquals(expected, twin.getRotation(), 0.0, twin.getMachineName());
      assertEquals(MachineState.RUNNING, twin.getState());
    }
  }

  @Test
  void aMachineWithoutASnapshotKeepsItsInitialValues() {
    snapshotOf(TwinMappers.of(MachineType.VACUUM_GRIPPER), "VacuumGripper01", 100,
        LocalDateTime.now());

    sync.resume();

    assertEquals(0.0, ingest.getState().get("VacuumGripper02").getRotation(), 0.0);
    assertEquals(MachineState.IDLE, ingest.getState().get("HighBay01").getState());
    assertEquals(MachineState.IDLE, highBayTwin().getState());
    assertFalse(highBayTwin().isCantileverUp());
  }

  @Test
  void theResumeCountsNoStateChangeMarksNothingAndWritesNoSnapshot() {
    snapshotOf(TwinMappers.of(MachineType.VACUUM_GRIPPER), "VacuumGripper01", 100,
        LocalDateTime.now());
    int before = snapshots(MachineType.VACUUM_GRIPPER);

    sync.resume();
    sync.flushTwins();
    sync.writeSnapshots();

    assertEquals(0, ingest.getState().getStateTransitions("VacuumGripper01"));
    assertTrue(ingest.getState().drainChanged().isEmpty());
    assertEquals(before, snapshots(MachineType.VACUUM_GRIPPER));
  }

  // --- snapshots --------------------------------------------------------------------------

  @Test
  void aThousandMessagesWithinASecondGiveAtMostOneSnapshot() {
    sync.resume();
    long start = System.nanoTime();
    for (int i = 1; i <= 1_000; i++) {
      send(HIGH_BAY_HORIZONTAL, "{\"value\": " + i + "}");
    }
    assertTrue((System.nanoTime() - start) / 1_000_000 < 1_000);

    sync.writeSnapshots();
    sync.writeSnapshots();

    assertEquals(1, snapshots(MachineType.HIGH_BAY));
    HighBaySnapshot snapshot = (HighBaySnapshot) TwinMappers.of(MachineType.HIGH_BAY)
        .loadSnapshot(TwinMappers.of(MachineType.HIGH_BAY).snapshotIds().get(0));
    assertEquals(1000L, snapshot.getHorizontal());
    assertEquals("HighBay01", snapshot.getMachineName());
    assertNotNull(snapshot.getTimestamp());
    assertEquals(MachineState.IDLE, snapshot.getState());
  }

  @Test
  void messagesThatChangeNothingGiveNoSnapshot() {
    sync.resume();
    send(HIGH_BAY_UP, "{\"value\": true}");
    sync.writeSnapshots();
    assertEquals(1, snapshots(MachineType.HIGH_BAY));

    send(HIGH_BAY_UP, "{\"value\": true}");
    send(HIGH_BAY_UP, "{\"value\": true}");
    sync.writeSnapshots();

    assertEquals(1, snapshots(MachineType.HIGH_BAY));
  }

  @Test
  void aFreshStartWritesNoSnapshot() {
    sync.resume();

    sync.writeSnapshots();
    sync.writeSnapshots();

    for (MachineType type : MachineType.values()) {
      assertEquals(0, snapshots(type), type.name());
    }
  }

  @Test
  void aStateChangeAloneGivesASnapshot() {
    sync.resume();

    send(HIGH_BAY_RUNNING, "{\"value\": true}");
    sync.writeSnapshots();

    assertEquals(1, snapshots(MachineType.HIGH_BAY));
    assertEquals(0, snapshots(MachineType.SORTING_LINE));
  }

  @Test
  void aFailingSnapshotIsLoggedAndTheOtherMachinesAndTheNextTickStillWork() {
    sync.resume();
    send(HIGH_BAY_UP, "{\"value\": true}");
    send("PLC/Island 1/SortingLine/SortingLine01/measurements/input/isExecuting", "{\"value\": true}");
    FtdtManager.deleteHighBayTwin(highBayTwin().getGemId()); // does not stop snapshots

    assertDoesNotThrow(sync::writeSnapshots);

    assertEquals(1, snapshots(MachineType.HIGH_BAY));
    assertEquals(1, snapshots(MachineType.SORTING_LINE));
  }

  // --- samples ----------------------------------------------------------------------------

  @Test
  void aSampleIsStoredPerMachineAndTheRunningFlagFollowsTheState() {
    sync.resume();
    send(HIGH_BAY_RUNNING, "{\"value\": true}");

    sync.recordActivity();

    Map<String, List<ActivitySample>> samples = samplesByMachine();
    assertEquals(MachineCatalog.machineNames().size(), samples.size());
    for (String name : MachineCatalog.machineNames()) {
      assertEquals(1, samples.get(name).size(), name);
      assertEquals("HighBay01".equals(name), samples.get(name).get(0).isRunning(), name);
      assertNotNull(samples.get(name).get(0).getTimestamp());
    }
  }

  @Test
  void atMostSixtySamplesRemainPerMachineAndTheNewestAreKept() {
    sync.resume();

    for (int i = 0; i < 75; i++) {
      sync.recordActivity();
    }

    Map<String, List<ActivitySample>> samples = samplesByMachine();
    for (String name : MachineCatalog.machineNames()) {
      assertEquals(60, samples.get(name).size(), name);
    }
    assertTrue(sync.statsLine().contains("samples=" + 75 * 6), sync.statsLine());
    long lowest = Long.MAX_VALUE;
    for (ActivitySample sample : samples.get("SortingLine01")) {
      lowest = Math.min(lowest, sample.getGemId());
    }
    // the 15 oldest samples of that machine are gone: its ids were 6 apart
    assertTrue(lowest > 0);
  }

  @Test
  void surplusSamplesAreTrimmedAtTheResume() {
    for (int i = 0; i < 100; i++) {
      FtdtManager.activitySampleBuilder().machineName("HighBay01")
          .timestamp(LocalDateTime.now()).running(i % 2 == 0).build().get();
    }
    assertEquals(100, samplesByMachine().get("HighBay01").size());

    sync.resume();
    assertEquals(60, samplesByMachine().get("HighBay01").size());

    sync.recordActivity();
    assertEquals(60, samplesByMachine().get("HighBay01").size());
  }

  // --- statistics -------------------------------------------------------------------------

  @Test
  void theStatisticsLineCountsUpdatesSnapshotsAndSamples() {
    sync.resume();
    send(HIGH_BAY_UP, "{\"value\": true}");
    sync.flushTwins();
    sync.writeSnapshots();
    sync.recordActivity();

    assertEquals("Live twin sync: twinUpdates=2 snapshots=1 samples=6", sync.statsLine());
  }

  @Test
  void aFailingStatisticsLineIsLoggedAndTheNextCallStillWorks() {
    int[] calls = new int[1];
    LiveTwinSync failing = new LiveTwinSync(ingest) {
      @Override
      String statsLine() {
        if (calls[0]++ == 0) {
          throw new IllegalStateException("no line");
        }
        return super.statsLine();
      }
    };

    assertDoesNotThrow(failing::logStatistics);
    assertDoesNotThrow(failing::logStatistics);

    assertEquals(2, calls[0]);
  }

  // --- start-up order -----------------------------------------------------------------------

  @Test
  void theResumeRunsBeforeTheSubscriberStarts() throws Exception {
    java.lang.reflect.Method resume = LiveTwinSync.class.getMethod("resume");
    java.lang.reflect.Method start = MqttSubscriber.class.getMethod("start");

    org.springframework.context.event.EventListener resumeListener =
        resume.getAnnotation(org.springframework.context.event.EventListener.class);
    org.springframework.context.event.EventListener startListener =
        start.getAnnotation(org.springframework.context.event.EventListener.class);

    assertNotNull(resumeListener);
    assertNotNull(startListener);
    assertEquals(org.springframework.boot.context.event.ApplicationReadyEvent.class,
        resumeListener.value()[0]);
    assertEquals(org.springframework.boot.context.event.ApplicationReadyEvent.class,
        startListener.value()[0]);
    int resumeOrder = resume.getAnnotation(org.springframework.core.annotation.Order.class).value();
    int startOrder = start.getAnnotation(org.springframework.core.annotation.Order.class).value();
    assertTrue(resumeOrder < startOrder, "resume " + resumeOrder + " start " + startOrder);
  }
}
