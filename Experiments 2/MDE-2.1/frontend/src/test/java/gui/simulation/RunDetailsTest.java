/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimCranePosition;
import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.SimMachineState;
import dtps.SimPackageOrder;
import dtps.SimTurntablePosition;
import dtps.Simulation;
import dtps.SimulationBuilder;
import dtps.SimulationCommands;
import dtps.SimulationState;
import dtps.simulation.SlotKey;
import gui.logic.ImportedConfig;
import gui.logic.SimulationConfigFile;
import gui.logic.TestJson;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The run details as a simulated client sees them: summaries, slots, collapsed logs and the
 * offered actions. Angular is not involved: layout and redrawing are checked in a browser.
 */
class RunDetailsTest extends DtpsMockTestSetup {

  /** What the details asked the backend for: "stop 12" or "restart 12". */
  private final List<String> asked = new ArrayList<>();

  RunDetailsTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void removeHandler() {
    SimulationCommands.install(null);
  }

  private static SimConfig config(String process) {
    return DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0).nonRecoverableErrorChance(0.0)
        .maxRetriesPerPackage(2).errorRecoveryTimeMs(10_000L).randomSeed(1).redPackagesCount(2)
        .bluePackagesCount(3).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false).processName(process)
        .build().orElseThrow();
  }

  private static SimMachine slot(SlotKey key, SimMachineState state, String log) {
    SimConfig config = config(key.processName());
    String name = key.machineName();
    switch (key) {
      case SORTING_LINE:
        return DtpsManager.simSortingLineBuilder().name(name).currentState(state).running(false).actionLog(log)
            .config(config).build().orElseThrow();
      case VACUUM_GRIPPER_1:
      case VACUUM_GRIPPER_2:
        return DtpsManager.simVacuumGripperBuilder().name(name).currentState(state).running(false)
            .actionLog(log).config(config).itemGrabbed(false).build().orElseThrow();
      case CONVEYOR_BELT:
        return DtpsManager.simConveyorBeltBuilder().name(name).currentState(state).running(false)
            .actionLog(log).config(config).build().orElseThrow();
      case MULTI_PROCESSING:
        return DtpsManager.simMultiProcessingBuilder().name(name).currentState(state).running(false)
            .actionLog(log).config(config).ovenLight(false).itemInOven(false).sawRunning(false)
            .turntablePosition(SimTurntablePosition.VACUUM).build().orElseThrow();
      default:
        return DtpsManager.simHighBayBuilder().name(name).currentState(state).running(false).actionLog(log)
            .config(config).itemOnCantilever(false).cranePosition(SimCranePosition.HOME).storedItems(0).build()
            .orElseThrow();
    }
  }

  private static void withResult(SimMachine slot, int processed) {
    slot.setResult(DtpsManager.simMachineResultBuilder().simMachineResultId("1").machineName(slot.getName())
        .processedPackagesCount(processed).errorCount(0).downtimeMs(0L).simulatedDurationMs(0L).realDurationMs(0L)
        .duration(0).consumption(0L).throughput(0.0).build().orElseThrow());
  }

  /** A full run whose slots arrive in a scrambled order, the first two with results. */
  private Simulation run(SimulationState state, String reason, int duration) {
    getBackend().activate();
    SimMachine bay = slot(SlotKey.HIGH_BAY, SimMachineState.INIT, "");
    SimMachine gripper2 = slot(SlotKey.VACUUM_GRIPPER_2, SimMachineState.INIT, "");
    SimMachine sorting = slot(SlotKey.SORTING_LINE, SimMachineState.ERROR, "10:00:00.000 sortingLine: sorting\n"
        + "10:00:01.000 Stopped by user");
    SimMachine gripper1 = slot(SlotKey.VACUUM_GRIPPER_1, SimMachineState.GRAB_ITEM, "10:00:00.500 grab");
    SimMachine multi = slot(SlotKey.MULTI_PROCESSING, SimMachineState.INIT, "");
    SimMachine belt = slot(SlotKey.CONVEYOR_BELT, SimMachineState.INIT, "");
    withResult(sorting, 5);
    withResult(gripper1, 2);
    SimulationBuilder builder = DtpsManager.simulationBuilder().simulationId("12").name("r").state(state)
        .failureReason(reason).fullSimulation(true).machineKeys("").startTime("2026-12-01T10:00:00.000")
        .duration(duration).totalConsumption(0).avgConsumption(0).countMachines(6).config(config(""));
    for (SimMachine slot : new SimMachine[] {bay, gripper2, sorting, gripper1, multi, belt}) {
      builder.slotsAdd(slot);
    }
    Simulation run = builder.build().orElseThrow();
    getClients(0).activate();
    return DtpsManager.getSimulationList().get(0);
  }

  private RunDetails open(Simulation run) {
    SimulationCommands.install(new SimulationCommands.Handler() {
      @Override
      public boolean start(String name, int speed, boolean all, String keys, int errorPercent, int nonRecoverable,
                           int retries, int recoverySec, int red, int blue, String order, int seed,
                           boolean verbose) {
        return false;
      }

      @Override
      public boolean stop(long simulationGemId) {
        asked.add("stop " + simulationGemId);
        return true;
      }

      @Override
      public boolean restart(long simulationGemId) {
        asked.add("restart " + simulationGemId);
        return true;
      }
    });
    RunDetails details = new RunDetails();
    details.setRun(run);
    details.init();
    return details;
  }

  private static List<String> keys(RunDetails details) {
    List<String> keys = new ArrayList<>();
    for (SimMachine slot : details.getOrderedSlots()) {
      keys.add(details.keyOf(slot));
    }
    return keys;
  }

  @Test
  void theRunsIdModeAndSummaryAreShown() {
    RunDetails details = open(run(SimulationState.RUNNING, "", 12));

    assertEquals("Run 12", details.getIdLine());
    assertEquals("Mode: Full", details.getModeLine());
    assertEquals("Running for 12 s", details.getSummaryLine());
  }

  @Test
  void theFourSummaries() {
    assertEquals("Completed in 1 s", open(run(SimulationState.FINISHED, "", 1)).getSummaryLine());
  }

  @Test
  void aFailedRunNamesItsReason() {
    assertEquals("Failed after 3 s: sortingLine: Not enough power",
        open(run(SimulationState.FAILED, "sortingLine: Not enough power", 3)).getSummaryLine());
  }

  @Test
  void aStoppedRunIsToldFromAFailedOne() {
    assertEquals("Stopped by user after 5 s",
        open(run(SimulationState.FAILED, "Stopped by user", 5)).getSummaryLine());
  }

  @Test
  void theSlotsComeInLineOrderWithTheirTexts() {
    RunDetails details = open(run(SimulationState.RUNNING, "", 2));

    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
        "highBay"), keys(details));
    List<SimMachine> slots = details.getOrderedSlots();
    assertEquals("5 / 5", details.processedOf(slots.get(0)));
    assertEquals("ERROR", details.stateOf(slots.get(0)));
    assertEquals("2 / 5", details.processedOf(slots.get(1)));
    assertEquals("GRAB_ITEM", details.stateOf(slots.get(1)));
    for (int i = 2; i < 6; i++) {
      assertEquals("0 / 5", details.processedOf(slots.get(i)), "not started: " + keys(details).get(i));
      assertEquals("INIT", details.stateOf(slots.get(i)));
    }
  }

  @Test
  void theListOfSlotsIsTheSameInstanceWhileNothingChanges() {
    RunDetails details = open(run(SimulationState.RUNNING, "", 2));
    assertSame(details.getOrderedSlots(), details.getOrderedSlots());
  }

  @Test
  void everyLogIsCollapsedUntilItsToggleIsUsed() {
    RunDetails details = open(run(SimulationState.RUNNING, "", 2));
    List<SimMachine> slots = details.getOrderedSlots();
    for (SimMachine slot : slots) {
      assertFalse(details.isLogOpen(slot), details.keyOf(slot));
      assertEquals("Show log", details.toggleLabel(slot));
    }

    details.toggleLog(slots.get(0)).accept(null);
    assertTrue(details.isLogOpen(slots.get(0)));
    assertEquals("Hide log", details.toggleLabel(slots.get(0)));
    assertEquals("10:00:00.000 sortingLine: sorting\n10:00:01.000 Stopped by user", details.logOf(slots.get(0)));
    for (int i = 1; i < 6; i++) {
      assertFalse(details.isLogOpen(slots.get(i)), "only that slot's log opens: " + details.keyOf(slots.get(i)));
    }

    details.toggleLog(slots.get(3)).accept(null);
    assertTrue(details.isLogOpen(slots.get(0)) && details.isLogOpen(slots.get(3)));
    details.toggleLog(slots.get(0)).accept(null);
    assertFalse(details.isLogOpen(slots.get(0)));
    assertTrue(details.isLogOpen(slots.get(3)));
  }

  @Test
  void aLongLogIsShownWithAtMost400Lines() {
    RunDetails details = open(run(SimulationState.RUNNING, "", 2));
    SimMachine slot = details.getOrderedSlots().get(2);
    StringBuilder log = new StringBuilder("5 lines skipped");
    for (int i = 0; i < 399; i++) {
      log.append("\nline ").append(i);
    }
    getBackend().activate();
    slot.setActionLog(log.toString() + "\nmore\nmore two");
    getClients(0).activate();

    String[] shown = details.logOf(slot).split("\n");
    assertEquals(400, shown.length);
    assertEquals("7 lines skipped", shown[0]);
    assertEquals("more two", shown[399]);
  }

  @Test
  void stopIsOfferedOnlyWhileTheRunWorksAndRestartOnlyOnceItHasEnded() {
    RunDetails running = open(run(SimulationState.RUNNING, "", 1));
    assertTrue(running.isWorking());
    assertFalse(running.isEnded());

    getBackend().activate();
    DtpsManager.getSimulationList().get(0).setState(SimulationState.FINISHED);
    getClients(0).activate();
    assertFalse(running.isWorking());
    assertTrue(running.isEnded());

    getBackend().activate();
    DtpsManager.getSimulationList().get(0).setState(SimulationState.FAILED);
    getClients(0).activate();
    assertFalse(running.isWorking());
    assertTrue(running.isEnded());
  }

  @Test
  void theActionsAskForTheRunsIdentifier() {
    Simulation run = run(SimulationState.RUNNING, "", 1);
    RunDetails details = open(run);

    details.stopRun().accept(null);
    details.restartRun().accept(null);

    assertEquals(List.of("stop " + run.getGemId(), "restart " + run.getGemId()), asked);
  }

  @Test
  void detailsWithoutARunAreEmptyAndOfferNothing() {
    RunDetails details = new RunDetails();
    details.init();

    assertEquals("", details.getIdLine());
    assertEquals("", details.getModeLine());
    assertEquals("", details.getSummaryLine());
    assertFalse(details.isWorking());
    assertFalse(details.isEnded());
    assertEquals(0, details.getOrderedSlots().size());
    details.stopRun().accept(null);
    assertEquals(List.of(), asked);
  }

  @Test
  void theExportOffersTheRunsFileNameAndConfiguration() {
    RunDetails details = open(run(SimulationState.FINISHED, "", 1));

    assertEquals("r.json", details.getExportFileName());
    ImportedConfig config = SimulationConfigFile.read(TestJson.flatten(details.getExportText()));
    assertEquals(List.of(), config.messages);
    assertEquals("r", config.simulationName);
    assertTrue(config.allMachines);
    assertEquals(2, config.redPackagesCount);
    assertEquals(3, config.bluePackagesCount);
  }

  @Test
  void detailsWithoutARunOfferNoFile() {
    RunDetails details = new RunDetails();
    details.init();

    assertEquals(".json", details.getExportFileName());
    assertEquals("", details.getExportText());
  }
}
