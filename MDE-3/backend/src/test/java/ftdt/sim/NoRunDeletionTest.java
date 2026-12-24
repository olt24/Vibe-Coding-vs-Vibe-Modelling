package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;

/** SIM-9: FT-DT never deletes runs. No hand-written source may call a run deletion. */
class NoRunDeletionTest {

  // built from parts so that this file does not contain the words it searches for
  private static final String DEL = "delete";
  private static final String[] FORBIDDEN = {
      DEL + "SimulationRun", DEL + "SimulationParameters", DEL + "MachineResult"};

  private static Path root(String relative) {
    Path p = Paths.get("..", relative);
    return Files.exists(p) ? p : Paths.get(relative);
  }

  private static List<String> offences(Path dir) throws IOException {
    List<String> found = new ArrayList<>();
    if (!Files.exists(dir)) {
      return found;
    }
    try (Stream<Path> files = Files.walk(dir)) {
      for (Path f : (Iterable<Path>) files.filter(Files::isRegularFile)::iterator) {
        String name = f.getFileName().toString();
        if (!(name.endsWith(".java") || name.endsWith(".gui") || name.endsWith(".ts"))) {
          continue;
        }
        String text = new String(Files.readAllBytes(f), StandardCharsets.UTF_8);
        for (String word : FORBIDDEN) {
          if (text.contains(word)) {
            found.add(f + " contains " + word);
          }
        }
      }
    }
    return found;
  }

  @Test
  void noHandWrittenSourceDeletesRuns() throws IOException {
    List<String> all = new ArrayList<>();
    all.addAll(offences(root("backend/src/main")));
    all.addAll(offences(root("frontend/src/main")));
    assertEquals(0, all.size(), all.toString());
  }

  @Test
  void theScanFindsTheSourcesItChecks() {
    // guards against a wrong working directory making the scan vacuous
    assertTrue(Files.exists(root("backend/src/main/java/ftdt/sim/RunStore.java")));
    assertTrue(Files.exists(root("frontend/src/main")));
  }

  @Test
  void theScanDetectsADeletion() throws IOException {
    Path dir = Files.createTempDirectory("rundeletion");
    Path f = dir.resolve("Bad.java");
    Files.write(f, ("class Bad { void x() { FtdtManager." + DEL + "SimulationRun(1L); } }")
        .getBytes(StandardCharsets.UTF_8));
    try {
      assertEquals(1, offences(dir).size());
    } finally {
      Files.delete(f);
      Files.delete(dir);
    }
  }
}
