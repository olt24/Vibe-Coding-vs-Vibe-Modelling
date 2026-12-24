package dtps;

import dtps.ingest.IngestionPipeline;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.test_infrastructure.DtpsSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The mock setup replaces the persistence layer; this runs the monitoring writes against H2. */
class MonitoringDatabaseTest extends DtpsSQLDBTestSetup {

  private static final String GRIPPER = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/";

  MonitoringDatabaseTest() {
    super(ClientSetup.of(1));
  }

  @Test
  void statesAttributesAndTotalsReachTheDatabaseAndTheClient() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    MonitoringService monitoring = MonitoringService.create(Runnable::run, Clock.systemDefaultZone());
    IngestionPipeline pipeline = new IngestionPipeline(monitoring.machineTopics(), monitoring::accept);

    send(pipeline, GRIPPER + "isExecuting", "{\"value\": true}");
    for (int i = 0; i < 99; i++) {
      send(pipeline, GRIPPER + "vacuumSensVerticalEncoderCounter", "{\"value\": 810}");
    }
    monitoring.flush();

    getClients(0).activate();
    MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) MachineRegistry.inLineOrder().get(1);
    assertEquals(MachineState.RUNNING, gripper.getState());
    assertEquals(54, gripper.getHeight());
    assertEquals(120.0, DtpsManager.getGlobalStatsList().get(0).getTotalCo2Emissions(), 1e-9);
  }

  private static void send(IngestionPipeline pipeline, String topic, String payload) {
    pipeline.handle(topic, payload.getBytes(StandardCharsets.UTF_8), System.nanoTime());
  }
}
