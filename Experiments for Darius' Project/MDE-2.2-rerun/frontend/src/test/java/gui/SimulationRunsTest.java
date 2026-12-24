/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.GlobalStats;
import dtps.MonitoringMachine;
import dtps.PackageOrder;
import dtps.SimHighBay;
import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.SimSlotState;
import dtps.SimSortingLine;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.RestartSimulation;
import dtps.commands.Simulation_subscribeManagerEvents;
import dtps.commands.StartSimulation;
import dtps.commands.StopSimulation;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.runs.RunService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.time.Clock;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.function.BooleanSupplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs started, stopped and restarted by command and observed on a client. */
class SimulationRunsTest extends DtpsMockTestSetup {

  private DomainWriter writer;
  private RunService runs;

  SimulationRunsTest() {
    super(ClientSetup.of(1));
  }

  private void startBackend() {
    getBackend().activate();
    writer = DomainWriter.manual();
    runs = new RunService(writer, new Random(11), Clock.systemDefaultZone());
    runs.startPublishing();
    RunService.install(runs);
    getClients(0).activate();
    // as every page that lists runs does when it opens
    CommandManager.executeCommand(new Simulation_subscribeManagerEvents());
  }

  @AfterEach
  void stopRuns() {
    if (runs != null) {
      runs.close();
    }
  }

  /** The parameters of Table 3.3 with their defaults, as a full run at speed 100. */
  private static final class Start {
    String name = "Simulation 1";
    int speed = 100;
    boolean all = true;
    String keys = "";
    int errors = 0;
    int nonRecoverable = 0;
    int retries = 2;
    int recovery = 10;
    int red = 1;
    int blue = 1;
    String order = "COLOR_SORTED";
    int seed = 0;
    boolean verbose = false;

    void send() {
      CommandManager.executeCommand(new StartSimulation(name, speed, all, keys, errors, nonRecoverable, retries,
          recovery, red, blue, order, seed, verbose));
    }
  }

  private static List<Simulation> simulations() {
    List<Simulation> list = new ArrayList<>();
    for (Simulation simulation : DtpsManager.getSimulationList()) {
      list.add(simulation);
    }
    return list;
  }

  /** The client's run with the given name; the newest if several have it. */
  private static Simulation simulation(String name) {
    Simulation found = null;
    for (Simulation simulation : simulations()) {
      if (simulation.getName().equals(name) && (found == null || simulation.getGemId() > found.getGemId())) {
        found = simulation;
      }
    }
    if (found == null) {
      throw new AssertionError("no run " + name);
    }
    return found;
  }

  /** Lets the backend publish until the condition holds on the client. */
  private void publishUntil(BooleanSupplier condition, long timeoutMs) throws InterruptedException {
    long end = System.currentTimeMillis() + timeoutMs;
    while (true) {
      getBackend().activate();
      writer.runPending();
      getClients(0).activate();
      if (condition.getAsBoolean()) {
        return;
      }
      assertTrue(System.currentTimeMillis() < end, "not reached within " + timeoutMs + " ms");
      Thread.sleep(50);
    }
  }

  private void finish(String name) throws InterruptedException {
    publishUntil(() -> simulation(name).getState() != SimulationState.RUNNING, 20_000);
  }

  private static List<SimMachine> slots(Simulation simulation) {
    return new ArrayList<>(simulation.getSlotsList());
  }

  /** State, reason, totals and everything of the slot results that does not depend on real time. */
  private static List<String> plantResults(Simulation simulation) {
    List<String> lines = new ArrayList<>();
    lines.add(simulation.getState() + " " + simulation.getFailureReason() + " " + simulation.getTotalConsumption()
        + " " + simulation.getCountMachines());
    for (SimMachine slot : slots(simulation)) {
      if (!slot.isPresentResult()) {
        lines.add(slot.getName() + " " + slot.getCurrentState());
        continue;
      }
      SimMachineResult r = slot.getResult();
      lines.add(r.getMachineName() + " " + r.getProcessedPackagesCount() + " " + r.getErrorCount() + " "
          + r.getDowntimeMs() + " " + r.getSimulatedDurationMs() + " " + r.getConsumption() + " "
          + r.getThroughput());
    }
    return lines;
  }

  @Test
  void aStartedRunReachesTheClientWithTheResultsOfAc5() throws InterruptedException {
    startBackend();
    new Start().send();

    Simulation running = simulation("Simulation 1");
    assertEquals(SimulationState.RUNNING, running.getState());
    assertEquals(6, slots(running).size());
    assertEquals(6, running.getCountMachines());
    finish("Simulation 1");

    Simulation run = simulation("Simulation 1");
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals("" + run.getGemId(), run.getSimulationId());
    assertEquals("", run.getFailureReason());
    assertTrue(run.isFullSimulation());
    assertEquals("", run.getMachineKeys());
    assertTrue(run.getStartTime().matches("\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d\\.\\d{3}"));
    assertTrue(run.getDuration() >= 1);
    assertEquals(144, run.getTotalConsumption());
    assertEquals(24, run.getAvgConsumption());
    assertEquals(6, run.getCountMachines());
    assertTrue(run.getConfig().getRandomSeed() >= 1, "a seed was drawn");
    assertEquals("", run.getConfig().getProcessName());

    List<String> names = new ArrayList<>();
    List<String> processes = new ArrayList<>();
    List<Long> plant = new ArrayList<>();
    List<Integer> wattHours = new ArrayList<>();
    for (SimMachine slot : slots(run)) {
      names.add(slot.getName());
      processes.add(slot.getConfig().getProcessName());
      plant.add(slot.getResult().getSimulatedDurationMs());
      wattHours.add(slot.getResult().getConsumption());
      assertEquals(2, slot.getResult().getProcessedPackagesCount());
      assertEquals(SimSlotState.FINALIZING, slot.getCurrentState());
      assertFalse(slot.isRunning());
      assertEquals("" + slot.getResult().getGemId(), slot.getResult().getSimMachineResultId());
      assertTrue(slot.getActionLog().contains("Slot finished"), slot.getActionLog());
    }
    assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing",
        "highBay"), names);
    assertEquals(List.of("sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt",
        "handleItem", "insertItem"), processes);
    assertEquals(List.of(9_000L, 14_000L, 8_000L, 14_000L, 28_500L, 23_200L), plant);
    assertEquals(List.of(16, 24, 12, 24, 36, 32), wattHours);
    assertTrue(slots(run).get(0) instanceof SimSortingLine);
    assertEquals(2, ((SimHighBay) slots(run).get(5)).getStoredItems());
    getBackend().activate();
    assertEquals(0, runs.activeRuns());
  }

  @Test
  void aPartialRunHasItsSlotsInLineOrderAndStoresItsConfiguration() throws InterruptedException {
    startBackend();
    Start start = new Start();
    start.all = false;
    start.keys = "highBay,sortingLine";
    start.errors = 10;
    start.nonRecoverable = 5;
    start.recovery = 1;
    start.seed = 1234;
    start.order = "RANDOM";
    start.send();
    finish("Simulation 1");

    Simulation run = simulation("Simulation 1");
    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertFalse(run.isFullSimulation());
    assertEquals(2, slots(run).size());
    assertEquals(0.1, run.getConfig().getErrorChance(), 1e-9);
    assertEquals(0.05, run.getConfig().getNonRecoverableErrorChance(), 1e-9);
    assertEquals(1_000, run.getConfig().getErrorRecoveryTimeMs());
    assertEquals(1234, run.getConfig().getRandomSeed());
    assertEquals(PackageOrder.RANDOM, run.getConfig().getPackageOrder());
  }

  @Test
  void twoRunsProgressAtTheSameTime() throws InterruptedException {
    startBackend();
    Start first = new Start();
    first.send();
    Start second = new Start();
    second.name = "Second";
    second.all = false;
    second.keys = "conveyorBelt";
    second.send();
    assertEquals(SimulationState.RUNNING, simulation("Simulation 1").getState());
    assertEquals(SimulationState.RUNNING, simulation("Second").getState());
    finish("Simulation 1");
    finish("Second");

    assertEquals(144, simulation("Simulation 1").getTotalConsumption());
    assertEquals(12, simulation("Second").getTotalConsumption());
    assertEquals(1, simulation("Second").getCountMachines());
  }

  @Test
  void refusedStartsCreateNothing() {
    startBackend();
    List<Start> refused = new ArrayList<>();
    for (int i = 0; i < 9; i++) {
      refused.add(new Start());
    }
    refused.get(0).name = "  ";
    refused.get(1).red = 0;
    refused.get(1).blue = 0;
    refused.get(2).errors = 101;
    refused.get(3).all = false;
    refused.get(4).all = false;
    refused.get(4).keys = "sortingLine,oven";
    refused.get(5).speed = 0;
    refused.get(6).retries = -1;
    refused.get(7).seed = -3;
    refused.get(8).order = "SHUFFLED";
    refused.forEach(Start::send);

    assertTrue(simulations().isEmpty());
    getBackend().activate();
    assertEquals(0, runs.activeRuns());
    assertTrue(simulations().isEmpty());
  }

  @Test
  void aRunningRunCanBeStoppedAndAnEndedOneCannot() throws InterruptedException {
    startBackend();
    Start start = new Start();
    start.speed = 1;
    start.red = 50;
    start.blue = 50;
    start.send();
    long id = simulation("Simulation 1").getGemId();
    publishUntil(() -> slots(simulation("Simulation 1")).get(0).isPresentResult(), 5_000);

    CommandManager.executeCommand(new RestartSimulation(id));
    assertEquals(1, simulations().size(), "a running run cannot be restarted");

    long before = System.currentTimeMillis();
    CommandManager.executeCommand(new StopSimulation(id));
    finish("Simulation 1");
    assertTrue(System.currentTimeMillis() - before < 1_500);

    Simulation stopped = simulation("Simulation 1");
    assertEquals(SimulationState.FAILED, stopped.getState());
    assertEquals("Stopped by user", stopped.getFailureReason());
    assertEquals(1, stopped.getCountMachines());
    SimMachine sorting = slots(stopped).get(0);
    assertEquals(SimSlotState.ERROR, sorting.getCurrentState());
    assertEquals(0, sorting.getResult().getDuration());
    assertTrue(sorting.getActionLog().endsWith("Stopped by user"), sorting.getActionLog());
    assertFalse(slots(stopped).get(1).isPresentResult());

    List<String> results = plantResults(stopped);
    CommandManager.executeCommand(new StopSimulation(id));
    getBackend().activate();
    writer.runPending();
    getClients(0).activate();
    assertEquals(results, plantResults(simulation("Simulation 1")));
  }

  @Test
  void aRestartRepeatsTheRunAndKeepsTheOldOne() throws InterruptedException {
    startBackend();
    Start start = new Start();
    start.speed = 1000;
    start.red = 5;
    start.blue = 5;
    start.order = "RANDOM";
    start.errors = 5;
    start.retries = 20;
    start.recovery = 1;
    start.send();
    finish("Simulation 1");
    long first = simulation("Simulation 1").getGemId();
    int seed = simulation("Simulation 1").getConfig().getRandomSeed();
    List<String> results = plantResults(simulation("Simulation 1"));

    CommandManager.executeCommand(new RestartSimulation(first));
    assertEquals(2, simulations().size());
    finish("Simulation 1");

    Simulation second = simulation("Simulation 1");
    assertTrue(second.getGemId() != first);
    assertEquals(seed, second.getConfig().getRandomSeed());
    assertEquals(results, plantResults(second));
    for (Simulation simulation : simulations()) {
      if (simulation.getGemId() == first) {
        assertEquals(results, plantResults(simulation), "the old run is unchanged");
      }
    }
  }

  @Test
  void logsAndDurationArriveWhileTheRunGoesOn() throws InterruptedException {
    startBackend();
    Start start = new Start();
    start.speed = 1;
    start.verbose = true;
    start.send();

    publishUntil(() -> simulation("Simulation 1").getDuration() >= 2
        && slots(simulation("Simulation 1")).get(0).getActionLog().contains("State DETECT_COLOR"), 5_000);
    assertEquals(SimulationState.RUNNING, simulation("Simulation 1").getState());
  }

  @Test
  void aThousandGripperWorkpiecesArePublishedInUnderThreeSeconds() throws InterruptedException {
    startBackend();
    Start start = new Start();
    start.speed = 10_000;
    start.all = false;
    start.keys = "vacuumGripper-1";
    start.red = 500;
    start.blue = 500;
    long before = System.currentTimeMillis();
    start.send();
    finish("Simulation 1");
    long took = System.currentTimeMillis() - before;

    assertTrue(took < 3_000, "took " + took + " ms");
    assertEquals(1000, slots(simulation("Simulation 1")).get(0).getResult().getProcessedPackagesCount());
  }

  @Test
  void runsDoNotTouchTheMonitoredMachines() throws InterruptedException {
    startBackend();
    getBackend().activate();
    DtpsServerApplication.createInitialGlobalStats();
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
    List<String> before = monitoring();
    getClients(0).activate();
    Start start = new Start();
    start.speed = 1000;
    start.errors = 100;
    start.nonRecoverable = 100;
    start.send();
    finish("Simulation 1");

    assertEquals(SimulationState.FAILED, simulation("Simulation 1").getState());
    assertFalse(slots(simulation("Simulation 1")).get(1).isPresentResult());
    getBackend().activate();
    assertEquals(before, monitoring());
  }

  private static List<String> monitoring() {
    List<String> values = new ArrayList<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      values.add(machine.getDisplayName() + " " + machine.getState() + " " + machine.getLastMaintenance() + " "
          + machine.getMaintenanceDue());
    }
    for (GlobalStats stats : DtpsManager.getGlobalStatsList()) {
      values.add(stats.getHealthScore() + " " + stats.getTotalCo2Emissions() + " "
          + stats.getTotalEnergyConsumption());
    }
    return values;
  }
}
