package gui;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Shares, ties, labels and rounding of the run charts. */
class RunChartLogicTest {

  private static final String[] NAMES = {"SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  private static double sum(double[] values) {
    double total = 0;
    for (double v : values) {
      total += v;
    }
    return total;
  }

  @Test
  void theSharesAddUpTo100() {
    double[] shares = RunChartLogic.shares(new double[] {2.35, 4.48, 2.39, 4.61, 4.64, 5.58});
    assertEquals(100.0, sum(shares), 0.05);
    assertEquals(9.8, shares[0], 0.11);
    double[] thirds = RunChartLogic.shares(new double[] {1, 1, 1});
    assertEquals(100.0, sum(thirds), 0.05);
    double[] odd = RunChartLogic.shares(new double[] {0.1, 0.2, 0.3, 0.7, 0.9, 1.1});
    assertEquals(100.0, sum(odd), 0.05);
  }

  @Test
  void aTotalOfZeroGivesSharesOfZero() {
    assertEquals(0.0, sum(RunChartLogic.shares(new double[] {0, 0, 0, 0, 0, 0})));
    assertEquals(0.0, sum(RunChartLogic.shares(new double[0])));
  }

  @Test
  void aSingleEnergyHas100Percent() {
    double[] shares = RunChartLogic.shares(new double[] {0, 0, 5.0, 0, 0, 0});
    assertEquals(100.0, shares[2]);
    assertEquals(0.0, shares[0]);
  }

  @Test
  void theEnergyPerPackageIsZeroWithoutPackages() {
    assertEquals(0.0, RunChartLogic.energyPerPackage(24.0, 0));
    assertEquals(0.0, RunChartLogic.energyPerPackage(24.0, -1));
    assertEquals(4.8, RunChartLogic.energyPerPackage(24.0, 5), 1e-9);
  }

  @Test
  void theMachineWithTheMostOverheatingEventsIsNamedAndTiesAreAll() {
    int[] ac5 = {0, 1, 1, 5, 1, 1};
    assertEquals(Arrays.asList(3), RunChartLogic.mostOverheating(ac5));
    assertEquals("Most overheating events (5): VacuumGripper01",
        RunChartLogic.mostOverheatingText(NAMES, ac5));
    int[] tie = {0, 2, 0, 2, 1, 0};
    assertEquals(Arrays.asList(1, 3), RunChartLogic.mostOverheating(tie));
    assertEquals("Most overheating events (2): VacuumGripper02, VacuumGripper01",
        RunChartLogic.mostOverheatingText(NAMES, tie));
    int[] none = {0, 0, 0, 0, 0, 0};
    assertTrue(RunChartLogic.mostOverheating(none).isEmpty());
    assertEquals("No machine overheated", RunChartLogic.mostOverheatingText(NAMES, none));
    assertEquals(6, RunChartLogic.mostOverheating(new int[] {1, 1, 1, 1, 1, 1}).size());
  }

  @Test
  void theLabelsOfTheHoursAndOfTheEnergySeries() {
    assertEquals(Arrays.asList("h0", "h1", "h2"), RunChartLogic.hourLabels(3));
    assertTrue(RunChartLogic.hourLabels(0).isEmpty());
    List<String> minutes = RunChartLogic.seriesLabels(3, 150);
    assertEquals(Arrays.asList("1 min", "2 min", "3 min"), minutes);
    assertEquals(Arrays.asList("1 h", "2 h"), RunChartLogic.seriesLabels(2, 1440));
    assertEquals("1 min", RunChartLogic.seriesLabels(1, 300).get(0));
    assertEquals("1 h", RunChartLogic.seriesLabels(1, 301).get(0));
    assertEquals("minutes", RunChartLogic.seriesUnit(300));
    assertEquals("hours", RunChartLogic.seriesUnit(301));
  }

  @Test
  void barValuesAreWholeNumbers() {
    assertEquals(55, RunChartLogic.whole(55.2));
    assertEquals(56, RunChartLogic.whole(55.5));
    assertEquals(2350, RunChartLogic.milliWattHours(2.35));
    assertEquals(0, RunChartLogic.milliWattHours(0.0));
    assertEquals(63, RunChartLogic.seconds(1.05));
    assertEquals(60, RunChartLogic.seconds(1.0));
  }
}
