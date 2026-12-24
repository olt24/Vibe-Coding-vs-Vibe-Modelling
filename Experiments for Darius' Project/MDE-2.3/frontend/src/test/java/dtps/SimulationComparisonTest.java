package dtps;

import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.simulation.ComparisonSide;
import gui.simulation.MachineResult;
import gui.simulation.SimulationComparison;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimulationComparisonTest extends DtpsMockTestSetup {

  private RunHarness harness;

  SimulationComparisonTest() {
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

  private static ComparisonSide side(Simulation run) {
    ComparisonSide side = new ComparisonSide();
    side.setRun(run);
    side.init();
    return side;
  }

  private static List<String> totals(Simulation run) {
    ComparisonSide side = side(run);
    return side.getTotalLabels().stream().map(label -> label + ": " + side.getTotalValue(run, label)).toList();
  }

  private static MachineResult machine(SimMachine slot) {
    MachineResult machine = new MachineResult();
    machine.setSlot(slot);
    machine.init();
    return machine;
  }

  /** The lines of a machine without those of real time, which differ between executions. */
  private static String results(SimMachine slot) {
    MachineResult machine = machine(slot);
    return machine.getSlotKey(slot) + " " + String.join(", ", machine.getMachineLabels().stream()
        .filter(label -> !label.startsWith("Real"))
        .map(label -> machine.getMachineValue(slot, label)).toList());
  }

  private static Simulation finished(RunHarness h, RunHarness.Start start) {
    h.start(start);
    h.finish();
    List<Simulation> runs = RunHarness.simulations();
    return runs.get(runs.size() - 1);
  }

  @Test
  void showsTheTotalsOfTheRunsOfAc5AndAc6() {
    RunHarness h = harness();
    Simulation five = finished(h, new RunHarness.Start().speed(100));
    Simulation six = finished(h, new RunHarness.Start().partial("sortingLine,highBay").workpieces(2, 3).speed(10_000));

    assertEquals(List.of("Status: finished", "Mode: full", "Duration: " + five.getDuration() + " s",
        "Total consumption: 144 Wh", "Average consumption per machine: 24 Wh", "Average throughput: 548.6 pkg/h",
        "Total downtime: 0 s", "Processed workpieces: 12", "Errors: 0", "Simulated machines: 6"), totals(five));
    assertEquals(List.of("Status: finished", "Mode: partial", "Duration: " + six.getDuration() + " s",
        "Total consumption: 120 Wh", "Average consumption per machine: 60 Wh", "Average throughput: 579.6 pkg/h",
        "Total downtime: 0 s", "Processed workpieces: 10", "Errors: 0", "Simulated machines: 2"), totals(six));
  }

  @Test
  void showsTheMachinesOfAc5AsTable72WhenExpanded() {
    Simulation five = finished(harness(), new RunHarness.Start().speed(100));
    ComparisonSide side = side(five);
    assertFalse(side.isShown(side.isExpanded()));
    assertEquals("Show machines", side.getExpandLabel(side.isExpanded()));

    side.toggleMachines().accept(null);

    assertTrue(side.isShown(side.isExpanded()));
    assertEquals(List.of("sortingLine 2, 0, 0 ms, 9000 ms, 16 Wh, 800.0 pkg/h",
        "vacuumGripper-1 2, 0, 0 ms, 14000 ms, 24 Wh, 514.3 pkg/h",
        "conveyorBelt 2, 0, 0 ms, 8000 ms, 12 Wh, 900.0 pkg/h",
        "vacuumGripper-2 2, 0, 0 ms, 14000 ms, 24 Wh, 514.3 pkg/h",
        "multiProcessing 2, 0, 0 ms, 28500 ms, 36 Wh, 252.6 pkg/h",
        "highBay 2, 0, 0 ms, 23200 ms, 32 Wh, 310.3 pkg/h"),
        side.getSlots(five).stream().map(SimulationComparisonTest::results).toList());
    SimMachine first = side.getSlots(five).get(0);
    MachineResult machine = machine(first);
    SimMachineResult result = first.getResult();
    assertEquals(result.getRealDurationMs() + " ms", machine.getMachineValue(first, "Real duration (ms)"));
    assertEquals(result.getDuration() + " s", machine.getMachineValue(first, "Real duration (s)"));
  }

  @Test
  void sumsErrorsAndDowntimeAndMarksMachinesThatNeverStarted() {
    RunHarness h = harness();
    Simulation belt = finished(h, new RunHarness.Start().partial("conveyorBelt").workpieces(1, 0).errors(100, 0, 10));
    Simulation failed = finished(h, new RunHarness.Start().workpieces(1, 0).errors(100, 100, 0));

    assertEquals(List.of("Average throughput: 0.0 pkg/h", "Total downtime: 30 s", "Processed workpieces: 0",
        "Errors: 3"), totals(belt).subList(5, 9));

    List<SimMachine> slots = side(failed).getSlots(failed);
    assertTrue(machine(slots.get(0)).isStarted(slots.get(0)));
    for (SimMachine slot : slots.subList(1, 6)) {
      assertFalse(machine(slot).isStarted(slot));
    }
    assertEquals("Simulated machines: 1", totals(failed).get(9));
  }

  @Test
  void offersAllRunsNewestFirstAndShowsOnlyTheChosenOnes() {
    RunHarness h = harness();
    SimulationComparison page = new SimulationComparison();
    page.init();
    assertEquals("", page.getLeftRun());
    assertTrue(page.getRunOptions(page.getSimulations()).isEmpty());

    Simulation older = finished(h, new RunHarness.Start().partial("sortingLine"));
    Simulation newer = finished(h, new RunHarness.Start().partial("highBay"));

    assertEquals(List.of("" + newer.getGemId(), "" + older.getGemId()),
        page.getRunOptions(page.getSimulations()).stream().map(option -> option.getValue()).toList());
    assertTrue(page.getChosen(page.getSimulations(), page.getLeftRun()).isEmpty());
    page.setRightRun("" + older.getGemId());
    assertEquals(List.of(older.getGemId()),
        page.getChosen(page.getSimulations(), page.getRightRun()).stream().map(Simulation::getGemId).toList());
    assertTrue(page.getChosen(page.getSimulations(), page.getLeftRun()).isEmpty());
  }
}
