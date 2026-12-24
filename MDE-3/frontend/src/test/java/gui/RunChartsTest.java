package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The figures of the run charts and the machine table (SRS ANA-4, ANA-5). */
class RunChartsTest {

  private static final List<String> MACHINES = Arrays.asList("SortingLine01", "VacuumGripper02",
      "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01");

  private static double sum(List<Double> values) {
    double s = 0;
    for (double v : values) {
      s += v;
    }
    return s;
  }

  @Test
  void sharesSumToHundred() {
    List<Double> shares = RunCharts.shares(Arrays.asList(10.0, 20.0, 30.0, 15.5, 12.25, 3.0));
    assertEquals(100.0, sum(shares), 0.0001);
  }

  @Test
  void sharesOfEqualThirdsStillSumToHundred() {
    List<Double> shares = RunCharts.shares(Arrays.asList(1.0, 1.0, 1.0));
    assertEquals(100.0, sum(shares), 0.0001);
    assertEquals(33.4, shares.get(0), 0.0001);
  }

  @Test
  void sharesAreZeroWithoutEnergy() {
    List<Double> shares = RunCharts.shares(Arrays.asList(0.0, 0.0, 0.0, 0.0, 0.0, 0.0));
    assertEquals(0.0, sum(shares), 0.0);
    assertEquals(6, shares.size());
  }

  @Test
  void energyPerPackageIsZeroWithoutPackages() {
    assertEquals(0.0, RunCharts.energyPerPackage(100.0, 0), 0.0);
    assertEquals(2.5, RunCharts.energyPerPackage(100.0, 40), 0.0);
  }

  @Test
  void ac5OverheatingNamesVacuumGripper01() {
    List<Integer> counters = Arrays.asList(0, 1, 1, 5, 1, 1);
    assertEquals(5, RunCharts.maxOverheating(counters));
    assertEquals(Arrays.asList("VacuumGripper01"), RunCharts.mostOverheating(MACHINES, counters));
    assertEquals("Most overheating events: VacuumGripper01 (5)",
        RunCharts.mostOverheatingText(MACHINES, counters));
  }

  @Test
  void tieNamesAllMachinesAtTheMaximum() {
    List<Integer> counters = Arrays.asList(0, 3, 1, 3, 0, 0);
    assertEquals(Arrays.asList("VacuumGripper02", "VacuumGripper01"),
        RunCharts.mostOverheating(MACHINES, counters));
    assertTrue(RunCharts.mostOverheatingText(MACHINES, counters)
        .contains("VacuumGripper02, VacuumGripper01"));
  }

  @Test
  void noOverheatingNamesNoMachine() {
    List<Integer> counters = Arrays.asList(0, 0, 0, 0, 0, 0);
    assertEquals(0, RunCharts.mostOverheating(MACHINES, counters).size());
    assertEquals("No machine overheated in this run.",
        RunCharts.mostOverheatingText(MACHINES, counters));
  }

  @Test
  void labels() {
    assertEquals(Arrays.asList("h0", "h1", "h2"), RunCharts.hourLabels(3));
    assertEquals(Arrays.asList("1", "2"), RunCharts.energyLabels(2));
    assertEquals(0, RunCharts.hourLabels(0).size());
  }

  @Test
  void energyUnitSwitchesAboveThreeHundredMinutes() {
    assertEquals("min", RunCharts.energyUnit(300));
    assertEquals("h", RunCharts.energyUnit(301));
    assertTrue(RunCharts.energyTitle(150).contains("minute"));
    assertTrue(RunCharts.energyTitle(600).contains("hour"));
  }

  @Test
  void tableRowTexts() {
    assertEquals(Arrays.asList("HighBay01", "12.5", "3.3", "0.1", "2"),
        RunCharts.tableRow("HighBay01", 12.5, 3.3, 0.14, 2));
    assertEquals(5, RunCharts.tableHeader().size());
  }
}
