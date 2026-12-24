package ftdt;

import org.springframework.boot.SpringApplication;
import org.springframework.context.ConfigurableApplicationContext;
import umlp.backendrte.common.DatabaseAccessManager;

import java.io.ByteArrayInputStream;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.Map;

/**
 * The whole backend on an H2 file of its own, so that a test can stop it and start it again on the
 * same data. Close it after the test.
 */
public final class FileDatabaseBackend implements AutoCloseable {

  private static final Map<String, String> SETTINGS = Map.of(
      "PORT", "0",
      // nothing listens there: tests feed messages directly
      "MQTT_BROKER_URL", "tcp://localhost:1",
      "spring.shell.interactive.enabled", "false");

  private final Map<String, String> previous = new HashMap<>();
  private final ClassLoader originalLoader;
  private ConfigurableApplicationContext context;

  public FileDatabaseBackend(Path directory) {
    SETTINGS.forEach((name, value) -> previous.put(name, System.setProperty(name, value)));
    byte[] database = ("jdbc_driver=org.h2.Driver\n"
        + "database_url=jdbc:h2:file:" + directory.resolve("ftdt").toString().replace('\\', '/') + "\n"
        + "user=sa\npassword=\n").getBytes(StandardCharsets.UTF_8);
    originalLoader = Thread.currentThread().getContextClassLoader();
    // the runtime reads database.properties through the context class loader
    Thread.currentThread().setContextClassLoader(new ClassLoader(originalLoader) {
      @Override
      public InputStream getResourceAsStream(String name) {
        return name.equals("database.properties")
            ? new ByteArrayInputStream(database) : super.getResourceAsStream(name);
      }
    });
  }

  public ConfigurableApplicationContext start() {
    context = SpringApplication.run(FtdtServerApplication.class);
    return context;
  }

  public void stop() {
    if (context != null) {
      context.close();
      context = null;
      DatabaseAccessManager.closeConnection();
    }
  }

  @Override
  public void close() {
    stop();
    Thread.currentThread().setContextClassLoader(originalLoader);
    previous.forEach((name, value) -> {
      if (value == null) {
        System.clearProperty(name);
      } else {
        System.setProperty(name, value);
      }
    });
  }
}
