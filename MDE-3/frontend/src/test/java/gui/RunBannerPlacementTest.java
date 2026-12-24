package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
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

/**
 * The banner appears on every page because every page is wrapped in NavContainer, which contains
 * the banner (SRS SIM-7: "every view shall show that a run is active"). Checked on the sources,
 * because the rendered tree is not available to JVM tests.
 */
class RunBannerPlacementTest {

  private static Path guiRoot() {
    Path p = Paths.get("src", "main", "gui", "gui");
    return Files.exists(p) ? p : Paths.get("frontend", "src", "main", "gui", "gui");
  }

  private static String read(Path p) throws IOException {
    return new String(Files.readAllBytes(p), StandardCharsets.UTF_8);
  }

  @Test
  void theNavigationContainerContainsTheBanner() throws IOException {
    String nav = read(guiRoot().resolve("navigation").resolve("NavContainer.gui"));
    assertTrue(nav.contains("@RunBanner(") || nav.contains("runBanner@RunBanner("),
        "NavContainer must show the run banner");
    assertTrue(nav.contains("import gui.RunBanner;"));
    assertTrue(nav.contains("RunBanner(simulationService = simulationService)"),
        "the banner gets the singleton from the page instead of loading it on its own");
  }

  @Test
  void everyPagePassesTheSingletonOnToTheNavigationContainer() throws IOException {
    // components that load the singleton on their own race and can end up with a stale copy
    try (Stream<Path> files = Files.walk(guiRoot())) {
      for (Path f : (Iterable<Path>) files.filter(x -> x.toString().endsWith(".gui"))::iterator) {
        String text = read(f);
        if (text.contains("@NavContainer(")) {
          assertTrue(text.contains("@NavContainer(simulationService = simulationService"),
              f.getFileName() + " must pass the singleton to NavContainer");
          assertTrue(text.contains("SimulationService simulationService"),
              f.getFileName() + " must declare the singleton parameter");
        }
      }
    }
  }

  @Test
  void everyPageIsWrappedInTheNavigationContainer() throws IOException {
    List<String> pages = new ArrayList<>();
    List<String> missing = new ArrayList<>();
    try (Stream<Path> files = Files.walk(guiRoot())) {
      for (Path f : (Iterable<Path>) files.filter(x -> x.toString().endsWith(".gui"))::iterator) {
        String text = read(f);
        if (text.contains("\npage ") || text.startsWith("page ")) {
          pages.add(f.getFileName().toString());
          if (!text.contains("@NavContainer(")) {
            missing.add(f.getFileName().toString());
          }
        }
      }
    }
    assertTrue(pages.contains("Monitoring.gui"));
    assertTrue(pages.contains("Simulation.gui"));
    assertEquals(new ArrayList<String>(), missing, "pages without the banner: " + missing);
  }

  @Test
  void theSimulationPageShowsTheProgressBlockInFullSize() throws IOException {
    String sim = read(guiRoot().resolve("Simulation.gui"));
    assertTrue(sim.contains("pageProgress@RunProgress(simulationService = simulationService)"));
    String scss = read(guiRoot().resolve("Simulation.scss"));
    assertTrue(scss.contains(".pageProgress"), "full-size rules by instance name");
    String banner = read(guiRoot().resolve("RunBanner.gui"));
    assertTrue(banner.contains("bannerProgress@RunProgress(simulationService = simulationService)"));
    assertFalse(banner.contains("pageProgress"));
  }
}
