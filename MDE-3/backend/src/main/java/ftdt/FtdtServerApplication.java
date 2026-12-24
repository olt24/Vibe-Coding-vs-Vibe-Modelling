/* (c) https://github.com/MontiCore/monticore */

package ftdt;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import jakarta.annotation.PostConstruct;
import java.io.IOException;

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
    super.init();
    initEntities();
  }

  protected void initEntities() {
    // Exactly one live twin per machine (SRS Table 1.2), idempotent.
    ftdt.ingest.LiveTwinInitializer.ensureTwins();
  }
}
