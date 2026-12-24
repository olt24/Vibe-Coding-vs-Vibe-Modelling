/* (c) https://github.com/MontiCore/monticore */

package ftdt.config;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;
import java.util.function.Function;

/**
 * Class loader that serves {@code database.properties} with environment overrides.
 *
 * <p>The generated database access reads that file from the classpath only. The file holds the
 * defaults for a local run; for every key in it, an environment variable of the same name
 * replaces the value. Nothing else is changed, so the resource is otherwise loaded as usual.
 */
@jsweet.lang.Erased
public class EnvironmentDatabaseProperties extends ClassLoader {

  public static final String RESOURCE = "database.properties";

  private final Function<String, String> environment;

  public EnvironmentDatabaseProperties(ClassLoader parent) {
    this(parent, System::getenv);
  }

  public EnvironmentDatabaseProperties(ClassLoader parent, Function<String, String> environment) {
    super(parent);
    this.environment = environment;
  }

  @Override
  public InputStream getResourceAsStream(String name) {
    InputStream original = super.getResourceAsStream(name);
    if (original == null || !RESOURCE.equals(name)) {
      return original;
    }
    try (InputStream in = original) {
      Properties properties = new Properties();
      properties.load(in);
      for (String key : properties.stringPropertyNames()) {
        String value = environment.apply(key);
        if (value != null && !value.isEmpty()) {
          properties.setProperty(key, value);
        }
      }
      ByteArrayOutputStream out = new ByteArrayOutputStream();
      properties.store(out, null);
      return new ByteArrayInputStream(out.toByteArray());
    } catch (IOException e) {
      throw new IllegalStateException("Cannot read " + RESOURCE, e);
    }
  }
}
