/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.SimMachine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.Simulation_subscribeManagerEvents;
import dtps.commands.StartSimulation;
import dtps.runs.RunService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.RunDetailsText;
import gui.simulation.RunDetails;
import gui.simulation.RunList;
import gui.simulation.SlotDetails;
import gui.simulation.SlotResultView;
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

class SimulationDetailsTest extends DtpsMockTestSetup {

  private DomainWriter writer;
  private RunService runs;

  SimulationDetailsTest() {
    super(ClientSetup.of(1));
  }

  private void startBackend() {
    getBackend().activate();
    writer = DomainWriter.manual();
    runs = new RunService(writer, new Random(3), Clock.systemDefaultZone());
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

  /** A full run of one red and one blue workpiece. */
  private static void start(String name, int speed, int errorChance) {
    CommandManager.executeCommand(new StartSimulation(name, speed, true, "", errorChance, 100, 2, 10, 1, 1,
        "COLOR_SORTED", 0, false));
  }

  private static List<Simulation> clientRuns() {
    List<Simulation> list = new ArrayList<>();
    for (Simulation simulation : DtpsManager.getSimulationList()) {
      list.add(simulation);
    }
    return list;
  }

  private static Simulation named(String name) {
    for (Simulation simulation : clientRuns()) {
      if (simulation.getName().equals(name)) {
        return simulation;
      }
    }
    throw new AssertionError("no run " + name);
  }

  private void publish() {
    getBackend().activate();
    writer.runPending();
    getClients(0).activate();
  }

  private void finish(String name) throws InterruptedException {
    long end = System.currentTimeMillis() + 10_000;
    while (named(name).getState() == SimulationState.RUNNING) {
      assertTrue(System.currentTimeMillis() < end, name + " did not end");
      Thread.sleep(40);
      publish();
    }
  }

  private static RunDetails details(Simulation run) {
    RunDetails details = new RunDetails();
    details.setRun(run);
    details.init();
    return details;
  }

  @Test
  void eachKindOfRunHasItsSummaryAndItsAction() throws InterruptedException {
    startBackend();
    start("running", 1, 0);
    start("completed", 1000, 0);
    start("failed", 1000, 100);
    start("stopped", 1, 0);
    finish("completed");
    finish("failed");

    RunDetails stopped = details(named("stopped"));
    assertTrue(stopped.isRunning(named("stopped").getState()));
    stopped.stop(named("stopped")).accept(null);
    finish("stopped");

    assertTrue(details(named("running")).getSummaryTextValue().matches("running for \\d+ s"),
        details(named("running")).getSummaryTextValue());
    assertTrue(details(named("completed")).getSummaryTextValue().matches("completed in \\d+ s"),
        details(named("completed")).getSummaryTextValue());
    assertTrue(details(named("failed")).getSummaryTextValue().matches(
        "failed after \\d+ s: sortingLine: (Component broke down, maintenance required|Not enough power)"),
        details(named("failed")).getSummaryTextValue());
    assertTrue(details(named("stopped")).getSummaryTextValue().matches("stopped by user after \\d+ s"),
        details(named("stopped")).getSummaryTextValue());
    assertFalse(details(named("completed")).isRunning(named("completed").getState()));
  }

  @Test
  void theDetailsShowTheValuesOfARunAndItsSlotsInLineOrder() throws InterruptedException {
    startBackend();
    start("Simulation 1", 1000, 0);
    finish("Simulation 1");
    Simulation run = named("Simulation 1");

    RunDetails details = details(run);
    assertEquals("Simulation 1 (ID " + run.getSimulationId() + ")", details.getTitleTextValue());
    assertEquals("full", details.getModeValueValue());
    assertEquals("6", details.getMachinesValueValue());
    assertEquals("144 Wh", details.getTotalValueValue());
    assertEquals("24 Wh", details.getAverageValueValue());

    List<String> keys = new ArrayList<>();
    for (SimMachine slot : details.inLineOrder(run.getSlotsList())) {
      keys.add(RunDetailsText.slotKey(slot.getConfig().getProcessName()));
    }
    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
        "highBay"), keys);

    SimMachine bay = details.inLineOrder(run.getSlotsList()).get(5);
    SlotResultView results = new SlotResultView();
    results.setResult(bay.getResult());
    results.setConfig(bay.getConfig());
    results.init();
    assertEquals("2 of 2", results.getProcessedValueValue());
    assertEquals("0", results.getErrorsValueValue());
    assertEquals("0 ms", results.getDowntimeValueValue());
    assertEquals("23200 ms", results.getPlantValueValue());
    assertEquals("32 Wh", results.getConsumptionValueValue());
    assertEquals("310.3 pkg/h", results.getThroughputValueValue());
    assertTrue(results.getRealValueValue().matches("\\d+ s"));
  }

  @Test
  void aLogIsCollapsedUntilAskedFor() throws InterruptedException {
    startBackend();
    start("Simulation 1", 1000, 0);
    finish("Simulation 1");
    SimMachine sorting = details(named("Simulation 1")).inLineOrder(named("Simulation 1").getSlotsList()).get(0);

    SlotDetails slot = new SlotDetails();
    slot.setSlot(sorting);
    slot.setConfig(sorting.getConfig());
    slot.init();

    assertEquals("sortingLine", slot.getSlotCardTitle());
    assertEquals("FINALIZING", slot.getStateValueValue());
    assertFalse(slot.isLogOpen(), "collapsed by default");
    assertEquals("Show log", slot.getLogButtonLabel());
    slot.toggleLog().accept(null);
    assertTrue(slot.isLogOpen());
    assertTrue(slot.shownLog(sorting.getActionLog()).contains("Slot finished"));
    slot.toggleLog().accept(null);
    assertFalse(slot.isLogOpen());
  }

  @Test
  void theListOpensTheDetailsOfTheChosenRunAndARestartKeepsIt() throws InterruptedException {
    startBackend();
    start("Simulation 1", 1000, 0);
    finish("Simulation 1");
    RunList list = new RunList();
    list.setSimulations(DtpsManager.getSimulationList());
    list.init();
    assertFalse(list.isDetailsOpen());
    Simulation run = named("Simulation 1");

    list.showDetails().accept(run);
    assertTrue(list.isDetailsOpen());
    assertEquals(List.of(run), list.chosenRuns(clientRuns(), list.getSelectedId()));
    list.closeDetails().accept(null);
    assertFalse(list.isDetailsOpen());

    details(run).restart(run).accept(null);
    assertEquals(2, clientRuns().size());
    assertEquals(1, list.chosenRuns(clientRuns(), run.getSimulationId()).size());
    assertEquals(SimulationState.FINISHED, run.getState(), "the restarted run stays as it was");
  }
}
