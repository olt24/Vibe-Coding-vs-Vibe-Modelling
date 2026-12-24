/* (c) https://github.com/MontiCore/monticore */

package dtps;

import de.se_rwth.commons.logging.Log;
import dtps.ingestion.LineMqttService;
import dtps.ingestion.MqttSettings;
import dtps.monitoring.MonitoringService;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;

import java.io.IOException;
import java.time.Clock;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

@SpringBootApplication(
    exclude={DataSourceAutoConfiguration.class, HibernateJpaAutoConfiguration.class},
    scanBasePackages={"umlp.backendrte.service.websocket", "umlp.backendrte.service.rest", "dtps.service"}
)
public class DtpsServerApplication extends DtpsServerApplicationTOP {

  /** Also the value when the application is created without Spring, as tests do. */
  @Value("${dtps.machines.config:classpath:machines.json}")
  protected String machinesConfig = "classpath:machines.json";

  // the connection settings (SRS ING-3, REL-2); their defaults stand in application.properties
  @Value("${dtps.mqtt.url}")
  private String mqttUrl;
  @Value("${dtps.mqtt.client-id}")
  private String mqttClientId;
  @Value("${dtps.mqtt.topic-filter}")
  private String mqttTopicFilter;
  @Value("${dtps.mqtt.reconnect-interval-ms}")
  private String mqttReconnectIntervalMs;
  @Value("${dtps.mqtt.reconnect-max-attempts}")
  private String mqttReconnectMaxAttempts;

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
    initEntities();
    SchedulingCommandHandling.install(true);
    startIngestion();
  }

  /**
   * Subscribes to the line's messages and lets the monitored machines follow them. Returns at
   * once, with or without a broker.
   */
  private void startIngestion() {
    MqttSettings settings = MqttSettings.parse(mqttUrl, mqttClientId, mqttTopicFilter,
        mqttReconnectIntervalMs, mqttReconnectMaxAttempts);
    domainWriter = new DomainWriter();
    // reads the machines now, before another thread changes anything
    MonitoringService monitoring =
        MonitoringService.forRegisteredMachines(domainWriter, Clock.systemDefaultZone());
    lineMqttService = new LineMqttService(settings, monitoring.machineTopics(), monitoring::accept);
    lineMqttService.start();
    monitoring.startTimers(lineMqttService::queueLength);

    // maintenance dates of the applied schedules go to the machines at saves and every 30 minutes
    MaintenanceTransfer transfer = new MaintenanceTransfer(Clock.systemDefaultZone(), monitoring::recomputeHealthScore);
    SchedulingCommandHandling.useTransfer(transfer);
    transfer.startPeriodic(domainWriter, DtpsConstants.MAINTENANCE_APPLY_INTERVAL_MS);

    simulationRuns = new SimulationRuns(domainWriter);
    simulationRuns.begin();
    SimulationRuns.install(simulationRuns);
  }

  @PreDestroy
  public void stopIngestion() {
    SchedulingCommandHandling.install(false);
    SchedulingCommandHandling.useTransfer(null);
    if (simulationRuns != null) {
      SimulationRuns.install(null);
      simulationRuns.close();
    }
    if (lineMqttService != null) {
      lineMqttService.stop();
    }
    if (domainWriter != null) {
      domainWriter.close();
    }
  }

  /**
   * Creates the data that exists from the start: the single GlobalStats instance, with an
   * unknown health score (-1), and the monitored machines of the configuration.
   */
  protected void initEntities() {
    // read first: an invalid configuration stops the start before anything is created
    MachineConfig config = MachineConfig.load(machinesConfig);

    DtpsManager.globalStatsBuilder()
        .healthScore(-1)
        .totalCo2Emissions(0.0)
        .totalEnergyConsumption(0.0)
        .build()
        .orElseThrow();

    MachineRegistry.register(config, new Random());

    List<MonitoringMachine> machines = MachineRegistry.inLineOrder();
    Log.info("Registered " + machines.size() + " machines from " + machinesConfig + ", in line order: "
        + machines.stream().map(MonitoringMachine::getDisplayName).collect(Collectors.joining(", ")),
        DtpsServerApplication.class.getSimpleName());
  }
}
