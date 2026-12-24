package ftdt.service;

import ftdt.ActivitySample;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.GripperPosition;
import ftdt.HighBayData;
import ftdt.HighBaySnapshot;
import ftdt.HighBayTwin;
import ftdt.HighBayTwinObserver;
import ftdt.MachineData;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.logging.Handler;
import java.util.logging.LogRecord;
import java.util.logging.Logger;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class LiveTwinSyncTest extends FtdtMockTestSetup {

  private static final LocalDateTime TIME = LocalDateTime.of(2025, 5, 12, 11, 59, 13, 123_456_789);

  private TwinState state;
  private MessageProcessor processor;
  private LiveTwinSync sync;
  private int ingestionStarts;

  LiveTwinSyncTest() {
    super(ClientSetup.of(0));
  }

  /** Six live twins in the backend and a fresh synchronisation, as right after a start. */
  private void setUpTwins() {
    getBackend().activate();
    LocalDateTime created = LocalDateTime.of(2025, 1, 1, 0, 0);
    FtdtManager.sortingLineTwinBuilder().machineName("SortingLine01").timestamp(created).build().orElseThrow();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper02").timestamp(created).build().orElseThrow();
    FtdtManager.conveyorBeltTwinBuilder().machineName("ConveyorBelt01").timestamp(created).build().orElseThrow();
    FtdtManager.vacuumGripperTwinBuilder().machineName("VacuumGripper01").timestamp(created).build().orElseThrow();
    FtdtManager.multiProcessingTwinBuilder().machineName("MultiProcessing01").timestamp(created).build().orElseThrow();
    FtdtManager.highBayTwinBuilder().machineName("HighBay01").timestamp(created).build().orElseThrow();
    restart();
  }

  private void restart() {
    state = new TwinState();
    processor = new MessageProcessor(state);
    sync = new LiveTwinSync(state, () -> ingestionStarts++);
  }

  private void send(String machine, String signal, Object value, LocalDateTime arrival) {
    String json = value instanceof String text ? "\"" + text + "\"" : String.valueOf(value);
    assertEquals(MessageProcessor.Result.ACCEPTED, processor.process(
        "PLC/Island 1/Type/" + machine + "/measurements/output/" + signal, "{\"value\": " + json + "}", arrival));
  }

  private void changeEveryAttribute() {
    send("SortingLine01", "sortingLineActMotorConveyor", true, TIME);
    send("SortingLine01", "command", "<Color.BLUE: 1>", TIME);
    send("SortingLine01", "sortingLineActBlueEjector", true, TIME);
    send("VacuumGripper01", "vacuumSensRotEncoderCounter", 30, TIME);
    send("VacuumGripper01", "vacuumSensVerticalEncoderCounter", 150, TIME);
    send("VacuumGripper01", "vacuumSensArmEncoderCounter", 300, TIME);
    send("ConveyorBelt01", "conveyorActForward", true, TIME);
    send("ConveyorBelt01", "isExecuting", true, TIME);
    send("MultiProcessing01", "multiProcessingSensVacuumGripperAtOven", true, TIME);
    for (String signal : new String[] {"multiProcessingSensTurntablePosVacuum",
        "multiProcessingSensTurntablePosBelt", "multiProcessingSensTurntablePosSaw", "multiProcessingSensOven",
        "multiProcessingOvenLight", "multiProcessingCompressor"}) {
      send("MultiProcessing01", signal, true, TIME);
    }
    for (String signal : new String[] {"highbayActCantileverForward", "highbayActCantileverBackward",
        "highbayActUp", "highbayActDown", "highbayActConveyorForward", "highbayActConveyorBackward"}) {
      send("HighBay01", signal, true, TIME);
    }
    send("HighBay01", "highbaySensHorizontalEncoderCounter", 1200, TIME);
    send("HighBay01", "highbaySensVerticalEncoderCounter", 800, TIME);
  }

  private static List<MachineData> twins() {
    List<MachineData> twins = new ArrayList<>();
    for (MachineCatalog.MachineType type : MachineCatalog.MachineType.values()) {
      twins.addAll(TwinMapping.liveTwins(type));
    }
    return twins;
  }

  private static MachineData twin(String machine) {
    return twins().stream().filter(t -> t.getMachineName().equals(machine)).findFirst().orElseThrow();
  }

  private static List<MachineData> snapshotsOf(String machine) {
    MachineCatalog.MachineType type = MachineCatalog.typeOf(machine).orElseThrow();
    return TwinMapping.snapshotIds(type).stream()
        .sorted()
        .map(id -> TwinMapping.snapshot(type, id))
        .filter(s -> s.getMachineName().equals(machine))
        .collect(Collectors.toList());
  }

  private static int snapshotCount() {
    int count = 0;
    for (MachineCatalog.MachineType type : MachineCatalog.MachineType.values()) {
      count += TwinMapping.snapshotIds(type).size();
    }
    return count;
  }

  private void assertValues(String machine, MachineData data) {
    assertTrue(state.values(machine).sameAttributes(TwinMapping.valuesOf(data)), machine);
  }

  @Test
  void flushCarriesEveryAttributeToTheTwins() {
    setUpTwins();
    changeEveryAttribute();

    sync.flush();

    for (String machine : new String[] {
        "SortingLine01", "VacuumGripper01", "ConveyorBelt01", "MultiProcessing01", "HighBay01"}) {
      assertValues(machine, twin(machine));
      assertEquals(TwinMapping.stored(TIME), twin(machine).getTimestamp(), machine);
    }
    assertEquals(LocalDateTime.of(2025, 1, 1, 0, 0), twin("VacuumGripper02").getTimestamp());
    ftdt.SortingLineTwin sorting = (ftdt.SortingLineTwin) twin("SortingLine01");
    assertEquals(Colour.BLUE, sorting.getColorPresent());
    assertEquals(Branch.LEFT, sorting.getEjectedToBranch());
    assertEquals(GripperPosition.OVEN,
        ((ftdt.MultiProcessingTwin) twin("MultiProcessing01")).getGripperPosition());
    assertEquals(1200L, ((HighBayTwin) twin("HighBay01")).getHorizontal());
  }

  @Test
  void flushWritesOnlyTheAttributesThatDiffer() {
    setUpTwins();
    send("HighBay01", "highbayActUp", true, TIME);
    sync.flush();
    List<String> written = new ArrayList<>();
    ((HighBayTwin) twin("HighBay01")).addObserver(new HighBayTwinObserver() {
      @Override
      public void notifySetHorizontal(HighBayData data, Long before, Long after) {
        written.add("horizontal");
      }

      @Override
      public void notifySetCantileverUp(HighBayData data, Boolean before, Boolean after) {
        written.add("cantileverUp");
      }

      @Override
      public void notifySetState(MachineData data, MachineState before, MachineState after) {
        written.add("state");
      }

      @Override
      public void notifySetTimestamp(MachineData data, LocalDateTime before, LocalDateTime after) {
        written.add("timestamp");
      }
    });

    send("HighBay01", "highbaySensHorizontalEncoderCounter", 5, TIME.plusSeconds(1));
    sync.flush();
    sync.flush();

    assertEquals(List.of("horizontal", "timestamp"), written);
  }

  @Test
  void aThousandMessagesGiveAtMostOneSnapshotPerRound() {
    setUpTwins();
    for (int i = 1; i <= 1000; i++) {
      send("HighBay01", "highbaySensHorizontalEncoderCounter", i, TIME.plusNanos(i * 900_000L));
    }
    LocalDateTime before = TwinMapping.stored(LocalDateTime.now());

    sync.writeSnapshots();

    assertEquals(1, snapshotCount());
    HighBaySnapshot snapshot = (HighBaySnapshot) snapshotsOf("HighBay01").get(0);
    assertEquals(1000L, snapshot.getHorizontal());
    // stamped with the time of writing, not of the message
    assertFalse(snapshot.getTimestamp().isBefore(before));
  }

  @Test
  void snapshotsOnlyFollowChangedValues() {
    setUpTwins();
    sync.writeSnapshots();
    assertEquals(0, snapshotCount());
    // accepted, but only the timestamp changes
    send("HighBay01", "highbayActUp", false, TIME);
    sync.writeSnapshots();
    assertEquals(0, snapshotCount());

    send("HighBay01", "highbayActUp", true, TIME);
    sync.writeSnapshots();
    sync.writeSnapshots();
    send("HighBay01", "highbayActUp", true, TIME.plusSeconds(5));
    sync.writeSnapshots();

    assertEquals(1, snapshotCount());
    assertEquals(1, sync.snapshotsStored());
  }

  @Test
  void snapshotsHoldAllValuesOfEveryType() {
    setUpTwins();
    changeEveryAttribute();

    sync.writeSnapshots();

    assertEquals(5, snapshotCount());
    for (String machine : new String[] {
        "SortingLine01", "VacuumGripper01", "ConveyorBelt01", "MultiProcessing01", "HighBay01"}) {
      assertValues(machine, snapshotsOf(machine).get(0));
    }
  }

  @Test
  void resumesStateAndTwinsFromTheLatestSnapshots() {
    setUpTwins();
    changeEveryAttribute();
    sync.writeSnapshots();
    send("VacuumGripper02", "vacuumSensArmEncoderCounter", 150, TIME);
    sync.writeSnapshots();
    send("HighBay01", "highbaySensHorizontalEncoderCounter", 42, TIME);
    sync.writeSnapshots();
    // newer values that reached the twin but no snapshot
    send("HighBay01", "highbaySensHorizontalEncoderCounter", 43, TIME);
    sync.flush();
    TwinState before = state;
    int stored = snapshotCount();

    restart();
    sync.start();

    assertEquals(1, ingestionStarts);
    for (String machine : MachineCatalog.machineNames()) {
      MachineData latest = snapshotsOf(machine).get(snapshotsOf(machine).size() - 1);
      assertValues(machine, twin(machine));
      assertValues(machine, latest);
      assertEquals(latest.getTimestamp(), twin(machine).getTimestamp(), machine);
      assertEquals(latest.getTimestamp(), state.values(machine).getTimestamp(), machine);
    }
    assertEquals(42L, ((HighBayTwin) twin("HighBay01")).getHorizontal());
    assertEquals(before.values("VacuumGripper01").getState(), state.values("VacuumGripper01").getState());
    sync.writeSnapshots();
    assertEquals(stored, snapshotCount());
  }

  @Test
  void aMachineWithoutSnapshotKeepsItsTwin() {
    setUpTwins();
    ((HighBayTwin) twin("HighBay01")).setHorizontal(9L);

    sync.resume();

    assertEquals(9L, ((HighBayTwin) twin("HighBay01")).getHorizontal());
  }

  private static List<ActivitySample> samplesOf(String machine) {
    return FtdtManager.getActivitySampleList().stream()
        .filter(s -> s.getMachineName().equals(machine))
        .sorted(Comparator.comparingLong(ActivitySample::getGemId))
        .collect(Collectors.toList());
  }

  @Test
  void keepsTheNewest60SamplesPerMachine() {
    setUpTwins();
    for (int i = 0; i < 40; i++) {
      sync.sampleActivity();
    }
    send("HighBay01", "isExecuting", true, TIME);
    for (int i = 0; i < 30; i++) {
      sync.sampleActivity();
    }

    for (String machine : MachineCatalog.machineNames()) {
      assertEquals(60, samplesOf(machine).size(), machine);
    }
    List<ActivitySample> bay = samplesOf("HighBay01");
    assertFalse(bay.get(29).isRunning());
    assertTrue(bay.get(30).isRunning());
    assertTrue(bay.get(59).isRunning());

    // the limit also holds across a restart
    restart();
    sync.resume();
    sync.sampleActivity();

    assertEquals(360, FtdtManager.getActivitySampleList().size());
    assertFalse(samplesOf("HighBay01").get(59).isRunning());
  }

  @Test
  void leavesTheSamplesOfASimulationAlone() {
    setUpTwins();
    for (int i = 0; i < 70; i++) {
      FtdtManager.activitySampleBuilder()
          .machineName("HighBay01").timestamp(TIME).running(true).simulated(true).build().orElseThrow();
    }

    restart();
    sync.resume();
    for (int i = 0; i < 61; i++) {
      sync.sampleActivity();
    }

    List<ActivitySample> bay = samplesOf("HighBay01");
    assertEquals(70, bay.stream().filter(ActivitySample::isSimulated).count());
    assertEquals(60, bay.stream().filter(s -> !s.isSimulated()).count());
  }

  @Test
  void periodicWorkWaitsForTheStartAndLogsFailures() {
    getBackend().activate();
    restart();
    List<String> log = new ArrayList<>();
    Logger logger = Logger.getLogger(LiveTwinSync.class.getName());
    Handler handler = new Handler() {
      @Override
      public void publish(LogRecord record) {
        log.add(record.getMessage());
      }

      @Override
      public void flush() {
      }

      @Override
      public void close() {
      }
    };
    logger.addHandler(handler);
    try {
      List<String> runs = new ArrayList<>();
      sync.guarded("do early work", () -> runs.add("early"));
      sync.start();
      sync.guarded("do failing work", () -> {
        throw new IllegalStateException("boom");
      });
      sync.guarded("do later work", () -> runs.add("later"));
      // without live twins a changed machine cannot be written; the change is not lost
      send("HighBay01", "isExecuting", true, TIME);
      sync.flush();

      assertEquals(List.of("later"), runs);
      assertTrue(log.contains("Could not do failing work"), log.toString());
      assertTrue(log.contains("Could not update the live twin HighBay01"), log.toString());
      assertTrue(state.takeChanged("HighBay01").isPresent());
      sync.logTick();
      assertTrue(log.contains("Snapshots stored since start: 0"), log.toString());
    } finally {
      logger.removeHandler(handler);
    }
  }
}
