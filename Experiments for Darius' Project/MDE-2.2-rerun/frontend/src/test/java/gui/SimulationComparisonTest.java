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
import gui.logic.RunComparison;
import gui.simulation.ComparedMachine;
import gui.simulation.ComparedResult;
import gui.simulation.ComparedRun;
import gui.simulation.ComparisonBoard;
import mc.fenix.input.gemdropdowninputtypes.Option;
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
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The comparison of two runs, started by command and observed on a client. */
class SimulationComparisonTest extends DtpsMockTestSetup {

  private DomainWriter writer;
  private RunService runs;

  SimulationComparisonTest() {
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

  private static void startAc5() {
    CommandManager.executeCommand(new StartSimulation("AC-5", 1000, true, "", 0, 0, 2, 10, 1, 1,
        "COLOR_SORTED", 0, false));
  }

  private static void startAc6() {
    CommandManager.executeCommand(new StartSimulation("AC-6", 1000, false, "sortingLine,highBay", 0, 0, 2, 10, 2, 3,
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
    long end = System.currentTimeMillis() + 20_000;
    while (named(name).getState() == SimulationState.RUNNING) {
      assertTrue(System.currentTimeMillis() < end, name + " did not end");
      Thread.sleep(40);
      publish();
    }
  }

  private static ComparedRun side(Simulation run) {
    ComparedRun side = new ComparedRun();
    side.setRun(run);
    side.init();
    return side;
  }

  private static List<String> values(ComparedRun side) {
    return List.of(side.getStatusValueValue(), side.getModeValueValue(), side.getTotalValueValue(),
        side.getAverageValueValue(), side.getThroughputValueValue(), side.getDowntimeValueValue(),
        side.getProcessedValueValue(), side.getErrorsValueValue(), side.getMachinesValueValue());
  }

  @Test
  void comparesTheRunsOfAc5AndAc6() throws InterruptedException {
    startBackend();
    startAc5();
    startAc6();
    finish("AC-5");
    finish("AC-6");

    ComparedRun full = side(named("AC-5"));
    assertEquals(List.of("finished", "full", "144 Wh", "24 Wh", "548.6 pkg/h", "0 s", "12", "0", "6"), values(full));
    assertEquals("AC-5", full.getRunCardTitle());
    assertTrue(full.getDurationValueValue().matches("\\d+ s"), full.getDurationValueValue());
    assertEquals(List.of("finished", "partial", "120 Wh", "60 Wh", "579.6 pkg/h", "0 s", "10", "0", "2"),
        values(side(named("AC-6"))));
  }

  @Test
  void anExpandedSideShowsTable72() throws InterruptedException {
    startBackend();
    startAc5();
    finish("AC-5");
    Simulation run = named("AC-5");

    ComparedRun full = side(run);
    assertFalse(full.isExpanded(), "collapsed until asked for");
    assertEquals("Show machines", full.getExpandButtonLabel());
    full.toggle().accept(null);
    assertTrue(full.isExpanded());

    List<String> table = new ArrayList<>();
    for (SimMachine slot : run.getSlotsList()) {
      ComparedMachine machine = new ComparedMachine();
      machine.setSlot(slot);
      machine.setConfig(slot.getConfig());
      machine.init();
      ComparedResult result = new ComparedResult();
      result.setResult(slot.getResult());
      result.init();
      assertTrue(result.getRealMillisecondsValue().matches("\\d+ ms"), result.getRealMillisecondsValue());
      assertTrue(result.getRealSecondsValue().matches("\\d+ s"), result.getRealSecondsValue());
      table.add(machine.getMachineNameValue() + " " + result.getProcessedCountValue() + " "
          + result.getErrorCountValue() + " " + result.getDowntimeTimeValue() + " " + result.getPlantTimeValue()
          + " " + result.getConsumptionEnergyValue() + " " + result.getThroughputRateValue());
    }
    assertEquals(List.of(
        "sortingLine 2 0 0 ms 9000 ms 16 Wh 800.0 pkg/h",
        "vacuumGripper-1 2 0 0 ms 14000 ms 24 Wh 514.3 pkg/h",
        "conveyorBelt 2 0 0 ms 8000 ms 12 Wh 900.0 pkg/h",
        "vacuumGripper-2 2 0 0 ms 14000 ms 24 Wh 514.3 pkg/h",
        "multiProcessing 2 0 0 ms 28500 ms 36 Wh 252.6 pkg/h",
        "highBay 2 0 0 ms 23200 ms 32 Wh 310.3 pkg/h"), table);
  }

  @Test
  void sumsDowntimeAndErrorsAndLeavesOutMachinesThatNeverStarted() throws InterruptedException {
    startBackend();
    CommandManager.executeCommand(new StartSimulation("broken", 1000, true, "", 100, 0, 2, 10, 1, 1,
        "COLOR_SORTED", 0, false));
    finish("broken");
    Simulation run = named("broken");

    ComparedRun broken = side(run);
    assertEquals("failed", broken.getStatusValueValue());
    assertEquals("30 s", broken.getDowntimeValueValue());
    assertEquals("3", broken.getErrorsValueValue());
    assertEquals("0", broken.getProcessedValueValue());
    assertEquals("0.0 pkg/h", broken.getThroughputValueValue(), "the one machine that started processed nothing");
    assertEquals("1", broken.getMachinesValueValue());

    ComparedMachine idle = new ComparedMachine();
    idle.setSlot(run.getSlotsList().get(5));
    idle.setConfig(run.getSlotsList().get(5).getConfig());
    idle.init();
    assertFalse(idle.hasResult(run.getSlotsList().get(5)));
  }

  @Test
  void offersEveryRunNewestFirstAndKeepsTheChoicesUntilTheRunsChange() throws InterruptedException {
    startBackend();
    ComparisonBoard board = new ComparisonBoard();
    board.setSimulations(clientRuns());
    board.init();
    assertTrue(board.isMissing(clientRuns(), board.getLeftId()), "nothing chosen yet");
    assertTrue(board.choices(clientRuns()).isEmpty());

    startAc5();
    finish("AC-5");
    List<Option> one = board.choices(clientRuns());
    assertEquals(1, one.size());
    assertSame(one, board.choices(clientRuns()));

    Thread.sleep(5);
    startAc6();
    List<Option> two = board.choices(clientRuns());
    assertEquals(2, two.size());
    assertEquals(RunComparison.label(named("AC-6")), two.get(0).getDisplay());
    assertEquals(named("AC-5").getSimulationId(), two.get(1).getValue());

    board.setRightId(named("AC-6").getSimulationId());
    assertEquals(List.of(named("AC-6")), board.chosen(clientRuns(), board.getRightId()));
    assertFalse(board.isMissing(clientRuns(), board.getRightId()));
  }

  @Test
  void theValuesOfARunningRunChangeUntilItEnds() throws InterruptedException {
    startBackend();
    CommandManager.executeCommand(new StartSimulation("slow", 50, true, "", 0, 0, 2, 10, 1, 1,
        "COLOR_SORTED", 0, false));
    ComparedRun side = side(named("slow"));
    assertEquals("running", side.getStatusValueValue());

    long end = System.currentTimeMillis() + 10_000;
    while (RunComparison.processed(named("slow")) == 0) {
      assertTrue(System.currentTimeMillis() < end, "no machine finished a workpiece");
      Thread.sleep(40);
      publish();
    }
    assertEquals("running", side.getStatusValueValue());
    String midway = side.getProcessedValueValue();
    assertTrue(Integer.parseInt(midway) < 12, midway);

    finish("slow");
    assertEquals("finished", side.getStatusValueValue());
    assertEquals("12", side.getProcessedValueValue());
    assertEquals("548.6 pkg/h", side.getThroughputValueValue());
  }
}
