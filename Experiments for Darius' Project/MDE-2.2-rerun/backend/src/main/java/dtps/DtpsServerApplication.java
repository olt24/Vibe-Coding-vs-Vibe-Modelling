/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.mqtt.EventDispatcher;
import dtps.mqtt.LineMqttService;
import dtps.mqtt.MqttSettings;
import dtps.mqtt.SignalParser;
import dtps.runs.RunService;
import dtps.schedules.MaintenanceTransfer;
import jakarta.annotation.PostConstruct;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.env.Environment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.boot.autoconfigure.orm.jpa.HibernateJpaAutoConfiguration;

import java.io.IOException;
import java.time.Clock;
import java.util.HashSet;
import java.util.Random;
import java.util.Set;

@SpringBootApplication(
    exclude = {DataSourceAutoConfiguration.class, HibernateJpaAutoConfiguration.class},
    scanBasePackages = {"umlp.backendrte.service.websocket", "umlp.backendrte.service.rest", "dtps.service"}
)
public class DtpsServerApplication extends DtpsServerApplicationTOP {

  /** Health score value while no machine has known maintenance dates. */
  public static final int UNKNOWN_HEALTH_SCORE = -1;

  /** Location of the machine configuration: classpath:, file: or a path. */
  @Value("${dtps.machines.config:classpath:machines.json}")
  private String machinesConfig;

  @Autowired
  private Environment environment;

  private DomainWriter domainWriter;
  private EventDispatcher dispatcher;
  private LineMqttService mqtt;
  private RunService runs;
  private MonitoringService monitoring;
  private MaintenanceTransfer maintenance;

  public static void main(String[] args) {
    SpringApplication.run(DtpsServerApplication.class, args);
  }

  @PostConstruct
  @Override
  public void init() throws IOException {
    super.init();
    createInitialGlobalStats();
    MachineRegistry.register(MachineConfiguration.load(machinesConfig), new Random());
    domainWriter = DomainWriter.threaded();
    startIngestion();
    startRunService();
    startMaintenanceTransfer();
  }

  /** Makes the commands of the simulation service work. */
  private void startRunService() {
    runs = new RunService(domainWriter, new Random(), Clock.systemDefaultZone());
    runs.startPublishing();
    RunService.install(runs);
  }

  /** Brings maintenance dates to monitoring when schedules change, and periodically. */
  private void startMaintenanceTransfer() {
    maintenance = new MaintenanceTransfer(Clock.systemDefaultZone(), monitoring::recomputeHealthScore);
    maintenance.start(domainWriter, Constants.MAINTENANCE_APPLY_INTERVAL);
    MaintenanceTransfer.install(maintenance);
  }

  /** Connects to the broker of the line; returns at once, with or without a broker. */
  private void startIngestion() {
    MqttSettings settings = MqttSettings.of(
        environment.getProperty("dtps.mqtt.url", MqttSettings.DEFAULT_URL),
        environment.getProperty("dtps.mqtt.client-id", MqttSettings.DEFAULT_CLIENT_ID),
        environment.getProperty("dtps.mqtt.topic-filter", MqttSettings.DEFAULT_TOPIC_FILTER),
        environment.getProperty("dtps.mqtt.reconnect-interval-ms", Long.class,
            MqttSettings.DEFAULT_RECONNECT_INTERVAL_MS),
        environment.getProperty("dtps.mqtt.reconnect-max-attempts", Integer.class,
            MqttSettings.DEFAULT_RECONNECT_MAX_ATTEMPTS));
    Set<String> machineTopics = new HashSet<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      machineTopics.add(machine.getMqttTopic());
    }
    monitoring =
        new MonitoringService(domainWriter, Clock.systemDefaultZone(), () -> dispatcher.queueLength());
    monitoring.start();
    dispatcher = new EventDispatcher(monitoring::accept);
    mqtt = new LineMqttService(settings, new SignalParser(machineTopics), dispatcher::submit);
    mqtt.start();
  }

  @PreDestroy
  public void shutDown() {
    if (maintenance != null) {
      maintenance.close();
    }
    if (runs != null) {
      runs.close();
    }
    if (mqtt != null) {
      mqtt.stop();
    }
    if (dispatcher != null) {
      dispatcher.close();
    }
    if (domainWriter != null) {
      domainWriter.close();
    }
  }

  /** Creates the single GlobalStats instance, or returns it unchanged if it already exists. */
  public static GlobalStats createInitialGlobalStats() {
    for (GlobalStats existing : DtpsManager.getGlobalStatsList()) {
      return existing;
    }
    return DtpsManager.globalStatsBuilder()
        .healthScore(UNKNOWN_HEALTH_SCORE)
        .totalCo2Emissions(0.0)
        .totalEnergyConsumption(0.0)
        .build()
        .orElseThrow();
  }
}
