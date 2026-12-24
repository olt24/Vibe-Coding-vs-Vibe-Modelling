/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.PackageOrder;
import dtps.SimConfig;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RunRulesTest extends DtpsMockTestSetup {

  RunRulesTest() {
    super(ClientSetup.of(0));
  }

  @Test
  void readsOnlyWholeNumbersUpToTheLargestSeed() {
    assertEquals(0, RunForm.wholeNumber("0"));
    assertEquals(42, RunForm.wholeNumber(" 42 "));
    assertEquals(Integer.MAX_VALUE, RunForm.wholeNumber("2147483647"));
    for (String wrong : new String[] {null, "", " ", "-1", "1.5", "1e3", "abc", "2147483648", "99999999999"}) {
      assertEquals(-1, RunForm.wholeNumber(wrong), "" + wrong);
    }
  }

  private static String problem(String speed, String chance, String share, String retries, String recovery,
      String red, String blue, String seed) {
    return RunForm.problem("Run", speed, false, "", chance, share, retries, recovery, red, blue, seed);
  }

  @Test
  void namesTheFieldWhoseValueIsOutsideItsRange() {
    assertEquals("", problem("1", "100", "100", "0", "0", "0", "1", "2147483647"));
    assertEquals("Speed modifier: choose a value from the list.", problem("3", "0", "0", "2", "10", "1", "1", "0"));
    assertEquals("Red workpieces must be a whole number of 0 or more.",
        problem("1", "0", "0", "2", "10", "-1", "1", "0"));
    assertEquals("Blue workpieces must be a whole number of 0 or more.",
        problem("1", "0", "0", "2", "10", "1", "", "0"));
    assertEquals("Error chance must be a whole number from 0 to 100 %.",
        problem("1", "-5", "0", "2", "10", "1", "1", "0"));
    assertEquals("Non-recoverable share must be a whole number from 0 to 100 %.",
        problem("1", "0", "101", "2", "10", "1", "1", "0"));
    assertEquals("Retries per workpiece must be a whole number of 0 or more.",
        problem("1", "0", "0", "1.5", "10", "1", "1", "0"));
    assertEquals("Recovery time must be a whole number of seconds, 0 or more.",
        problem("1", "0", "0", "2", "x", "1", "1", "0"));
    assertEquals("Seed must be a whole number from 0 to 2147483647.",
        problem("1", "0", "0", "2", "10", "1", "1", "2147483648"));
    assertEquals("There are too many workpieces.",
        problem("1", "0", "0", "2", "10", "2147483647", "1", "0"));
  }

  @Test
  void listsTheChosenMachineKeysInLineOrder() {
    assertEquals("", RunForm.machineKeys(false, false, false, false, false, false));
    assertEquals("sortingLine,vacuumGripper-1,conveyorBelt,vacuumGripper-2,multiProcessing,highBay",
        RunForm.machineKeys(true, true, true, true, true, true));
    assertEquals("vacuumGripper-2,highBay", RunForm.machineKeys(false, false, false, true, false, true));
  }

  @Test
  void wordsTheSummaryOfARunByItsStateAndReason() {
    assertEquals("running for 3 s", RunDetailsText.summary(SimulationState.RUNNING, "", 3));
    assertEquals("completed in 1 s", RunDetailsText.summary(SimulationState.FINISHED, "", 1));
    assertEquals("failed after 2 s: highBay: Overheated",
        RunDetailsText.summary(SimulationState.FAILED, "highBay: Overheated", 2));
    assertEquals("stopped by user after 5 s",
        RunDetailsText.summary(SimulationState.FAILED, "Stopped by user", 5));
    assertEquals("857.1 pkg/h", RunDetailsText.throughput(857.142857));
    assertEquals("0.0 pkg/h", RunDetailsText.throughput(0));
    assertEquals("900.0 pkg/h", RunDetailsText.throughput(899.96));
  }

  private static String lines(int first, int last) {
    List<String> lines = new ArrayList<>();
    for (int i = first; i <= last; i++) {
      lines.add("line " + i);
    }
    return String.join("\n", lines);
  }

  @Test
  void showsAtMost400LogLines() {
    assertEquals("", RunDetailsText.shownLog(null));
    assertEquals(lines(1, 400), RunDetailsText.shownLog(lines(1, 400)));
    assertEquals("2 lines skipped\n" + lines(3, 401), RunDetailsText.shownLog(lines(1, 401)));
    // a log that already counts skipped lines keeps counting them
    String counted = "10 lines skipped\n" + lines(1, 401);
    String shown = RunDetailsText.shownLog(counted);
    assertEquals("12 lines skipped\n" + lines(3, 401), shown);
    assertEquals(400, shown.split("\n").length);
  }

  private static Simulation run(String name, SimulationState state, String startTime) {
    SimConfig config = DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0)
        .nonRecoverableErrorChance(0.0).maxRetriesPerPackage(0).errorRecoveryTimeMs(0L).randomSeed(1)
        .redPackagesCount(1).bluePackagesCount(0).packageOrder(PackageOrder.RANDOM).verboseLog(false)
        .processName("").build().orElseThrow();
    return DtpsManager.simulationBuilder().simulationId("").name(name).state(state).failureReason("")
        .fullSimulation(true).machineKeys("").startTime(startTime).duration(0).totalConsumption(0)
        .avgConsumption(0).countMachines(6).config(config).build().orElseThrow();
  }

  private static List<Simulation> sample() {
    List<Simulation> runs = new ArrayList<>();
    runs.add(run("beta", SimulationState.FINISHED, "2026-03-01T10:00:00.000"));
    runs.add(run("alpha", SimulationState.FAILED, "2026-03-01T11:00:00.000"));
    runs.add(run("Gamma", SimulationState.RUNNING, "2026-03-01T09:00:00.000"));
    runs.add(run("beta", SimulationState.FINISHED, "2026-03-02T08:00:00.000"));
    return runs;
  }

  private static String order(List<Simulation> runs, String filter, String key, String direction) {
    List<String> entries = new ArrayList<>();
    for (Simulation run : RunListing.select(runs, filter, key, direction)) {
      entries.add(run.getName() + "@" + run.getStartTime().substring(8, 13));
    }
    return String.join(" ", entries);
  }

  @Test
  void sortsByStartTimeStatusAndNameInBothDirections() {
    getBackend().activate();
    List<Simulation> runs = sample();

    assertEquals("beta@02T08 alpha@01T11 beta@01T10 Gamma@01T09", order(runs, "all", "startTime", "descending"));
    assertEquals("Gamma@01T09 beta@01T10 alpha@01T11 beta@02T08", order(runs, "all", "startTime", "ascending"));
    assertEquals("Gamma@01T09 beta@02T08 beta@01T10 alpha@01T11", order(runs, "all", "status", "ascending"));
    assertEquals("alpha@01T11 beta@02T08 beta@01T10 Gamma@01T09", order(runs, "all", "status", "descending"));
    assertEquals("alpha@01T11 beta@02T08 beta@01T10 Gamma@01T09", order(runs, "all", "name", "ascending"));
    assertEquals("Gamma@01T09 beta@02T08 beta@01T10 alpha@01T11", order(runs, "all", "name", "descending"));
    assertEquals(4, runs.size());
    assertEquals("beta", runs.get(0).getName(), "the given list is not reordered");
  }

  @Test
  void filtersByStatus() {
    getBackend().activate();
    List<Simulation> runs = sample();

    assertEquals("beta@02T08 beta@01T10", order(runs, "finished", "startTime", "descending"));
    assertEquals("alpha@01T11", order(runs, "failed", "startTime", "descending"));
    assertEquals("Gamma@01T09", order(runs, "running", "startTime", "descending"));
    assertEquals("", order(null, "all", "startTime", "descending"));
  }
}
