/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The texts of the dashboard and the band of a health score (SRS MON-1). A negative score
 * means unknown; it is in no band. Plain Java that also runs in the browser.
 */
public class DashboardText {

  public static String healthText(int score) {
    return score < 0 ? "N/A" : score + " %";
  }

  public static boolean isGood(int score) {
    return score >= UiConstants.HEALTH_GOOD_FROM;
  }

  public static boolean isFair(int score) {
    return score >= UiConstants.HEALTH_FAIR_FROM && score < UiConstants.HEALTH_GOOD_FROM;
  }

  public static boolean isPoor(int score) {
    return score >= 0 && score < UiConstants.HEALTH_FAIR_FROM;
  }

  public static String grams(double value) {
    return MachineText.twoDecimals(value) + " g";
  }

  public static String kilowattHours(double value) {
    return MachineText.twoDecimals(value) + " kWh";
  }
}
