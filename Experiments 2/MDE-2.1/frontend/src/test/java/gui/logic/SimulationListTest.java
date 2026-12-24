/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimPackageOrder;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Texts, filter and sort of the list of runs (SRS SIM-4, I-25). */
class SimulationListTest extends DtpsMockTestSetup {

  SimulationListTest() {
    super(ClientSetup.of(0));
  }

  private static Simulation run(String name, SimulationState state, boolean full, String startTime) {
    SimConfig config = DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0)
        .nonRecoverableErrorChance(0.0).maxRetriesPerPackage(2).errorRecoveryTimeMs(10_000L).randomSeed(1)
        .redPackagesCount(1).bluePackagesCount(1).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false)
        .processName("").build().orElseThrow();
    return DtpsManager.simulationBuilder().simulationId("0").name(name).state(state).failureReason("")
        .fullSimulation(full).machineKeys(full ? "" : "highBay").startTime(startTime).duration(0)
        .totalConsumption(0).avgConsumption(0).countMachines(0).config(config).build().orElseThrow();
  }

  private static List<String> names(List<Simulation> runs) {
    List<String> names = new ArrayList<>();
    for (Simulation run : runs) {
      names.add(run.getName());
    }
    return names;
  }

  /** Five runs, loaded in an order that is neither by time nor by name. */
  private static List<Simulation> runs() {
    List<Simulation> runs = new ArrayList<>();
    runs.add(run("beta", SimulationState.FINISHED, true, "2026-12-01T10:00:02.000"));
    runs.add(run("Alpha", SimulationState.RUNNING, false, "2026-12-01T10:00:04.000"));
    runs.add(run("gamma", SimulationState.FAILED, false, "2026-12-01T10:00:01.000"));
    runs.add(run("delta", SimulationState.FINISHED, true, "2026-12-01T10:00:03.000"));
    runs.add(run("Echo", SimulationState.RUNNING, true, "2026-12-01T10:00:05.000"));
    return runs;
  }

  @Test
  void statusAndModeAreTexts() {
    List<Simulation> runs = runs();
    assertEquals("Finished", SimulationList.statusText(runs.get(0)));
    assertEquals("Running", SimulationList.statusText(runs.get(1)));
    assertEquals("Failed", SimulationList.statusText(runs.get(2)));
    assertEquals("Full", SimulationList.modeText(runs.get(0)));
    assertEquals("Partial", SimulationList.modeText(runs.get(1)));
  }

  @Test
  void theDefaultIsNewestFirstAndAllRuns() {
    assertEquals(List.of("Echo", "Alpha", "delta", "beta", "gamma"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_START_TIME, false)));
  }

  @Test
  void sortedByStartTimeAscendingOldestFirst() {
    assertEquals(List.of("gamma", "beta", "delta", "Alpha", "Echo"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_START_TIME, true)));
  }

  @Test
  void sortedByStatusRunningFinishedFailedAndReversed() {
    assertEquals(List.of("Echo", "Alpha", "delta", "beta", "gamma"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_STATUS, true)),
        "equal status: newest first");
    assertEquals(List.of("gamma", "delta", "beta", "Echo", "Alpha"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_STATUS, false)),
        "reversed groups, equal status still newest first");
  }

  @Test
  void sortedByNameWithoutRegardToCase() {
    assertEquals(List.of("Alpha", "beta", "delta", "Echo", "gamma"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_NAME, true)));
    assertEquals(List.of("gamma", "Echo", "delta", "beta", "Alpha"),
        names(SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_NAME, false)));
  }

  @Test
  void everyFilterKeepsOnlyItsStatus() {
    assertEquals(List.of("Echo", "Alpha"),
        names(SimulationList.select(runs(), SimulationList.RUNNING, SimulationList.BY_START_TIME, false)));
    assertEquals(List.of("delta", "beta"),
        names(SimulationList.select(runs(), SimulationList.FINISHED, SimulationList.BY_START_TIME, false)));
    assertEquals(List.of("gamma"),
        names(SimulationList.select(runs(), SimulationList.FAILED, SimulationList.BY_START_TIME, false)));
    assertEquals(5, SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_NAME, true).size());
    assertEquals(5, SimulationList.select(runs(), null, null, false).size(), "no choice: all, newest first");
  }

  @Test
  void equalValuesGoNewestFirstWhateverTheDirection() {
    List<Simulation> same = new ArrayList<>();
    same.add(run("same", SimulationState.FINISHED, true, "2026-12-01T10:00:00.000"));
    same.add(run("same", SimulationState.FINISHED, true, "2026-12-01T10:00:00.000"));
    same.add(run("same", SimulationState.FINISHED, true, "2026-12-01T10:00:00.000"));
    for (boolean ascending : new boolean[] {true, false}) {
      List<Simulation> sorted = SimulationList.select(same, SimulationList.ALL, SimulationList.BY_NAME, ascending);
      assertTrue(sorted.get(0).getGemId() > sorted.get(1).getGemId());
      assertTrue(sorted.get(1).getGemId() > sorted.get(2).getGemId());
    }
  }

  @Test
  void theGivenListIsLeftAloneAndNullGivesNothing() {
    List<Simulation> given = runs();
    List<Simulation> before = new ArrayList<>(given);
    SimulationList.select(given, SimulationList.FAILED, SimulationList.BY_NAME, true);
    assertEquals(before, given);
    assertEquals(0, SimulationList.select(null, SimulationList.ALL, SimulationList.BY_NAME, true).size());
  }

  @Test
  void aChangeOfStatusMovesTheRunInTheNextSelection() {
    List<Simulation> runs = runs();
    runs.get(4).setState(SimulationState.FAILED);
    assertEquals(List.of("Alpha"),
        names(SimulationList.select(runs, SimulationList.RUNNING, SimulationList.BY_START_TIME, false)));
    assertEquals(List.of("Echo", "gamma"),
        names(SimulationList.select(runs, SimulationList.FAILED, SimulationList.BY_START_TIME, false)));
  }

  @Test
  void theSameRunsInTheSameOrderAreRecognised() {
    List<Simulation> a = SimulationList.select(runs(), SimulationList.ALL, SimulationList.BY_NAME, true);
    List<Simulation> b = new ArrayList<>(a);
    assertTrue(SimulationList.sameRuns(a, b));
    b.remove(0);
    assertEquals(false, SimulationList.sameRuns(a, b));
  }
}
