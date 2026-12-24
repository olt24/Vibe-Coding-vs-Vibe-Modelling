/* (c) https://github.com/MontiCore/monticore */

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
  void keepsDataInAnInMemoryH2Database() throws IOException {
    Properties database = load("/database.properties");

    assertEquals("org.h2.Driver", database.getProperty("jdbc_driver"));
    assertTrue(database.getProperty("database_url").startsWith("jdbc:h2:mem:"));
  }

  private static Properties load(String resource) throws IOException {
    try (InputStream in = ApplicationConfigurationTest.class.getResourceAsStream(resource)) {
      assertNotNull(in, "missing resource " + resource);
      Properties properties = new Properties();
      properties.load(in);
      return properties;
    }
  }
}
