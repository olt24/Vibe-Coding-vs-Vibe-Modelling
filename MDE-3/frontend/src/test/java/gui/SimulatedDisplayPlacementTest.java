package gui;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.junit.jupiter.api.Test;

/**
 * How the Monitoring page is wired to the simulated twins (SRS MON-5), checked on the sources
 * because the rendered tree is not available to JVM tests.
 */
class SimulatedDisplayPlacementTest {

  private static String read(String file) throws IOException {
    Path p = Paths.get("src", "main", "gui", "gui", file);
    if (!Files.exists(p)) {
      p = Paths.get("frontend", "src", "main", "gui", "gui", file);
    }
    return new String(Files.readAllBytes(p), StandardCharsets.UTF_8);
  }

  @Test
  void theMonitoringPageLoadsTheSimulatedTwinsAndSamples() throws IOException {
    String page = read("Monitoring.gui");
    assertTrue(page.contains("List<SimulatedTwin> simulatedTwins"));
    assertTrue(page.contains("List<SimulatedSample> simulatedSamples"));
  }

  @Test
  void theSourceLabelComesFromTheHelperAndIsNotFixed() throws IOException {
    String page = read("Monitoring.gui");
    assertTrue(page.contains("sourceLabel@GemText(value = getSourceLabel())"));
    assertFalse(page.contains("\"Source: Live\""), "the label must switch with the run");
  }

  @Test
  void theCardsAndTheSchematicStillUseTheStateHelpersThatSwitchTheSource() throws IOException {
    String page = read("Monitoring.gui");
    assertTrue(page.contains("getStateText(machine)"));
    assertTrue(page.contains("getSortingLine01State()"));
    assertTrue(page.contains("getHighBay01State()"));
    assertTrue(page.contains("getChartData(machine)"));
  }
}
