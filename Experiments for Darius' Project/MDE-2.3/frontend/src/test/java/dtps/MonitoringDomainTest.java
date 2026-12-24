package dtps;

import dtps.ingest.IngestionPipeline;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.replay.RecordedMessage;
import dtps.replay.RecordingReader;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Clock;
import java.time.LocalDate;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MonitoringDomainTest extends DtpsMockTestSetup {

  private static final String BELT = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/";

  private MonitoringService monitoring;
  private IngestionPipeline pipeline;

  MonitoringDomainTest() {
    super(ClientSetup.of(1));
  }

  /** Writes run directly on the test thread, so that results can be asserted at once. */
  private void startMonitoring() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    monitoring = MonitoringService.create(Runnable::run, Clock.systemDefaultZone());
    pipeline = new IngestionPipeline(monitoring.machineTopics(), monitoring::accept);
  }

  private void send(String topic, String payload) {
    pipeline.handle(topic, payload.getBytes(StandardCharsets.UTF_8), System.nanoTime());
  }

  private static MonitoringMachine machine(String displayName) {
    return MachineRegistry.inLineOrder().stream()
        .filter(m -> m.getDisplayName().equals(displayName)).findFirst().orElseThrow();
  }

  private static GlobalStats stats() {
    return DtpsManager.getGlobalStatsList().get(0);
  }

  @Test
  void unreadableExecutionThenRunningChangesOnlyTheBelt() {
    startMonitoring();

    send(BELT + "internal/isExecuting", "not json");
    assertEquals(MachineState.ERROR, machine("ConveyorBelt #1").getState());
    send(BELT + "internal/isExecuting", "{\"value\": true}");
    send("PLC/Island 1/PunchingMachine/PunchingMachine01/measurements/internal/isExecuting", "{\"value\": true}");

    getClients(0).activate();
    for (MonitoringMachine m : MachineRegistry.inLineOrder()) {
      assertEquals(m.getDisplayName().equals("ConveyorBelt #1") ? MachineState.RUNNING : MachineState.STOPPED,
          m.getState(), m.getDisplayName());
    }
  }

  @Test
  void attributesAndTotalsAreWrittenWithTheNextFlush() {
    startMonitoring();

    for (int i = 0; i < 100; i++) {
      send(BELT + "input/conveyorActForward", "{\"value\": true}");
    }
    MonitoringConveyorBelt belt = DtpsManager.getMonitoringConveyorBeltList().get(0);
    assertFalse(belt.isForward());
    assertEquals(0.0, stats().getTotalCo2Emissions());

    monitoring.flush();

    getClients(0).activate();
    assertTrue(DtpsManager.getMonitoringConveyorBeltList().get(0).isForward());
    assertEquals(80.0, stats().getTotalCo2Emissions(), 1e-9);
    assertEquals(0.1, stats().getTotalEnergyConsumption(), 1e-9);
  }

  @Test
  void healthScoreFollowsMaintenanceDatesAndStateChanges() {
    startMonitoring();
    assertEquals(-1, stats().getHealthScore());
    MonitoringMachine belt = machine("ConveyorBelt #1");
    belt.setLastMaintenance(LocalDate.now().minusDays(10).toString());
    belt.setMaintenanceDue(LocalDate.now().plusDays(20).toString());

    monitoring.recomputeHealthScore();
    assertEquals(67, stats().getHealthScore());
    send(BELT + "internal/isExecuting", "not json");

    getClients(0).activate();
    assertEquals(25, stats().getHealthScore());
  }

  @Test
  void onePassOfM1LeavesTheMachinesAsInTable71() throws IOException {
    startMonitoring();

    for (RecordedMessage message : RecordingReader.read(Path.of("..", "material", "simple_process.csv")).messages()) {
      pipeline.handle(message.topic(), message.payload(), System.nanoTime());
    }
    monitoring.flush();

    getClients(0).activate();
    List<MonitoringMachine> line = MachineRegistry.inLineOrder();
    for (MonitoringMachine m : line) {
      assertEquals(MachineState.INITIALIZED_IDLE, m.getState(), m.getDisplayName());
      assertEquals("Never", m.getLastMaintenance());
      assertEquals("Unknown", m.getMaintenanceDue());
    }
    MonitoringSortingLine sorting = (MonitoringSortingLine) line.get(0);
    assertFalse(sorting.isConveyorRunning() || sorting.isCompressorRunning() || sorting.isActRedEjector());
    assertGripper((MonitoringVacuumGripper) line.get(1), 296.47, 0, 0);
    MonitoringConveyorBelt belt = (MonitoringConveyorBelt) line.get(2);
    assertFalse(belt.isForward() || belt.isConveyorRunning());
    assertGripper((MonitoringVacuumGripper) line.get(3), 124.71, 54, 124);
    MonitoringMultiProcessing oven = (MonitoringMultiProcessing) line.get(4);
    assertTrue(oven.isSensOven());
    assertFalse(oven.isConveyorRunning() || oven.isActOvenInward() || oven.isOvenLight()
        || oven.isActGripperToOven() || oven.isSensTurntablePosVacuum() || oven.isActRotClockwise()
        || oven.isSensTurntablePosSaw() || oven.isActSaw() || oven.isConveyorForward() || oven.isCompressor());
    MonitoringHighBay bay = (MonitoringHighBay) line.get(5);
    assertFalse(bay.isActDown() || bay.isActUp() || bay.isActCantileverForward() || bay.isActCantileverBackward());
    assertEquals(41_000.00, stats().getTotalCo2Emissions(), 0.005);
    assertEquals(109.21, stats().getTotalEnergyConsumption(), 0.005);
    assertEquals(-1, stats().getHealthScore());
  }

  private static void assertGripper(MonitoringVacuumGripper gripper, double rotation, int height, int forward) {
    assertEquals(rotation, gripper.getRotation(), 0.005);
    assertEquals(height, gripper.getHeight());
    assertEquals(forward, gripper.getForward());
    assertFalse(gripper.isActVerticalUp() || gripper.isActVerticalDown() || gripper.isActRotRight()
        || gripper.isActRotLeft() || gripper.isActArmOut() || gripper.isActArmIn() || gripper.isCompressorOn()
        || gripper.isValve());
  }
}
