package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.RunList;
import gui.simulation.NewRunForm;
import gui.simulation.SimulationOverview;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimulationOverviewTest extends DtpsMockTestSetup {

  private RunHarness harness;

  SimulationOverviewTest() {
    super(ClientSetup.of(1));
  }

  private RunHarness harness() {
    harness = new RunHarness(this);
    return harness;
  }

  @AfterEach
  void stopWhatStillRuns() {
    if (harness != null) {
      harness.runs.close();
    }
  }

  private static NewRunForm openForm() {
    NewRunForm form = new NewRunForm();
    form.init();
    return form;
  }

  private static SimulationOverview openPage() {
    SimulationOverview page = new SimulationOverview();
    page.init();
    return page;
  }

  private static List<String> shownNames(SimulationOverview page) {
    return page.getShownRuns(page.getSimulations(), page.getStatusFilter(), page.getSortBy(), page.getSortDirection())
        .stream().map(page::getName).toList();
  }

  private static List<String> row(SimulationOverview page, Simulation run) {
    return List.of(page.getStatusText(run), page.getName(run), page.getMachineCountText(run),
        page.getConsumptionText(run), page.getModeText(run));
  }

  private static int runCount() {
    return RunHarness.simulations().size();
  }

  @Test
  void opensWithTheDefaults() {
    RunHarness h = harness();
    h.start(new RunHarness.Start());
    h.start(new RunHarness.Start());
    h.finish();

    NewRunForm form = openForm();

    assertEquals("Simulation 3", form.getRunName());
    assertEquals(List.of("1", "partial", "0", "0", "2", "10", "1", "1", "COLOR_SORTED", "0"),
        List.of(form.getSpeed(), form.getMode(), form.getErrorChance(), form.getNonRecoverableShare(),
            form.getRetries(), form.getRecoveryTime(), form.getRedCount(), form.getBlueCount(),
            form.getPackageOrder(), form.getSeed()));
    assertEquals(List.of(false, false, false, false, false, false, false),
        List.of(form.isUseSortingLine(), form.isUseGripper1(), form.isUseConveyorBelt(), form.isUseGripper2(),
            form.isUseMultiProcessing(), form.isUseHighBay(), form.isVerboseLog()));
    assertFalse(form.hasMessage(form.getFormMessage()));
    assertEquals(13, form.getSpeedOptions().size());
  }

  @Test
  void refusesWithAMessageAndCreatesNothing() {
    harness();
    NewRunForm form = openForm();

    form.start().accept(null);
    assertEquals("No machine is selected for the partial run", form.getFormMessage());

    form.setUseSortingLine(true);
    form.setRunName(" ");
    form.start().accept(null);
    assertEquals("The name is blank", form.getFormMessage());

    form.setRunName("Run");
    form.setRedCount("0");
    form.setBlueCount("0");
    form.start().accept(null);
    assertEquals("There is no workpiece", form.getFormMessage());

    form.setRedCount("1");
    form.setErrorChance("101");
    form.start().accept(null);
    assertEquals("The error chance is above 100 %", form.getFormMessage());

    assertEquals(0, runCount());
  }

  @Test
  void startsTheRunOfTheFormAndShowsItInTheList() {
    RunHarness h = harness();
    SimulationOverview page = openPage();
    NewRunForm form = openForm();
    form.setRunName("");
    form.start().accept(null);
    form.setRunName("Simulation 1");
    form.setMode("full");
    form.setSpeed("100");

    form.start().accept(null);

    assertEquals("", form.getFormMessage());
    assertEquals("Simulation 2", form.getRunName());
    assertEquals("100", form.getSpeed());
    h.write();
    assertEquals(List.of("running", "Simulation 1", "6", "0", "full"), row(page, page.getSimulations().get(0)));

    h.finish();

    Simulation run = page.getSimulations().get(0);
    assertEquals(List.of("finished", "Simulation 1", "6", "144", "full"), row(page, run));
    assertEquals(String.valueOf(run.getGemId()), page.getSimulationId(run));
    assertEquals(String.valueOf(run.getDuration()), page.getDurationText(run));
  }

  @Test
  void startsAPartialRunWithTheSelectedMachines() {
    RunHarness h = harness();
    NewRunForm form = openForm();
    form.setUseHighBay(true);
    form.setUseSortingLine(true);
    form.setRedCount("2");
    form.setBlueCount("3");
    form.setSpeed("10000");
    form.setRetries("4");
    form.setRecoveryTime("7");
    form.setNonRecoverableShare("5");
    form.setSeed("42");
    form.setPackageOrder("RANDOM");
    form.setVerboseLog(true);

    form.start().accept(null);
    h.finish();

    Simulation run = RunHarness.simulations().get(0);
    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertEquals(2, run.getCountMachines());
    SimConfig config = run.getConfig();
    assertEquals(List.of(10_000, 4, 42, 2, 3), List.of(config.getSpeedModifier(), config.getMaxRetriesPerPackage(),
        config.getRandomSeed(), config.getRedPackagesCount(), config.getBluePackagesCount()));
    assertEquals(7_000, config.getErrorRecoveryTimeMs());
    assertEquals(0.05, config.getNonRecoverableErrorChance());
    assertEquals(PackageOrder.RANDOM, config.getPackageOrder());
    assertEquals(true, config.isVerboseLog());
  }

  @Test
  void filtersByStatusAndSortsInEveryOrder() {
    RunHarness h = harness();
    // created in this order: b finishes, A fails, c keeps running, a finishes
    h.start(named("b"));
    pause();
    h.start(named("A").errors(100, 100, 0));
    pause();
    h.start(named("c").speed(1));
    pause();
    h.start(named("a"));
    long until = System.nanoTime() + 20_000_000_000L;
    do {
      h.write();
    } while (System.nanoTime() < until
        && RunHarness.simulations().stream().filter(r -> r.getState() == SimulationState.RUNNING).count() > 1);
    SimulationOverview page = openPage();

    assertEquals(List.of("a", "c", "A", "b"), shownNames(page));
    assertEquals(List.of("b", "A", "c", "a"), sorted(page, RunList.BY_START_TIME, RunList.ASCENDING));
    assertEquals(List.of("c", "a", "b", "A"), sorted(page, RunList.BY_STATUS, RunList.ASCENDING));
    assertEquals(List.of("A", "a", "b", "c"), sorted(page, RunList.BY_STATUS, RunList.DESCENDING));
    // names without regard to case, equal ones newest first in both directions
    assertEquals(List.of("a", "A", "b", "c"), sorted(page, RunList.BY_NAME, RunList.ASCENDING));
    assertEquals(List.of("c", "b", "a", "A"), sorted(page, RunList.BY_NAME, RunList.DESCENDING));

    page.setSortBy(RunList.BY_START_TIME);
    assertEquals(List.of("c"), filtered(page, RunList.RUNNING));
    assertEquals(List.of("a", "b"), filtered(page, RunList.FINISHED));
    assertEquals(List.of("A"), filtered(page, RunList.FAILED));
    assertEquals(4, filtered(page, RunList.ALL).size());
  }

  private static RunHarness.Start named(String name) {
    RunHarness.Start start = new RunHarness.Start();
    start.name = name;
    return start;
  }

  private static List<String> sorted(SimulationOverview page, String sortBy, String direction) {
    page.setSortBy(sortBy);
    page.setSortDirection(direction);
    return shownNames(page);
  }

  private static List<String> filtered(SimulationOverview page, String filter) {
    page.setStatusFilter(filter);
    return shownNames(page);
  }

  /** Start times have milliseconds; runs of a test must not share one. */
  private static void pause() {
    try {
      Thread.sleep(5);
    } catch (InterruptedException e) {
      throw new IllegalStateException(e);
    }
  }

  @Test
  void estimatesTheRunOfTheFormWhileItIsEdited() {
    NewRunForm form = openForm();
    // a partial run without a machine
    assertFalse(hasEstimate(form));
    form.setUseMultiProcessing(true);
    form.setRedCount("10");
    form.setBlueCount("10");
    form.setPackageOrder("RANDOM");
    form.setErrorChance("10");
    form.setSpeed("100");
    assertEquals("Estimate: 420 s plant time, 4.2 s real time", estimateText(form));
    assertFalse(isLongRun(form));

    form.setSpeed("1");
    assertEquals("Estimate: 420 s plant time, 420 s real time", estimateText(form));
    form.setRedCount("100");
    assertTrue(isLongRun(form));
    form.setRedCount("0");
    form.setBlueCount("0");
    assertFalse(hasEstimate(form));
    assertFalse(isLongRun(form));
    assertTrue(DtpsManager.getSimulationList().isEmpty());
  }

  private static boolean hasEstimate(NewRunForm f) {
    return f.hasEstimate(f.getSpeed(), f.getMode(), f.isUseSortingLine(), f.isUseGripper1(), f.isUseConveyorBelt(),
        f.isUseGripper2(), f.isUseMultiProcessing(), f.isUseHighBay(), f.getErrorChance(), f.getRecoveryTime(),
        f.getRedCount(), f.getBlueCount(), f.getPackageOrder());
  }

  private static String estimateText(NewRunForm f) {
    return f.getEstimateText(f.getSpeed(), f.getMode(), f.isUseSortingLine(), f.isUseGripper1(),
        f.isUseConveyorBelt(), f.isUseGripper2(), f.isUseMultiProcessing(), f.isUseHighBay(), f.getErrorChance(),
        f.getRecoveryTime(), f.getRedCount(), f.getBlueCount(), f.getPackageOrder());
  }

  private static boolean isLongRun(NewRunForm f) {
    return f.isLongRun(f.getSpeed(), f.getMode(), f.isUseSortingLine(), f.isUseGripper1(), f.isUseConveyorBelt(),
        f.isUseGripper2(), f.isUseMultiProcessing(), f.isUseHighBay(), f.getErrorChance(), f.getRecoveryTime(),
        f.getRedCount(), f.getBlueCount(), f.getPackageOrder());
  }
}
