package dtps;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ApplicationConfigurationTest {

  @Test
  void needsNoLogin() throws IOException {
    assertEquals("noAuth", load("/application.properties").getProperty("umlp.service.websocket.impl"));
  }

  @Test
  void usesAnInMemoryDatabase() throws IOException {
    assertTrue(load("/database.properties").getProperty("database_url").startsWith("jdbc:h2:mem:"));
  }

  private static Properties load(String resource) throws IOException {
    try (InputStream stream = ApplicationConfigurationTest.class.getResourceAsStream(resource)) {
      assertNotNull(stream, resource);
      Properties properties = new Properties();
      properties.load(stream);
      return properties;
    }
  }
}
