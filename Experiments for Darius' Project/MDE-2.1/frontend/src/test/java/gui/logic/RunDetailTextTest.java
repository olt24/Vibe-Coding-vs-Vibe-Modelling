/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimCranePosition;
import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.SimMachineState;
import dtps.SimPackageOrder;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.SimTurntablePosition;
import dtps.simulation.SlotKey;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The summary, the slots and the log cut of a run's details (SIM-5, SIM-7, MOD-7, PER-5). */
class RunDetailTextTest extends DtpsMockTestSetup {

  RunDetailTextTest() {
    super(ClientSetup.of(0));
  }

  private static SimConfig config(String process, int red, int blue) {
    return DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0).nonRecoverableErrorChance(0.0)
        .maxRetriesPerPackage(2).errorRecoveryTimeMs(10_000L).randomSeed(1).redPackagesCount(red)
        .bluePackagesCount(blue).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false)
        .processName(process).build().orElseThrow();
  }

  private static Simulation run(SimulationState state, String reason, int duration, boolean full) {
    return DtpsManager.simulationBuilder().simulationId("7").name("r").state(state).failureReason(reason)
        .fullSimulation(full).machineKeys(full ? "" : "highBay").startTime("2026-12-01T10:00:00.000")
        .duration(duration).totalConsumption(0).avgConsumption(0).countMachines(0).config(config("", 2, 3))
        .build().orElseThrow();
  }

  /** A slot of the machine type of a process, in INIT without a result. */
  private static SimMachine slot(SlotKey key) {
    SimConfig config = config(key.processName(), 2, 3);
    String name = key.machineName();
    switch (key) {
      case SORTING_LINE:
        return DtpsManager.simSortingLineBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).build().orElseThrow();
      case VACUUM_GRIPPER_1:
      case VACUUM_GRIPPER_2:
        return DtpsManager.simVacuumGripperBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).itemGrabbed(false).build().orElseThrow();
      case CONVEYOR_BELT:
        return DtpsManager.simConveyorBeltBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).build().orElseThrow();
      case MULTI_PROCESSING:
        return DtpsManager.simMultiProcessingBuilder().name(name).currentState(SimMachineState.INIT)
            .running(false).actionLog("").config(config).ovenLight(false).itemInOven(false).sawRunning(false)
            .turntablePosition(SimTurntablePosition.VACUUM).build().orElseThrow();
      default:
        return DtpsManager.simHighBayBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).itemOnCantilever(false).cranePosition(SimCranePosition.HOME)
            .storedItems(0).build().orElseThrow();
    }
  }

  private static String lines(int count) {
    StringBuilder text = new StringBuilder();
    for (int i = 1; i <= count; i++) {
      text.append(i == 1 ? "" : "\n").append("line ").append(i);
    }
    return text.toString();
  }

  @Test
  void theFourSummaries() {
    assertEquals("Running for 12 s", RunDetailText.summaryText(run(SimulationState.RUNNING, "", 12, true)));
    assertEquals("Completed in 1 s", RunDetailText.summaryText(run(SimulationState.FINISHED, "", 1, true)));
    assertEquals("Failed after 3 s: sortingLine: Not enough power",
        RunDetailText.summaryText(run(SimulationState.FAILED, "sortingLine: Not enough power", 3, true)));
    assertEquals("Stopped by user after 5 s",
        RunDetailText.summaryText(run(SimulationState.FAILED, "Stopped by user", 5, true)));
  }

  @Test
  void aFailureWithoutAReasonHasNoColon() {
    assertEquals("Failed after 2 s", RunDetailText.summaryText(run(SimulationState.FAILED, "", 2, true)));
  }

  @Test
  void theRunsIdModeAndOffers() {
    Simulation full = run(SimulationState.RUNNING, "", 0, true);
    Simulation partial = run(SimulationState.FINISHED, "", 1, false);
    assertEquals("7", RunDetailText.idText(full));
    assertEquals("Full", RunDetailText.modeText(full));
    assertEquals("Partial", RunDetailText.modeText(partial));
    assertTrue(RunDetailText.isRunning(full));
    assertFalse(RunDetailText.hasEnded(full));
    assertFalse(RunDetailText.isRunning(partial));
    assertTrue(RunDetailText.hasEnded(partial));
    assertTrue(RunDetailText.hasEnded(run(SimulationState.FAILED, "x", 1, true)));
  }

  @Test
  void aRunThatHasNotArrivedHasEmptyTexts() {
    assertEquals("", RunDetailText.summaryText(null));
    assertEquals("", RunDetailText.idText(null));
    assertEquals("", RunDetailText.modeText(null));
    assertFalse(RunDetailText.isRunning(null));
    assertFalse(RunDetailText.hasEnded(null));
    assertEquals("", RunDetailText.slotKey(null));
    assertEquals("", RunDetailText.stateText((SimMachine) null));
    assertEquals("0 / 0", RunDetailText.processedText(null, null));
    assertEquals(List.of(), RunDetailText.inLineOrder(null));
    assertEquals("", RunDetailText.logText(null));
    assertEquals(0, RunDetailText.lineCount(null));
  }

  @Test
  void theProcessNamesAndSlotKeysAreThoseOfTheBackend() {
    List<String> processes = Arrays.stream(SlotKey.values()).map(SlotKey::processName).toList();
    assertEquals(processes, RunDetailText.processNames());
    for (SlotKey key : SlotKey.values()) {
      assertEquals(key.key(), RunDetailText.slotKey(slot(key)), key.name());
    }
  }

  @Test
  void theTwoGrippersAreToldApartByTheirProcess() {
    SimMachine first = slot(SlotKey.VACUUM_GRIPPER_1);
    SimMachine second = slot(SlotKey.VACUUM_GRIPPER_2);
    assertEquals(first.getName(), second.getName());
    assertEquals("vacuumGripper-1", RunDetailText.slotKey(first));
    assertEquals("vacuumGripper-2", RunDetailText.slotKey(second));
  }

  @Test
  void slotsComeInLineOrderWhateverOrderTheyArrive() {
    List<SimMachine> arrived = new ArrayList<>();
    for (SlotKey key : new SlotKey[] {SlotKey.HIGH_BAY, SlotKey.VACUUM_GRIPPER_2, SlotKey.SORTING_LINE,
        SlotKey.VACUUM_GRIPPER_1, SlotKey.MULTI_PROCESSING, SlotKey.CONVEYOR_BELT}) {
      arrived.add(slot(key));
    }
    List<String> keys = new ArrayList<>();
    for (SimMachine slot : RunDetailText.inLineOrder(arrived)) {
      keys.add(RunDetailText.slotKey(slot));
    }
    assertEquals(Arrays.asList(SimulationForm.SLOT_KEYS), keys);
    assertEquals("highBay", arrived.get(0).getName(), "the given list is left alone");
  }

  @Test
  void processedIsZeroBeforeTheSlotStartsAndTheResultAfterwards() {
    Simulation run = run(SimulationState.RUNNING, "", 0, true);
    SimMachine slot = slot(SlotKey.SORTING_LINE);
    assertEquals("0 / 5", RunDetailText.processedText(slot, run), "red 2 + blue 3, no result yet");

    SimMachineResult result = DtpsManager.simMachineResultBuilder().simMachineResultId("1")
        .machineName("sortingLine").processedPackagesCount(4).errorCount(0).downtimeMs(0L)
        .simulatedDurationMs(0L).realDurationMs(0L).duration(0).consumption(0L).throughput(0.0).build()
        .orElseThrow();
    slot.setResult(result);
    assertEquals("4 / 5", RunDetailText.processedText(slot, run));
  }

  @Test
  void everyStateHasItsName() {
    for (SimMachineState state : SimMachineState.values()) {
      assertEquals(state.name(), RunDetailText.stateText(state));
    }
    assertEquals("", RunDetailText.stateText((SimMachineState) null));
  }

  @Test
  void aShortLogIsKeptAsItIs() {
    assertEquals("", RunDetailText.logText(""));
    assertEquals("one", RunDetailText.logText("one"));
    String exact = lines(UiConstants.MAX_LOG_LINES);
    assertEquals(exact, RunDetailText.logText(exact), "exactly 400 lines are not cut");
  }

  @Test
  void aLongLogKeepsItsNewestLinesAndAFirstLineThatCountsTheDroppedOnes() {
    String cut = RunDetailText.logText(lines(UiConstants.MAX_LOG_LINES + 10));
    String[] shown = cut.split("\n");
    assertEquals(UiConstants.MAX_LOG_LINES, shown.length);
    assertEquals("11 lines skipped", shown[0], "11 dropped: 10 too many, and one makes room for this line");
    assertEquals("line 12", shown[1]);
    assertEquals("line " + (UiConstants.MAX_LOG_LINES + 10), shown[shown.length - 1]);
  }

  @Test
  void aLogThatAlreadyHasASkippedLineCountsOnFromIt() {
    String log = "100 lines skipped\n" + lines(UiConstants.MAX_LOG_LINES);
    String[] shown = RunDetailText.logText(log).split("\n");
    assertEquals(UiConstants.MAX_LOG_LINES, shown.length);
    assertEquals("101 lines skipped", shown[0], "100 before, and one more line had to go");
    assertEquals("line " + UiConstants.MAX_LOG_LINES, shown[shown.length - 1]);

    assertEquals(log.substring(0, 0) + "5 lines skipped\n" + lines(10),
        RunDetailText.logText("5 lines skipped\n" + lines(10)), "within the limit: unchanged");
  }

  @Test
  void aVeryLongLogIsCutQuickly() {
    String log = lines(200_000);
    long start = System.nanoTime();
    String cut = RunDetailText.logText(log);
    long ms = (System.nanoTime() - start) / 1_000_000;
    assertEquals(UiConstants.MAX_LOG_LINES, RunDetailText.lineCount(cut));
    assertTrue(ms < 1_000, "took " + ms + " ms");
  }
}
