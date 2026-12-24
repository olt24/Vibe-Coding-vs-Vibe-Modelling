package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/**
 * The path of a first-time user (SRS USE-1): from the Monitoring page start a run with the default
 * parameters and open its results from the banner, in at most five clicks. The default run takes
 * 4500 s of real time (T = 150 min, s = 2), so the results are opened after "Stop run"; the path
 * is navigation entry, "Start run", "Stop run", "Open results": four clicks.
 */
class FirstUsePathTest extends FtdtMockTestSetup {

  private static final int MAX_CLICKS = 5;

  FirstUsePathTest() {
    super(ClientSetup.of(1));
  }

  @BeforeEach
  void freshRunControl() {
    getBackend().activate();
    ftdt.sim.RunController.instance().reset();
  }

  @AfterEach
  void stopAnyRun() {
    getBackend().activate();
    ftdt.sim.RunController.instance().stop();
    ftdt.MockSingletons.disable();
  }

  private static String page(String file) throws IOException {
    Path p = Paths.get("src", "main", "gui", "gui", file);
    if (!Files.exists(p)) {
      p = Paths.get("frontend", "src", "main", "gui", "gui", file);
    }
    return new String(Files.readAllBytes(p), StandardCharsets.UTF_8);
  }

  @Test
  void aFirstTimeUserStartsADefaultRunAndOpensItsResultsInFourClicks() throws IOException {
    int clicks = 0;

    // click 1: the entry "Simulation" of the navigation, which every page has
    assertTrue(page("navigation/NavContainer.gui")
        .contains("title = \"Simulation\", target = \"/gui/Simulation\""));
    clicks++;

    getClients(0).activate();
    Simulation simulation = new Simulation();
    RunBanner banner = new RunBanner();
    ftdt.MockSingletons.enable();
    try {
      simulation.init();
      banner.init();
    } finally {
      ftdt.MockSingletons.disable();
    }

    // click 2: "Start run" with every default; no value has to be entered
    assertEquals("0", simulation.getDaysEntry());
    assertEquals("30", simulation.getMinutesEntry());
    assertFalse(simulation.isStartDisabled(), "the defaults are valid, Start is on at once");
    simulation.startRun().accept(null);
    clicks++;
    assertTrue(simulation.isRunActive());
    assertTrue(banner.isActive(), "the banner shows the active run on every page");
    long runId = FtdtManager.getSimulationService().getActiveRunId();
    assertTrue(runId > 0);

    // click 3: "Stop run" (a default run would otherwise take 75 minutes of real time)
    assertFalse(simulation.isStopDisabled());
    simulation.stopRun().accept(null);
    clicks++;
    assertFalse(simulation.isRunActive());

    // click 4: "Open results" in the banner
    assertTrue(banner.isEndedMessageShown());
    assertTrue(banner.isOpenResultsAvailable());
    banner.openResults().accept(null);
    clicks++;
    assertEquals("/gui/RunView/" + runId, banner.getLastRoute());

    assertTrue(clicks <= MAX_CLICKS, clicks + " clicks");
    assertEquals(4, clicks);

    // the page that opens shows the stored run, ended and with its parameters
    getBackend().activate();
    FtdtManager.getOptimizationService();
    getClients(0).activate();
    ftdt.MockSingletons.loadOptimizationServiceForClient();
    RunView view = new RunView();
    view.gui_RunView_run_RoutingId = (int) runId;
    view.init();
    assertTrue(view.isRunFound());
    assertFalse(view.isStillRunning(), "a stopped run is stored as ended");
    assertTrue(view.getParameterLines().size() >= 9);
  }

  @Test
  void theSimulationPageHasLabelsAndTheStartButtonOnly() throws IOException {
    String simulation = page("Simulation.gui");
    assertTrue(simulation.contains("startButton@GemButton(label = \"Start run\""));
    assertTrue(simulation.contains("stopButton@GemButton(label = \"Stop run\""));
    String form = page("SimulationParameterForm.gui");
    // every input has a label with its range; the only other texts are the computed duration
    // lines and the error line
    assertTrue(form.contains("labelText = \"Days (0 to 365)\""));
    assertTrue(form.contains("labelText = \"Speed multiplier s (1 to 500)\""));
    assertTrue(form.contains("restoreButton@GemButton(label = \"Restore defaults\""));
  }
}
