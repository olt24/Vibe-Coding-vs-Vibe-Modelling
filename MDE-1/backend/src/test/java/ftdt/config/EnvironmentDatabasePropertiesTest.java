/* (c) https://github.com/MontiCore/monticore */

package ftdt.config;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.InputStream;
import java.util.Map;
import java.util.Properties;
import org.junit.jupiter.api.Test;

class EnvironmentDatabasePropertiesTest {

  private static Properties load(Map<String, String> env) throws Exception {
    ClassLoader loader = new EnvironmentDatabaseProperties(
        EnvironmentDatabasePropertiesTest.class.getClassLoader(), env::get);
    Properties properties = new Properties();
    try (InputStream in = loader.getResourceAsStream("database.properties")) {
      properties.load(in);
    }
    return properties;
  }

  @Test
  void defaultsUseLocalH2FileDatabase() throws Exception {
    Properties properties = load(Map.of());
    assertEquals("jdbc:h2:file:./data/ftdt", properties.getProperty("database_url"));
    assertEquals("org.h2.Driver", properties.getProperty("jdbc_driver"));
  }

  @Test
  void environmentOverridesDefaults() throws Exception {
    Properties properties = load(Map.of("database_url", "jdbc:postgresql://db/ftdt", "password", "secret"));
    assertEquals("jdbc:postgresql://db/ftdt", properties.getProperty("database_url"));
    assertEquals("secret", properties.getProperty("password"));
    assertEquals("org.h2.Driver", properties.getProperty("jdbc_driver"));
  }
}
