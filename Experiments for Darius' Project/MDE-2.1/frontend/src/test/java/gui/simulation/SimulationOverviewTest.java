/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimPackageOrder;
import dtps.Simulation;
import dtps.SimulationCommands;
import dtps.SimulationState;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.SimulationConfigFile;
import gui.logic.SimulationList;
import gui.logic.TestJson;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The simulation overview as a simulated client sees it: the form's state and refusals, what
 * a start sends, and the order of the list. Angular is not involved: layout and redrawing are
 * checked in a browser.
 */
class SimulationOverviewTest extends DtpsMockTestSetup {

  /** What the page asked the backend for: one line per start. */
  private final List<String> starts = new ArrayList<>();

  SimulationOverviewTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void stopEverything() {
    SimulationCommands.install(null);
  }

  /** The backend takes commands as it does when running; the page is open on the client. */
  private SimulationOverview openOverview() {
    getBackend().activate();
    SimulationCommands.install(new SimulationCommands.Handler() {
      @Override
      public boolean start(String name, int speed, boolean all, String keys, int errorPercent, int nonRecoverable,
                           int retries, int recoverySec, int red, int blue, String order, int seed, boolean verbose) {
        starts.add(name + "|" + speed + "|" + all + "|" + keys + "|" + errorPercent + "|" + nonRecoverable + "|"
            + retries + "|" + recoverySec + "|" + red + "|" + blue + "|" + order + "|" + seed + "|" + verbose);
        return true;
      }

      @Override
      public boolean stop(long simulationGemId) {
        return false;
      }

      @Override
      public boolean restart(long simulationGemId) {
        return false;
      }
    });
    getClients(0).activate();
    return page();
  }

  private SimulationOverview page() {
    SimulationOverview page = new SimulationOverview();
    page.setSimulations(DtpsManager.getSimulationList());
    page.init();
    return page;
  }

  private int runCount() {
    getBackend().activate();
    int count = DtpsManager.getSimulationList().size();
    getClients(0).activate();
    return count;
  }

  private static SimConfig config() {
    return DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0).nonRecoverableErrorChance(0.0)
        .maxRetriesPerPackage(2).errorRecoveryTimeMs(10_000L).randomSeed(1).redPackagesCount(1)
        .bluePackagesCount(1).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false).processName("")
        .build().orElseThrow();
  }

  private void addRun(String name, SimulationState state, String startTime) {
    getBackend().activate();
    Simulation run = DtpsManager.simulationBuilder().simulationId("0").name(name).state(state)
        .failureReason("").fullSimulation(true).machineKeys("").startTime(startTime).duration(0)
        .totalConsumption(0).avgConsumption(0).countMachines(0).config(config()).build().orElseThrow();
    run.setSimulationId(String.valueOf(run.getGemId())); // as the backend does
    getClients(0).activate();
  }

  private static List<String> names(List<Simulation> runs) {
    List<String> names = new ArrayList<>();
    for (Simulation run : runs) {
      names.add(run.getName());
    }
    return names;
  }

  @Test
  void theFormStartsFromTheDefaultsOfTable33() {
    SimulationOverview page = openOverview();

    assertEquals("Simulation 1", page.getNameEntry());
    assertEquals("1", page.getSpeedEntry());
    assertFalse(page.isFullRun());
    assertFalse(page.isUseSortingLine() || page.isUseVacuumGripper1() || page.isUseConveyorBelt()
        || page.isUseVacuumGripper2() || page.isUseMultiProcessing() || page.isUseHighBay(), "no machine selected");
    assertEquals("0", page.getErrorChanceEntry());
    assertEquals("0", page.getNonRecoverableEntry());
    assertEquals("2", page.getRetriesEntry());
    assertEquals("10", page.getRecoveryEntry());
    assertEquals("1", page.getRedEntry());
    assertEquals("1", page.getBlueEntry());
    assertEquals("COLOR_SORTED", page.getOrderEntry());
    assertEquals("0", page.getSeedEntry());
    assertFalse(page.isVerboseLog());
    assertEquals(List.of(), page.getProblemLines());
    assertEquals(13, page.getSpeedOptions().size());
    assertEquals(2, page.getOrderOptions().size());
  }

  @Test
  void theDefaultNameCountsTheRunsWhileItIsUntouched() {
    addRun("a", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    addRun("b", SimulationState.FINISHED, "2026-12-01T10:00:01.000");
    SimulationOverview page = openOverview();
    page.setSimulations(DtpsManager.getSimulationList());
    assertEquals("Simulation 3", page.getNameEntry());

    page.nameEdited().accept(null);
    page.setNameEntry("mine");
    addRun("c", SimulationState.FINISHED, "2026-12-01T10:00:02.000");
    page.setSimulations(DtpsManager.getSimulationList());
    assertEquals("mine", page.getNameEntry(), "an edited name stays");
  }

  @Test
  void aBlankNameIsRefusedAndNothingIsCreated() {
    SimulationOverview page = openOverview();
    page.setUseHighBay(true);
    page.setNameEntry("   ");
    page.startRun().accept(null);

    assertEquals(1, page.getProblemLines().size());
    assertTrue(page.getProblemLines().get(0).contains("name is blank"));
    assertEquals(List.of(), starts);
  }

  @Test
  void noWorkpieceAnErrorChanceAbove100AndAPartialRunWithoutAMachineAreRefused() {
    SimulationOverview page = openOverview();
    page.setUseHighBay(true);
    page.setRedEntry("0");
    page.setBlueEntry("0");
    page.startRun().accept(null);
    assertTrue(page.getProblemLines().get(0).contains("No workpiece"), "" + page.getProblemLines());

    page.setRedEntry("1");
    page.setErrorChanceEntry("101");
    page.startRun().accept(null);
    assertEquals(1, page.getProblemLines().size());
    assertTrue(page.getProblemLines().get(0).contains("above 100 %"), "" + page.getProblemLines());

    page.setErrorChanceEntry("0");
    page.setUseHighBay(false);
    page.startRun().accept(null);
    assertEquals(1, page.getProblemLines().size());
    assertTrue(page.getProblemLines().get(0).contains("at least one machine"), "" + page.getProblemLines());

    assertEquals(List.of(), starts, "no refusal sent a start");
  }

  @Test
  void aCleanFullFormSendsTheEnteredValuesAndTheNameCountsOnAgain() {
    SimulationOverview page = openOverview();
    page.setNameEntry("AC-5");
    page.setSpeedEntry("10000");
    page.setFullRun(true);
    page.setErrorChanceEntry("30");
    page.setNonRecoverableEntry("10");
    page.setRetriesEntry("3");
    page.setRecoveryEntry("5");
    page.setRedEntry("2");
    page.setBlueEntry("1");
    page.setOrderEntry("RANDOM");
    page.setSeedEntry("42");
    page.nameEdited().accept(null);
    page.startRun().accept(null);

    assertEquals(List.of(), page.getProblemLines());
    assertEquals(List.of("AC-5|10000|true||30|10|3|5|2|1|RANDOM|42|false"), starts);
    assertEquals("Simulation 1", page.getNameEntry(), "an untouched name follows the number of runs again");
  }

  // ---- the estimate (SIM-2, MOD-9, AC-11)

  @Test
  void theFormOpensWithoutAnEstimateAndSaysSo() {
    SimulationOverview page = openOverview();

    assertEquals("", page.getEstimatePlantText());
    assertEquals("", page.getEstimateRealText());
    assertEquals("", page.getEstimateFlagText());
    assertTrue(page.getEstimateNoteText().contains("No estimate"));
  }

  @Test
  void ac11AFullRunWithTheDefaultsShows89SecondsPlantAnd89SecondsReal() {
    SimulationOverview page = openOverview();

    page.setFullRun(true);

    assertEquals("Estimated plant time: 89 s", page.getEstimatePlantText());
    assertEquals("Estimated real time: 89 s", page.getEstimateRealText());
    assertEquals("", page.getEstimateFlagText());
    assertEquals("", page.getEstimateNoteText());
  }

  @Test
  void ac11ThePartialMultiProcessingRunShows420SecondsPlantAnd4Point2SecondsReal() {
    SimulationOverview page = openOverview();
    page.setFullRun(true);
    assertEquals("Estimated plant time: 89 s", page.getEstimatePlantText());

    page.setFullRun(false);
    page.setUseMultiProcessing(true);
    page.setRedEntry("10");
    page.setBlueEntry("10");
    page.setOrderEntry("RANDOM");
    page.setErrorChanceEntry("10");
    page.setRecoveryEntry("10");
    page.setSpeedEntry("100");

    assertEquals("Estimated plant time: 420 s", page.getEstimatePlantText());
    assertEquals("Estimated real time: 4.2 s", page.getEstimateRealText());
    assertEquals("", page.getEstimateFlagText());
  }

  @Test
  void theEstimateFollowsEveryValueItDependsOn() {
    SimulationOverview page = openOverview();
    page.setUseHighBay(true);
    assertEquals("Estimated plant time: 20 s", page.getEstimatePlantText(), "2 x 10,000 ms");

    page.setSpeedEntry("10");
    assertEquals("Estimated real time: 2 s", page.getEstimateRealText());
    page.setUseConveyorBelt(true);
    assertEquals("Estimated plant time: 20 s", page.getEstimatePlantText(), "the largest cycle is still highBay's");
    page.setUseHighBay(false);
    assertEquals("Estimated plant time: 8 s", page.getEstimatePlantText());
    page.setBlueEntry("0");
    assertEquals("Estimated plant time: 4 s", page.getEstimatePlantText());
    page.setErrorChanceEntry("100");
    page.setRecoveryEntry("1");
    assertEquals("Estimated plant time: 7 s", page.getEstimatePlantText(), "4,000 + 3 transitions x 1,000 ms");
    page.setFullRun(true);
    assertEquals("Estimated plant time: 80.5 s", page.getEstimatePlantText(), "44,000 + 500 + 36 x 1,000 ms");
  }

  @Test
  void aRealTimeAboveTenMinutesIsFlaggedAndExactlyTenIsNot() {
    SimulationOverview page = openOverview();
    page.setUseHighBay(true);
    page.setBlueEntry("0");
    page.setErrorChanceEntry("1");
    page.setRecoveryEntry("7375");
    assertEquals("Estimated real time: 600 s", page.getEstimateRealText());
    assertEquals("", page.getEstimateFlagText(), "exactly 10 minutes");

    page.setRecoveryEntry("7376");

    assertEquals("Estimated real time: 600.08 s", page.getEstimateRealText());
    assertEquals("The estimated real time is above 10 min.", page.getEstimateFlagText());
    page.setSpeedEntry("2");
    assertEquals("", page.getEstimateFlagText(), "a higher speed brings it below");
  }

  @Test
  void withoutAWorkpieceOrAMachineNoTimesAreShownAndNoFlag() {
    SimulationOverview page = openOverview();
    page.setFullRun(true);
    page.setRedEntry("0");
    page.setBlueEntry("0");

    assertEquals("", page.getEstimatePlantText());
    assertEquals("", page.getEstimateRealText());
    assertEquals("", page.getEstimateFlagText());
    assertTrue(page.getEstimateNoteText().length() > 0);

    page.setRedEntry("1");
    assertEquals("", page.getEstimateNoteText());
    page.setFullRun(false);
    assertTrue(page.getEstimateNoteText().length() > 0, "a partial run without a machine");
  }

  @Test
  void anEntryThatIsBeingTypedGivesNoEstimateUntilItIsValid() {
    SimulationOverview page = openOverview();
    page.setFullRun(true);
    page.setErrorChanceEntry("");
    assertEquals("", page.getEstimatePlantText());
    page.setErrorChanceEntry("1x");
    assertEquals("", page.getEstimatePlantText());
    page.setErrorChanceEntry("0");
    assertEquals("Estimated plant time: 89 s", page.getEstimatePlantText());
  }

  @Test
  void showingTheEstimateSendsNothing() {
    SimulationOverview page = openOverview();
    page.setFullRun(true);

    page.getEstimatePlantText();
    page.getEstimateRealText();

    assertEquals(List.of(), starts);
    assertEquals(0, runCount());
  }

  @Test
  void aPartialRunSendsItsKeysInLineOrderAndTheDefaultsOtherwise() {
    SimulationOverview page = openOverview();
    page.setUseHighBay(true);
    page.setUseSortingLine(true);
    page.startRun().accept(null);

    assertEquals(List.of("Simulation 1|1|false|sortingLine,highBay|0|0|2|10|1|1|COLOR_SORTED|0|false"), starts);
  }

  @Test
  void aRefusedFormSendsNothing() {
    SimulationOverview page = openOverview();
    page.startRun().accept(null); // partial, no machine
    page.setUseHighBay(true);
    page.setRetriesEntry("two");
    page.startRun().accept(null);

    assertEquals(List.of(), starts);
    assertTrue(page.getProblemLines().get(0).contains("retries"), "" + page.getProblemLines());
  }

  @Test
  void theListFollowsTheFilterAndTheSortParameters() {
    addRun("beta", SimulationState.FINISHED, "2026-12-01T10:00:02.000");
    addRun("Alpha", SimulationState.RUNNING, "2026-12-01T10:00:04.000");
    addRun("gamma", SimulationState.FAILED, "2026-12-01T10:00:01.000");
    SimulationOverview page = openOverview();

    assertEquals(List.of("Alpha", "beta", "gamma"), names(page.getShownRuns()), "default: newest first");

    page.setSortEntry(SimulationList.BY_NAME);
    page.setDirectionEntry(SimulationList.DESCENDING);
    assertEquals(List.of("gamma", "beta", "Alpha"), names(page.getShownRuns()));
    page.setDirectionEntry(SimulationList.ASCENDING);
    assertEquals(List.of("Alpha", "beta", "gamma"), names(page.getShownRuns()));

    page.setSortEntry(SimulationList.BY_STATUS);
    assertEquals(List.of("Alpha", "beta", "gamma"), names(page.getShownRuns()));

    page.setFilterEntry(SimulationList.FAILED);
    assertEquals(List.of("gamma"), names(page.getShownRuns()));
    assertEquals("Failed", page.statusOf(page.getShownRuns().get(0)));
    assertEquals("Full", page.modeOf(page.getShownRuns().get(0)));
  }

  @Test
  void theListIsTheSameInstanceWhileNothingChangesSoNothingIsRebuilt() {
    addRun("a", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    addRun("b", SimulationState.FINISHED, "2026-12-01T10:00:01.000");
    SimulationOverview page = openOverview();

    List<Simulation> first = page.getShownRuns();
    assertSame(first, page.getShownRuns());
    page.setFilterEntry(SimulationList.RUNNING);
    assertEquals(0, page.getShownRuns().size());
    page.setFilterEntry(SimulationList.ALL);
    assertEquals(2, page.getShownRuns().size());
  }

  @Test
  void aRunsCellsAreItsValuesAsText() {
    addRun("a", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    SimulationOverview page = openOverview();
    Simulation run = page.getShownRuns().get(0);

    assertEquals("0", page.durationOf(run));
    assertEquals("0", page.machinesOf(run));
    assertEquals("0", page.consumptionOf(run));
  }

  @Test
  void selectingARunOpensItsDetailsAndAClosingHidesThem() {
    addRun("a", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    addRun("b", SimulationState.RUNNING, "2026-12-01T10:00:01.000");
    SimulationOverview page = openOverview();
    assertFalse(page.isDetailsOpen());
    assertEquals(0, page.getSelection().size());

    Simulation second = page.getShownRuns().get(0);
    page.openRun(second).accept(null);

    assertTrue(page.isDetailsOpen());
    assertEquals(List.of("b"), names(page.getSelection()));
    assertSame(page.getSelection(), page.getSelection(), "the same list while the choice is the same");

    page.closeDetails().accept(null);
    assertFalse(page.isDetailsOpen());
  }

  @Test
  void theSelectionSurvivesAReSortAndAChangeOfTheFilter() {
    addRun("a", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    addRun("b", SimulationState.RUNNING, "2026-12-01T10:00:01.000");
    addRun("c", SimulationState.FAILED, "2026-12-01T10:00:02.000");
    SimulationOverview page = openOverview();
    page.openRun(page.getShownRuns().get(1)).accept(null);
    assertEquals(List.of("b"), names(page.getSelection()));

    page.setSortEntry(SimulationList.BY_NAME);
    page.setDirectionEntry(SimulationList.ASCENDING);
    assertEquals(List.of("b"), names(page.getSelection()));
    page.setFilterEntry(SimulationList.FAILED);
    assertEquals(List.of("b"), names(page.getSelection()), "a filter hides the row, not the open details");
  }

  /** A page whose browser parse is the test's. */
  private SimulationOverview importPage() {
    openOverview();
    SimulationOverview page = new SimulationOverview() {
      @Override
      protected String[] flattenJson(String text) {
        return TestJson.flatten(text);
      }
    };
    page.setSimulations(DtpsManager.getSimulationList());
    page.init();
    return page;
  }

  private static void pick(SimulationOverview page, String fileText) {
    ((Consumer<Object>) page.importFile()).accept(fileText);
  }

  @Test
  void aFileThatIsNotJsonStartsNothingAndSaysSo() {
    SimulationOverview page = importPage();
    pick(page, "this is a text file, not json");

    assertEquals(List.of(), starts);
    assertEquals(List.of("The file is not a JSON object."), page.getProblemLines());
  }

  @Test
  void everyRefusedFileStartsNothingAndNamesItsProblem() {
    SimulationOverview page = importPage();
    String[][] cases = {
        {"{\"simulationName\":\"\",\"simulationSpeed\":10,\"allMachines\":true}", "name is blank"},
        {"{\"simulationName\":\"n\",\"simulationSpeed\":0,\"allMachines\":true}", "simulationSpeed"},
        {"{\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":true,\"errorChancePercent\":120}", "above 100 %"},
        {"{\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":false}", "at least one machine"},
        {"{\"simulationName\":\"n\",\"simulationSpeed\":10,\"allMachines\":true,\"redPackagesCount\":0,\"bluePackagesCount\":0}", "No workpiece"},
        {"[1, 2]", "not a JSON object"},
    };
    for (String[] c : cases) {
      pick(page, c[0]);
      assertTrue(page.getProblemLines().get(0).contains(c[1]), c[0] + " -> " + page.getProblemLines());
    }
    assertEquals(List.of(), starts);
  }

  @Test
  void aTooLongTextIsRefusedWithoutBeingRead() {
    SimulationOverview page = importPage();
    pick(page, "x".repeat(SimulationConfigFile.MAX_FILE_LENGTH + 1));

    assertEquals(List.of(), starts);
    assertTrue(page.getProblemLines().get(0).contains("too large"));
  }

  @Test
  void aGoodFileStartsARunAtOnceAndClearsTheMessages() {
    SimulationOverview page = importPage();
    pick(page, "nope");
    assertEquals(1, page.getProblemLines().size());

    pick(page, "{\"simulationName\":\"Night\",\"simulationSpeed\":3,\"allMachines\":false,"
        + "\"machineKeys\":\"highBay,sortingLine\",\"errorChancePercent\":30,\"randomSeed\":42,\"verboseLog\":true}");

    assertEquals(List.of("Night|3|false|sortingLine,highBay|30|0|2|0|1|1|COLOR_SORTED|42|true"), starts);
    assertEquals(List.of(), page.getProblemLines());
  }

  @Test
  void anExportedFileImportsAsTheSameRun() {
    addRun("Round trip", SimulationState.FINISHED, "2026-12-01T10:00:00.000");
    SimulationOverview page = importPage();
    Simulation run = page.getShownRuns().get(0);

    pick(page, SimulationConfigFile.exportText(run));

    assertEquals(List.of("Round trip|1|true||0|0|2|10|1|1|COLOR_SORTED|1|false"), starts);
  }
}
