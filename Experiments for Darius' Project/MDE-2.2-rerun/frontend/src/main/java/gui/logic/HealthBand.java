/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The bands in which the dashboard shows the health score (MON-1). JSweet-safe. */
public class HealthBand {

  private static final int GOOD_FROM = 80;
  private static final int FAIR_FROM = 50;

  /** A negative score stands for unknown. */
  public static boolean isUnknown(int score) {
    return score < 0;
  }

  public static boolean isGood(int score) {
    return score >= GOOD_FROM;
  }

  public static boolean isFair(int score) {
    return score >= FAIR_FROM && score < GOOD_FROM;
  }

  public static boolean isPoor(int score) {
    return score >= 0 && score < FAIR_FROM;
  }
}
