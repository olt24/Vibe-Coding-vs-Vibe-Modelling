package ftdt.replay;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

/** Test helper: locates material/simple_process.csv from the module or the project directory. */
public final class RecordingPath {

  private RecordingPath() {
  }

  public static Path find() {
    Path p = Paths.get("..", "material", "simple_process.csv");
    return Files.exists(p) ? p : Paths.get("material", "simple_process.csv");
  }
}
