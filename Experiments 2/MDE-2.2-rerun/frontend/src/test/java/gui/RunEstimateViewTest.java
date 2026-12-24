/* (c) https://github.com/MontiCore/monticore */

package gui;

import gui.simulation.RunEstimateView;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The estimate as the new-run form shows it. */
class RunEstimateViewTest {

  private static RunEstimateView view(String mode, boolean multiProcessing, String speed, String order,
      String chance, String red, String blue) {
    RunEstimateView view = new RunEstimateView();
    view.setMode(mode);
    view.setSortingLineChosen(false);
    view.setVacuumGripper1Chosen(false);
    view.setConveyorBeltChosen(false);
    view.setVacuumGripper2Chosen(false);
    view.setMultiProcessingChosen(multiProcessing);
    view.setHighBayChosen(false);
    view.setSpeed(speed);
    view.setPackageOrder(order);
    view.setErrorChance(chance);
    view.setRecoveryTime("10");
    view.setRedCount(red);
    view.setBlueCount(blue);
    view.init();
    return view;
  }

  private static String estimate(RunEstimateView v) {
    return v.estimate(v.getMode(), v.isSortingLineChosen(), v.isVacuumGripper1Chosen(), v.isConveyorBeltChosen(),
        v.isVacuumGripper2Chosen(), v.isMultiProcessingChosen(), v.isHighBayChosen(), v.getSpeed(),
        v.getPackageOrder(), v.getErrorChance(), v.getRecoveryTime(), v.getRedCount(), v.getBlueCount());
  }

  private static boolean flagged(RunEstimateView v) {
    return v.isLongRun(v.getMode(), v.isSortingLineChosen(), v.isVacuumGripper1Chosen(), v.isConveyorBeltChosen(),
        v.isVacuumGripper2Chosen(), v.isMultiProcessingChosen(), v.isHighBayChosen(), v.getSpeed(),
        v.getPackageOrder(), v.getErrorChance(), v.getRecoveryTime(), v.getRedCount(), v.getBlueCount());
  }

  @Test
  void showsBothTimesOfAc11AndNothingWithoutAMachine() {
    assertEquals("Estimated plant time 89 s, real time 89 s",
        estimate(view("full", false, "1", "COLOR_SORTED", "0", "1", "1")));
    RunEstimateView partial = view("partial", true, "100", "RANDOM", "10", "10", "10");
    assertEquals("Estimated plant time 420 s, real time 4.2 s", estimate(partial));
    assertFalse(flagged(partial));
    partial.setSpeed("1");
    assertEquals("Estimated plant time 420 s, real time 420 s", estimate(partial));
    partial.setBlueCount("30");
    assertTrue(flagged(partial));
    assertEquals("", estimate(view("partial", false, "1", "RANDOM", "0", "1", "1")));
  }
}
