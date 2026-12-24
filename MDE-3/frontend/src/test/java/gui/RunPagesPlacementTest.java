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
 * How the run pages and the results offer are wired (SRS ANA-1, ANA-3, SIM-10), checked on the
 * sources because the rendered tree is not available to JVM tests.
 */
class RunPagesPlacementTest {

  private static String read(String file) throws IOException {
    Path p = Paths.get("src", "main", "gui", "gui", file);
    if (!Files.exists(p)) {
      p = Paths.get("frontend", "src", "main", "gui", "gui", file);
    }
    return new String(Files.readAllBytes(p), StandardCharsets.UTF_8);
  }

  @Test
  void theNavigationHasAnEntryForTheRunList() throws IOException {
    assertTrue(read("navigation/NavContainer.gui")
        .contains("title = \"Runs\", target = \"/gui/RunList\""));
  }

  @Test
  void theRunListOpensARunByRouteAndOffersShowMore() throws IOException {
    String page = read("RunList.gui");
    assertTrue(page.contains("runButton@GemButton(leftClick = openRun(r)"));
    assertFalse(page.contains("routerLink"), "GemButton ignores routerLink");
    assertTrue(page.contains("@guard(hasMore())"));
    assertTrue(page.contains("label = \"Show more\""));
    assertTrue(page.contains("@iterate(SimulationRun r : getRows())"));
    assertFalse(page.contains("@GemTable("), "a GemTable cannot take rows after it was drawn");
  }

  @Test
  void theNavigationAndTheListLeadToTheComparison() throws IOException {
    assertTrue(read("navigation/NavContainer.gui")
        .contains("title = \"Compare\", target = \"/gui/RunCompare\""));
    String list = read("RunList.gui");
    assertTrue(list.contains("compareButton@GemButton(label = \"Compare runs\", leftClick = openCompare())"));
    String page = read("RunCompare.gui");
    assertTrue(page.contains("@iterate(SimulationRun r : getColumns())"));
    assertTrue(page.contains("@guard(hasColumns())"));
    assertTrue(page.contains("noRunsText@GemText(value = getEmptyText())"));
    assertFalse(page.contains("routerLink"), "GemButton ignores routerLink");
    assertFalse(page.contains("@GemTable("));
  }

  @Test
  void theRunViewOffersTheSuggestionsAndTheHandOver() throws IOException {
    String page = read("RunView.gui");
    assertTrue(page.contains("keepGInput@GemCheckBoxInput(labelText = \"keep g fixed\", checked = keepG)"));
    assertTrue(page.contains("keepHighBay01Input@GemCheckBoxInput(labelText = \"keep m of HighBay01 fixed\""));
    assertTrue(page.contains("suggestButton@GemButton(label = \"Suggest parameters\", leftClick = requestSuggestions())"));
    assertTrue(page.contains("goalButton2@GemButton(label = \"Least energy per package\""));
    assertTrue(page.contains("@guard(hasSuggestions())"));
    assertTrue(page.contains("useButton@GemButton(label = \"Use these values\", leftClick = useValues())"));
    assertFalse(page.contains("routerLink"), "GemButton ignores routerLink");
    String hand = read("SimulationFromSuggestion.gui");
    assertTrue(hand.contains("page SimulationFromSuggestion(SimulationService simulationService, Suggestion suggestion"));
    assertTrue(hand.contains("parameterForm@SimulationParameterForm(daysEntry = daysEntry"));
    assertTrue(hand.contains("startButton@GemButton(label = \"Start run\""));
    assertTrue(hand.contains("@NavContainer(simulationService = simulationService"));
  }

  @Test
  void theRunViewShowsRunNotFoundThroughAGuardOnTheLoadedRun() throws IOException {
    String page = read("RunView.gui");
    assertTrue(page.contains("@guard(isRunFound())"));
    assertTrue(page.contains("notFoundText@GemText(value = \"Run not found\")"));
    assertTrue(page.contains("@guard(isStillRunning())"));
  }

  @Test
  void theBannerHasTheResultsButtonAndTheOneTimeDialog() throws IOException {
    String banner = read("RunBanner.gui");
    assertTrue(banner.contains("label = \"Open results\", leftClick = openResults()"));
    assertTrue(banner.contains("leftClick = openResultsFromDialog()"));
    assertFalse(banner.contains("routerLink"), "GemButton ignores routerLink");
    assertTrue(banner.contains("resultsDialog@GemDialog(isOpen = resultsDialogOpen"));
    assertTrue(banner.contains("?boolean resultsDialogOpen"));
    assertTrue(banner.contains("label = \"Not now\""));
  }

  @Test
  void everyPageStillPassesTheSingletonToTheNavigationContainer() throws IOException {
    for (String file : new String[] {"RunList.gui", "RunView.gui", "RunCompare.gui"}) {
      String page = read(file);
      assertTrue(page.contains("@NavContainer(simulationService = simulationService"), file);
      assertTrue(page.contains("SimulationService simulationService"), file);
    }
  }
}
