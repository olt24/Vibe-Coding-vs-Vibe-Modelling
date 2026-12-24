/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.PackageOrder;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.Simulation_subscribeManagerEvents;
import dtps.runs.RunService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.simulation.NewRunForm;
import gui.simulation.RunList;
import gui.simulation.SimulationOverview;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimulationOverviewTest extends DtpsMockTestSetup {

  private DomainWriter writer;
  private RunService runs;

  SimulationOverviewTest() {
    super(ClientSetup.of(1));
  }

  private void startBackend() {
    getBackend().activate();
    writer = DomainWriter.manual();
    runs = new RunService(writer, new Random(5), Clock.systemDefaultZone());
    runs.startPublishing();
    RunService.install(runs);
    getClients(0).activate();
    CommandManager.executeCommand(new Simulation_subscribeManagerEvents());
  }

  @AfterEach
  void stopRuns() {
    if (runs != null) {
      runs.close();
    }
  }

  private static List<Simulation> clientRuns() {
    List<Simulation> list = new ArrayList<>();
    for (Simulation simulation : DtpsManager.getSimulationList()) {
      list.add(simulation);
    }
    return list;
  }

  private static NewRunForm form() {
    NewRunForm form = new NewRunForm();
    form.setSimulations(DtpsManager.getSimulationList());
    form.init();
    return form;
  }

  private static void click(NewRunForm form) {
    form.startRun().accept(null);
  }

  @Test
  void theFormStartsWithTheDefaultsOfTable33() {
    startBackend();
    NewRunForm form = form();

    assertEquals("Simulation 1", form.getSimulationName());
    assertEquals("1", form.getSpeed());
    assertEquals("partial", form.getMode());
    assertFalse(form.isSortingLineChosen() || form.isVacuumGripper1Chosen() || form.isConveyorBeltChosen()
        || form.isVacuumGripper2Chosen() || form.isMultiProcessingChosen() || form.isHighBayChosen());
    assertEquals(List.of("0", "0", "2", "10", "1", "1"), List.of(form.getErrorChance(),
        form.getNonRecoverableShare(), form.getRetries(), form.getRecoveryTime(), form.getRedCount(),
        form.getBlueCount()));
    assertEquals("COLOR_SORTED", form.getPackageOrder());
    assertEquals("0", form.getSeed());
    assertFalse(form.isVerboseLog());
    assertEquals("", form.getProblem());
    List<String> speeds = new ArrayList<>();
    form.speedOptions().forEach(option -> speeds.add(option.getValue()));
    assertEquals(List.of("1", "2", "5", "10", "20", "50", "100", "200", "500", "1000", "2000", "5000", "10000"),
        speeds);
  }

  @Test
  void theDefaultNameCountsTheExistingRuns() {
    startBackend();
    NewRunForm form = form();
    form.setMode("full");
    click(form);
    assertEquals("Simulation 2", form.getSimulationName(), "proposed after a start");
    click(form);

    assertEquals("Simulation 3", form().getSimulationName(), "proposed on opening");
  }

  @Test
  void theDefaultNameFollowsTheRunsUntilTheUserTypesOne() {
    startBackend();
    NewRunForm form = new NewRunForm();
    form.init();
    assertEquals("Simulation 1", form.getSimulationName());

    NewRunForm other = form();
    other.setMode("full");
    click(other);
    SimulationOverview page = new SimulationOverview();
    form.setSimulations(page.current(DtpsManager.getSimulationList()));
    assertEquals("Simulation 2", form.getSimulationName(), "the runs arrived");

    form.setSimulationName("mine");
    click(other);
    form.setSimulations(page.current(DtpsManager.getSimulationList()));
    assertEquals("mine", form.getSimulationName());
  }

  @Test
  void eachOfTheFourRefusalsNamesTheProblemAndCreatesNothing() {
    startBackend();

    NewRunForm blank = form();
    blank.setMode("full");
    blank.setSimulationName("   ");
    click(blank);
    assertEquals("Enter a name for the run.", blank.getProblem());

    NewRunForm empty = form();
    empty.setMode("full");
    empty.setRedCount("0");
    empty.setBlueCount("0");
    click(empty);
    assertTrue(empty.getProblem().contains("no workpiece"), empty.getProblem());

    NewRunForm chance = form();
    chance.setMode("full");
    chance.setErrorChance("101");
    click(chance);
    assertEquals("The error chance must not be above 100 %.", chance.getProblem());

    NewRunForm partial = form();
    click(partial);
    assertEquals("Select at least one machine for a partial run.", partial.getProblem());

    assertTrue(clientRuns().isEmpty());
    getBackend().activate();
    assertTrue(clientRuns().isEmpty());
  }

  @Test
  void aValidConfigurationStartsARunWithExactlyTheChosenParameters() {
    startBackend();
    NewRunForm form = form();
    form.setSimulationName("Bay and sorting");
    form.setSpeed("10");
    form.setHighBayChosen(true);
    form.setSortingLineChosen(true);
    form.setErrorChance("7");
    form.setNonRecoverableShare("3");
    form.setRetries("4");
    form.setRecoveryTime("6");
    form.setRedCount("2");
    form.setBlueCount("3");
    form.setPackageOrder("RANDOM");
    form.setSeed("99");
    form.setVerboseLog(true);
    click(form);

    assertEquals("", form.getProblem());
    assertEquals(1, clientRuns().size());
    Simulation run = clientRuns().get(0);
    assertEquals("Bay and sorting", run.getName());
    assertEquals(SimulationState.RUNNING, run.getState());
    assertFalse(run.isFullSimulation());
    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertEquals(10, run.getConfig().getSpeedModifier());
    assertEquals(0.07, run.getConfig().getErrorChance(), 1e-9);
    assertEquals(0.03, run.getConfig().getNonRecoverableErrorChance(), 1e-9);
    assertEquals(4, run.getConfig().getMaxRetriesPerPackage());
    assertEquals(6_000, run.getConfig().getErrorRecoveryTimeMs());
    assertEquals(2, run.getConfig().getRedPackagesCount());
    assertEquals(3, run.getConfig().getBluePackagesCount());
    assertEquals(PackageOrder.RANDOM, run.getConfig().getPackageOrder());
    assertEquals(99, run.getConfig().getRandomSeed());
    assertTrue(run.getConfig().isVerboseLog());
  }

  @Test
  void theListShowsWhatItsFilterAndSortingSelect() throws InterruptedException {
    startBackend();
    NewRunForm quick = form();
    quick.setMode("full");
    quick.setSimulationName("b quick");
    quick.setSpeed("1000");
    click(quick);
    Thread.sleep(5);
    NewRunForm slow = form();
    slow.setMode("full");
    slow.setSimulationName("a slow");
    click(slow);

    RunList list = new RunList();
    list.setSimulations(DtpsManager.getSimulationList());
    list.init();
    assertEquals("all", list.getStatusFilter());
    assertEquals("startTime", list.getSortKey());
    assertEquals("descending", list.getDirection());
    assertEquals(List.of("a slow", "b quick"), names(list, "all", "startTime", "descending"));
    assertTrue(names(list, "finished", "startTime", "descending").isEmpty());

    long end = System.currentTimeMillis() + 10_000;
    while (names(list, "finished", "startTime", "descending").isEmpty() && System.currentTimeMillis() < end) {
      getBackend().activate();
      writer.runPending();
      getClients(0).activate();
      Thread.sleep(50);
    }
    assertEquals(List.of("b quick"), names(list, "finished", "startTime", "descending"));
    assertEquals(List.of("a slow"), names(list, "running", "startTime", "descending"));
    assertEquals(List.of("a slow", "b quick"), names(list, "all", "name", "ascending"));
    assertEquals(List.of("a slow", "b quick"), names(list, "all", "status", "ascending"));
    assertEquals(List.of("b quick", "a slow"), names(list, "all", "status", "descending"));
  }

  private static List<String> names(RunList list, String filter, String key, String direction) {
    // as the view puts them together: group by group, each row deciding whether it shows
    List<String> names = new ArrayList<>();
    for (String group : list.groups(key, direction)) {
      for (Simulation run : list.ordered(list.getSimulations(), key, direction)) {
        if (list.isShown(run.getState(), filter, group)) {
          names.add(run.getName());
        }
      }
    }
    return names;
  }
}
