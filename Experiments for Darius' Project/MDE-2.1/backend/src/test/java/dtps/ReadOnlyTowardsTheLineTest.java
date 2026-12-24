/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** DTPS never publishes MQTT messages (CON-3), and never lets messages become commands. */
class ReadOnlyTowardsTheLineTest {

  /** MontiGem's connect() executes received messages as backend commands. */
  private static final List<String> FORBIDDEN =
      List.of("publishWith", ".publish(", "MqttSerializer", "super.connect(", "onMessage(");

  @Test
  void theBackendSourcesContainNoPublishCall() throws IOException {
    Path sources = Path.of("src", "main"); // tests run in the backend directory
    List<Path> files;
    try (Stream<Path> walk = Files.walk(sources)) {
      files = walk.filter(Files::isRegularFile).toList();
    }
    assertTrue(files.stream().anyMatch(f -> f.endsWith("LineMqttService.java")), "wrong directory");

    List<String> found = files.stream()
        .flatMap(file -> {
          String text = read(file);
          return FORBIDDEN.stream().filter(text::contains).map(word -> file + ": " + word);
        })
        .toList();

    assertEquals(List.of(), found);
  }

  private static String read(Path file) {
    try {
      return new String(Files.readAllBytes(file), StandardCharsets.UTF_8);
    } catch (IOException e) {
      throw new IllegalStateException(e);
    }
  }
}
