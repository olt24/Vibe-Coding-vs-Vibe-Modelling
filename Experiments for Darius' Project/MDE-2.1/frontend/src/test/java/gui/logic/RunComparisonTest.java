/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimCranePosition;
import dtps.SimMachine;
import dtps.SimMachineState;
import dtps.SimPackageOrder;
import dtps.SimTurntablePosition;
import dtps.Simulation;
import dtps.SimulationBuilder;
import dtps.SimulationState;
import dtps.simulation.SlotKey;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The aggregates and texts of the comparison (SRS SIM-10, Table 4.3, AC-5, AC-6). */
class RunComparisonTest extends DtpsMockTestSetup {

  RunComparisonTest() {
    super(ClientSetup.of(0));
  }

  private static String text(Simulation run, String label) {
    return RunComparison.valueText(run, label);
  }

  @Test
  void ac5TheAggregatesOfTheFullRun() {
    Simulation run = TestRuns.ac5();

    assertEquals("Finished", text(run, RunComparison.STATUS));
    assertEquals("Full", text(run, RunComparison.MODE));
    assertEquals("1 s", text(run, RunComparison.DURATION));
    assertEquals("144 Wh", text(run, RunComparison.TOTAL_CONSUMPTION));
    assertEquals("24 Wh", text(run, RunComparison.AVERAGE_CONSUMPTION));
    assertEquals("548.6 pkg/h", text(run, RunComparison.AVERAGE_THROUGHPUT));
    assertEquals("0 s", text(run, RunComparison.TOTAL_DOWNTIME));
    assertEquals("12", text(run, RunComparison.PROCESSED));
    assertEquals("0", text(run, RunComparison.ERRORS));
    assertEquals("6", text(run, RunComparison.MACHINES));
  }

  @Test
  void ac6TheAggregatesOfThePartialRun() {
    Simulation run = TestRuns.ac6();

    assertEquals("Partial", text(run, RunComparison.MODE));
    assertEquals("5 s", text(run, RunComparison.DURATION));
    assertEquals("120 Wh", text(run, RunComparison.TOTAL_CONSUMPTION));
    assertEquals("60 Wh", text(run, RunComparison.AVERAGE_CONSUMPTION));
    assertEquals("579.6 pkg/h", text(run, RunComparison.AVERAGE_THROUGHPUT));
    assertEquals("10", text(run, RunComparison.PROCESSED));
    assertEquals("2", text(run, RunComparison.MACHINES));
  }

  @Test
  void theAverageThroughputIsTheMeanOfTheUnroundedValues() {
    // 0.04, 0.04 and 0.12: the mean is 0.0667 (0.1); the mean of the rounded values would be 0.0333 (0.0)
    SlotKey[] slots = {SlotKey.SORTING_LINE, SlotKey.CONVEYOR_BELT, SlotKey.HIGH_BAY};
    Simulation run = TestRuns.run("r", true, 1, 0, 0, 3, slots,
        new TestRuns.Result(SlotKey.SORTING_LINE, 1, 0, 0, 1, 1, 1, 0, 0.04),
        new TestRuns.Result(SlotKey.CONVEYOR_BELT, 1, 0, 0, 1, 1, 1, 0, 0.04),
        new TestRuns.Result(SlotKey.HIGH_BAY, 1, 0, 0, 1, 1, 1, 0, 0.12));

    assertEquals(0.2 / 3, RunComparison.averageThroughput(run), 1e-12);
    assertEquals("0.1 pkg/h", text(run, RunComparison.AVERAGE_THROUGHPUT));
  }

  @Test
  void onlyTheMachinesThatHaveAResultCount() {
    SlotKey[] slots = {SlotKey.SORTING_LINE, SlotKey.VACUUM_GRIPPER_1, SlotKey.CONVEYOR_BELT};
    Simulation run = TestRuns.run("r", true, 1, 2, 2, 3, slots,
        new TestRuns.Result(SlotKey.SORTING_LINE, 3, 1, 2_000, 500, 5, 1, 2, 300.0));

    assertEquals(300.0, RunComparison.averageThroughput(run));
    assertEquals(3, RunComparison.processed(run));
    assertEquals(1, RunComparison.errors(run));
    assertEquals(2_000L, RunComparison.totalDowntimeMs(run));
    assertEquals(1, RunComparison.slotsWithResult(run).size());
    assertEquals("3", RunComparison.processedOf(RunComparison.slotsWithResult(run).get(0)));
  }

  @Test
  void theSumsAddUpTheMachines() {
    SlotKey[] slots = {SlotKey.CONVEYOR_BELT, SlotKey.SORTING_LINE};
    Simulation run = TestRuns.run("r", false, 3, 0, 0, 2, slots,
        new TestRuns.Result(SlotKey.SORTING_LINE, 4, 2, 12_000, 500, 5, 1, 2, 10.0),
        new TestRuns.Result(SlotKey.CONVEYOR_BELT, 1, 3, 18_000, 500, 5, 1, 2, 20.0));

    assertEquals(5, RunComparison.processed(run));
    assertEquals(5, RunComparison.errors(run));
    assertEquals(30_000L, RunComparison.totalDowntimeMs(run));
    assertEquals("30 s", text(run, RunComparison.TOTAL_DOWNTIME));
    assertEquals(15.0, RunComparison.averageThroughput(run));
  }

  @Test
  void aRunWithoutResultsHasZeroAggregates() {
    Simulation run = TestRuns.run("r", true, 0, 0, 0, 0, new SlotKey[] {SlotKey.SORTING_LINE, SlotKey.HIGH_BAY});

    assertEquals("0.0 pkg/h", text(run, RunComparison.AVERAGE_THROUGHPUT));
    assertEquals("0 s", text(run, RunComparison.TOTAL_DOWNTIME));
    assertEquals("0", text(run, RunComparison.PROCESSED));
    assertEquals("0", text(run, RunComparison.ERRORS));
    assertEquals(List.of(), RunComparison.slotsWithResult(run));
    assertEquals(List.of(), RunComparison.slotsWithResult(TestRuns.run("r", true, 0, 0, 0, 0, new SlotKey[] {})));
  }

  @Test
  void noRunGivesEmptyTextsAndZeroes() {
    for (String label : RunComparison.labels()) {
      assertEquals("", RunComparison.valueText(null, label), label);
    }
    assertEquals(0.0, RunComparison.averageThroughput(null));
    assertEquals(0, RunComparison.processed(null));
    assertEquals(List.of(), RunComparison.slotsWithResult(null));
    assertEquals("", RunComparison.throughputOf(null));
    assertEquals("", RunComparison.processedOf(null));
    assertEquals("", RunComparison.machineKey(null));
    assertEquals("", RunComparison.valueText(TestRuns.ac5(), "no such row"));
  }

  @Test
  void theRowsAreTenInOrder() {
    assertEquals(List.of("Status", "Mode", "Duration", "Total consumption", "Average consumption per machine",
        "Average throughput", "Total downtime", "Processed workpieces", "Errors", "Machines"),
        RunComparison.labels());
  }

  @Test
  void oneDecimalRoundsHalfUp() {
    assertEquals("548.6", RunComparison.oneDecimal(548.58));
    assertEquals("579.6", RunComparison.oneDecimal(579.578));
    assertEquals("0.0", RunComparison.oneDecimal(0));
    assertEquals("0.1", RunComparison.oneDecimal(0.05));
    assertEquals("0.0", RunComparison.oneDecimal(0.049));
    assertEquals("10.0", RunComparison.oneDecimal(9.96));
    assertEquals("800.0", RunComparison.oneDecimal(800));
    assertEquals("514.3", RunComparison.oneDecimal(514.2857));
    assertEquals("12345678.9", RunComparison.oneDecimal(12345678.94));
  }

  @Test
  void downtimeIsInSecondsWholeOrWithOneDecimal() {
    assertEquals("0 s", RunComparison.secondsText(0));
    assertEquals("30 s", RunComparison.secondsText(30_000));
    assertEquals("1.5 s", RunComparison.secondsText(1_500));
    assertEquals("0.3 s", RunComparison.secondsText(250));
    assertEquals("2.0 s", RunComparison.secondsText(1_999));
    assertEquals("1000 s", RunComparison.secondsText(1_000_000));
  }

  @Test
  void ac5TheMachineResultsAreThoseOfTable72InLineOrder() {
    List<SimMachine> slots = RunComparison.slotsWithResult(TestRuns.ac5());
    List<String> keys = new ArrayList<>();
    List<String> plant = new ArrayList<>();
    List<String> wh = new ArrayList<>();
    List<String> throughput = new ArrayList<>();
    for (SimMachine slot : slots) {
      keys.add(RunComparison.machineKey(slot));
      plant.add(RunComparison.plantMsOf(slot));
      wh.add(RunComparison.consumptionOf(slot));
      throughput.add(RunComparison.throughputOf(slot));
      assertEquals("2", RunComparison.processedOf(slot));
      assertEquals("0", RunComparison.errorsOf(slot));
      assertEquals("0 ms", RunComparison.downtimeMsOf(slot));
      assertEquals("1 s", RunComparison.realSecondsOf(slot));
    }
    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
        "highBay"), keys);
    assertEquals(List.of("9000 ms", "14000 ms", "8000 ms", "14000 ms", "28500 ms", "23200 ms"), plant);
    assertEquals(List.of("16 Wh", "24 Wh", "12 Wh", "24 Wh", "36 Wh", "32 Wh"), wh);
    assertEquals(List.of("800.0 pkg/h", "514.3 pkg/h", "900.0 pkg/h", "514.3 pkg/h", "252.6 pkg/h", "310.3 pkg/h"),
        throughput);
    assertEquals("100 ms", RunComparison.realMsOf(slots.get(0)));
  }
}
