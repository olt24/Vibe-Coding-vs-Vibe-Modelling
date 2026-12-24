package ftdt;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Stream;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

/**
 * Source rules of the quality requirements: no hand-written SQL (SRS SEC-2, all persistence goes
 * through the generated managers) and no hard-coded credentials (SEC-3, configuration comes from
 * the environment or properties). Lines that are comments are not checked.
 */
class SourceRulesTest {

  private static final Pattern SQL = Pattern.compile(
      "jdbc|prepareStatement|createStatement|\\bResultSet\\b|DriverManager", Pattern.CASE_INSENSITIVE);
  private static final Pattern CREDENTIALS = Pattern.compile(
      "passw(or)?d|secret|api[_-]?key", Pattern.CASE_INSENSITIVE);

  /** The backend sources, found from the working directory of the test. */
  private static Path backendSources() {
    Path p = Paths.get("src", "main", "java");
    if (!Files.isDirectory(p)) {
      p = Paths.get("backend", "src", "main", "java");
    }
    return p;
  }

  /** The "file:line: text" of every non-comment line that matches the pattern. */
  static List<String> violations(Path root, Pattern pattern) throws IOException {
    List<String> found = new ArrayList<>();
    try (Stream<Path> files = Files.walk(root)) {
      for (Path file : (Iterable<Path>) files.filter(f -> f.toString().endsWith(".java"))::iterator) {
        List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
        for (int i = 0; i < lines.size(); i++) {
          String line = lines.get(i).trim();
          boolean comment = line.startsWith("//") || line.startsWith("*") || line.startsWith("/*");
          if (!comment && pattern.matcher(line).find()) {
            found.add(root.relativize(file) + ":" + (i + 1) + ": " + line);
          }
        }
      }
    }
    return found;
  }

  @Test
  void theBackendSourcesHaveNoHandWrittenSql() throws IOException {
    Path root = backendSources();
    assertTrue(Files.isDirectory(root), "backend sources not found: " + root.toAbsolutePath());
    assertEquals(new ArrayList<String>(), violations(root, SQL));
  }

  @Test
  void theBackendSourcesHaveNoHardCodedCredentials() throws IOException {
    assertEquals(new ArrayList<String>(), violations(backendSources(), CREDENTIALS));
  }

  @Test
  void theScannerFindsPlantedViolationsAndSkipsComments(@TempDir Path dir) throws IOException {
    Files.write(dir.resolve("Bad.java"), ("class Bad {\n"
        + "  // a connection.prepareStatement(\"x\") in a comment is fine\n"
        + "  void f(java.sql.Connection c) throws Exception { c.prepareStatement(\"select 1\"); }\n"
        + "  String password = \"admin\";\n"
        + "}\n").getBytes(StandardCharsets.UTF_8));
    assertEquals(1, violations(dir, SQL).size());
    assertEquals(1, violations(dir, CREDENTIALS).size());
    assertTrue(violations(dir, SQL).get(0).startsWith("Bad.java:3"));
  }
}
