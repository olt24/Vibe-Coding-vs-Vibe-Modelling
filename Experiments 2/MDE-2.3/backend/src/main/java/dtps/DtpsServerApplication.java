package dtps;

import dtps.ingest.IngestionPipeline;
import dtps.ingest.LineMqttService;
import dtps.ingest.MqttSettings;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.runs.SimulationRuns;
import dtps.schedules.MaintenanceTransfer;
import dtps.schedules.ScheduleService;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;
import org.springframework.core.env.Environment;

import java.io.IOException;
import java.time.Clock;
import java.util.Random;

@SpringBootApplication(
    // MontiGem has its own data management
    exclude = {DataSourceAutoConfiguration.class, HibernateJpaAutoConfiguration.class},
    scanBasePackages = {"umlp.backendrte.service.websocket", "umlp.backendrte.service.rest", "dtps.service"}
)
public class DtpsServerApplication extends DtpsServerApplicationTOP {

  @Value("${dtps.machines.config:classpath:machines.json}")
  private String machinesConfigLocation;

  @Autowired
  private Environment environment;

  private LineMqttService lineMqttService;
  private DomainWriter domainWriter;
  private SimulationRuns simulationRuns;

  public static void main(String[] args) {
    SpringApplication.run(DtpsServerApplication.class, args);
  }

  @PostConstruct
  @Override
  public void init() throws IOException {
    super.init();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load(machinesConfigLocation), new Random());
    domainWriter = new DomainWriter();
    startRuns();
    // looks up the domain objects here, so that the ingestion thread never reads them
    MonitoringService monitoring = MonitoringService.create(domainWriter, Clock.systemDefaultZone());
    startSchedules(monitoring);
    startIngestion(monitoring);
  }

  @PreDestroy
  public void stopBackgroundWork() {
    if (simulationRuns != null) {
      simulationRuns.close();
    }
    if (lineMqttService != null) {
      lineMqttService.stop();
    }
    if (domainWriter != null) {
      domainWriter.close();
    }
  }

  /** Makes runs available to the commands and writes their progress regularly. */
  private void startRuns() {
    simulationRuns = new SimulationRuns(domainWriter, Clock.systemDefaultZone(), new Random());
    SimulationRuns.install(simulationRuns);
    domainWriter.repeat(SimulationRuns.PUBLISH_PAUSE_MILLIS, simulationRuns::publishAll);
  }

  /** Makes the schedules available to the commands and transfers their maintenance dates (SCH-8). */
  private void startSchedules(MonitoringService monitoring) {
    MaintenanceTransfer transfer = new MaintenanceTransfer(domainWriter, Clock.systemDefaultZone(),
        monitoring::recomputeHealthScore);
    ScheduleService.install(new ScheduleService(transfer::request));
    transfer.repeatOn(domainWriter);
  }

  /** Connects to the broker in the background; the start does not wait for it. */
  private void startIngestion(MonitoringService monitoring) {
    IngestionPipeline pipeline = new IngestionPipeline(monitoring.machineTopics(), monitoring::accept);
    monitoring.start(domainWriter, pipeline::queueLength);
    lineMqttService = new LineMqttService(MqttSettings.from(environment::getProperty), pipeline);
    lineMqttService.start();
  }
}
