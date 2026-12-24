/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.DtpsManager;
import dtps.SimMachine;
import dtps.Simulation;
import dtps.simulation.SlotKey;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.RunComparison;
import gui.logic.TestRuns;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The comparison view as a simulated client sees it: the choices, the rows that line up and the
 * machine results of a side. Angular is not involved: layout and redrawing are checked in a browser.
 */
class SimulationComparisonTest extends DtpsMockTestSetup {

  SimulationComparisonTest() {
    super(ClientSetup.of(1));
  }

  /** The AC-5 and AC-6 runs on the backend, the page open on the client. */
  private SimulationComparison open() {
    getBackend().activate();
    TestRuns.ac5();
    TestRuns.ac6();
    getClients(0).activate();
    return page();
  }

  private SimulationComparison page() {
    SimulationComparison page = new SimulationComparison();
    page.setSimulations(DtpsManager.getSimulationList());
    page.init();
    return page;
  }

  private static String idOf(SimulationComparison page, String name) {
    for (Simulation run : page.getSimulations()) {
      if (run.getName().equals(name)) {
        return run.getSimulationId();
      }
    }
    throw new AssertionError("no run " + name);
  }

  private static String row(SimulationComparison page, String label, boolean left) {
    return left ? page.getLeftValue(label) : page.getRightValue(label);
  }

  @Test
  void nothingChosenShowsEmptyRowsAndNoMachines() {
    SimulationComparison page = open();

    assertEquals("", page.getLeftId());
    assertEquals("", page.getRightId());
    assertEquals(RunComparison.labels(), page.getRowLabels());
    for (String label : page.getRowLabels()) {
      assertEquals("", page.getLeftValue(label), label);
      assertEquals("", page.getRightValue(label), label);
    }
    assertFalse(page.isLeftExpanded());
    assertEquals(0, page.getLeftExpandedRuns().size());
  }

  @Test
  void ac5AgainstAc6SideBySide() {
    SimulationComparison page = open();
    page.setLeftId(idOf(page, "AC5"));
    page.setRightId(idOf(page, "AC6"));

    assertEquals("Full", row(page, RunComparison.MODE, true));
    assertEquals("Partial", row(page, RunComparison.MODE, false));
    assertEquals("144 Wh", row(page, RunComparison.TOTAL_CONSUMPTION, true));
    assertEquals("120 Wh", row(page, RunComparison.TOTAL_CONSUMPTION, false));
    assertEquals("24 Wh", row(page, RunComparison.AVERAGE_CONSUMPTION, true));
    assertEquals("60 Wh", row(page, RunComparison.AVERAGE_CONSUMPTION, false));
    assertEquals("548.6 pkg/h", row(page, RunComparison.AVERAGE_THROUGHPUT, true));
    assertEquals("579.6 pkg/h", row(page, RunComparison.AVERAGE_THROUGHPUT, false));
    assertEquals("0 s", row(page, RunComparison.TOTAL_DOWNTIME, true));
    assertEquals("12", row(page, RunComparison.PROCESSED, true));
    assertEquals("0", row(page, RunComparison.ERRORS, true));
    assertEquals("6", row(page, RunComparison.MACHINES, true));
    assertEquals("2", row(page, RunComparison.MACHINES, false));
  }

  @Test
  void theSameRunCanBeChosenForBothSides() {
    SimulationComparison page = open();
    String id = idOf(page, "AC5");
    page.setLeftId(id);
    page.setRightId(id);

    for (String label : page.getRowLabels()) {
      assertEquals(page.getLeftValue(label), page.getRightValue(label), label);
    }
  }

  @Test
  void aChoiceOfARunThatIsNotThereShowsEmptyRows() {
    SimulationComparison page = open();
    page.setLeftId("999999");
    assertEquals("", page.getLeftValue(RunComparison.STATUS));
  }

  @Test
  void theOptionsListEveryRunNewestFirstAfterAnEmptyOffer() {
    SimulationComparison page = open();

    assertEquals(3, page.getLeftOptions().size());
    assertEquals("", page.getLeftOptions().get(0).getValue());
    assertEquals(idOf(page, "AC6") + " - AC6", page.getLeftOptions().get(1).getDisplay(),
        "both runs have the same start time: the one with the larger id first, which is AC6");
  }

  @Test
  void theOptionsAreOneListForBothSidesAndTheSameInstanceWhileNothingChanges() {
    SimulationComparison page = open();

    assertSame(page.getLeftOptions(), page.getRightOptions());
    assertSame(page.getLeftOptions(), page.getLeftOptions());
  }

  @Test
  void aNewRunIsOfferedAndAChoiceSurvivesIt() {
    SimulationComparison page = open();
    page.setLeftId(idOf(page, "AC6"));
    List<?> before = page.getLeftOptions();

    getBackend().activate();
    TestRuns.run("Third", true, 1, 0, 0, 0, new SlotKey[] {});
    getClients(0).activate();
    page.setSimulations(new ArrayList<>(DtpsManager.getSimulationList()));

    assertEquals(4, page.getLeftOptions().size());
    assertFalse(before == page.getLeftOptions(), "a new list, so that the choice is redrawn");
    assertEquals("Partial", page.getLeftValue(RunComparison.MODE), "the choice is kept");
  }

  @Test
  void theMachinesAreCollapsedAndEachSideExpandsAlone() {
    SimulationComparison page = open();
    page.setLeftId(idOf(page, "AC5"));
    page.setRightId(idOf(page, "AC6"));
    assertEquals("Show left machines", page.leftToggleText());
    assertEquals(0, page.getLeftExpandedRuns().size());
    assertEquals(0, page.getRightExpandedRuns().size());

    page.toggleLeft().accept(null);

    assertTrue(page.isLeftExpanded());
    assertFalse(page.isRightExpanded());
    assertEquals("Hide left machines", page.leftToggleText());
    assertEquals(1, page.getLeftExpandedRuns().size());
    assertEquals("AC5", page.getLeftExpandedRuns().get(0).getName());
    assertSame(page.getLeftExpandedRuns(), page.getLeftExpandedRuns());
    assertEquals(0, page.getRightExpandedRuns().size());

    page.toggleLeft().accept(null);
    assertEquals(0, page.getLeftExpandedRuns().size());
  }

  @Test
  void anExpandedSideShowsTable72InTheMachineComponent() {
    SimulationComparison page = open();
    page.setLeftId(idOf(page, "AC5"));
    page.toggleLeft().accept(null);

    ComparisonMachines machines = new ComparisonMachines();
    machines.setRun(page.getLeftExpandedRuns().get(0));
    machines.init();

    List<String> keys = new ArrayList<>();
    List<String> plant = new ArrayList<>();
    List<String> wh = new ArrayList<>();
    List<String> throughput = new ArrayList<>();
    for (SimMachine slot : machines.getSlots()) {
      keys.add(machines.keyOf(slot));
      plant.add(machines.plantOf(slot));
      wh.add(machines.consumptionOf(slot));
      throughput.add(machines.throughputOf(slot));
      assertEquals("2", machines.processedOf(slot));
      assertEquals("0", machines.errorsOf(slot));
      assertEquals("0 ms", machines.downtimeOf(slot));
      assertEquals("1 s", machines.realSecondsOf(slot));
    }
    assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
        "highBay"), keys);
    assertEquals(List.of("9000 ms", "14000 ms", "8000 ms", "14000 ms", "28500 ms", "23200 ms"), plant);
    assertEquals(List.of("16 Wh", "24 Wh", "12 Wh", "24 Wh", "36 Wh", "32 Wh"), wh);
    assertEquals(List.of("800.0 pkg/h", "514.3 pkg/h", "900.0 pkg/h", "514.3 pkg/h", "252.6 pkg/h", "310.3 pkg/h"),
        throughput);
    assertEquals("Machines of run " + machines.getRun().getSimulationId() + " - AC5", machines.getTitle());
    assertSame(machines.getSlots(), machines.getSlots());
  }

  @Test
  void theMachineComponentWithoutARunIsEmpty() {
    ComparisonMachines machines = new ComparisonMachines();
    machines.init();
    assertEquals("", machines.getTitle());
    assertEquals(0, machines.getSlots().size());
    assertEquals("", machines.keyOf(null));
    assertEquals("", machines.throughputOf(null));
  }
}
