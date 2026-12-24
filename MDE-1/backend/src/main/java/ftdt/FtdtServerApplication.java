/* (c) https://github.com/MontiCore/monticore */

package ftdt;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import ftdt.config.EnvironmentDatabaseProperties;
import ftdt.service.LiveTwinInitializer;
import ftdt.service.OptimizationStore;
import ftdt.service.RunIndexLoader;
import ftdt.service.SingletonRunStatusSink;
import jakarta.annotation.PostConstruct;
import java.io.IOException;

// The data source and JPA auto-configurations are excluded in application.properties.
@SpringBootApplication(
    scanBasePackages={"umlp.backendrte.service.websocket", "umlp.backendrte.service.rest", "ftdt.service"}
)
public class FtdtServerApplication extends FtdtServerApplicationTOP {

  public static void main(String[] args) {
    SpringApplication.run(FtdtServerApplication.class, args);
  }

  @PostConstruct
  @Override
  public void init() throws IOException {
    // The database settings come from database.properties, overridden by the environment.
    Thread thread = Thread.currentThread();
    ClassLoader previous = thread.getContextClassLoader();
    thread.setContextClassLoader(new EnvironmentDatabaseProperties(previous));
    try {
      super.init();
    } finally {
      thread.setContextClassLoader(previous);
    }
    initEntities();
  }

  /** Creates the initial data: exactly one live twin per machine. */
  protected void initEntities() {
    LiveTwinInitializer.initialize();
    // packages of a run that was active when the application ended are not shown any more
    SingletonRunStatusSink sink = new SingletonRunStatusSink();
    sink.clearPackages();
    sink.initTwins(); // one simulated twin per machine, no samples of an earlier run
    sink.resetRunState(); // a run left active by a crash is not active any more
    ftdt.sim.RunStore.endInterruptedRuns();
    OptimizationStore.deleteAll(); // requests and suggestions of an earlier session
    RunIndexLoader.load(); // the stored runs for the optimizer
  }
}
