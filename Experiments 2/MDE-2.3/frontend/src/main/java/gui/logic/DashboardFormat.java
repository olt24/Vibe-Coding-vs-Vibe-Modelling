package gui.logic;

import dtps.MonitoringMachine;

import java.util.ArrayList;
import java.util.List;

/** What the home dashboard reads out (MON-1). Plain Java that JSweet can transpile, testable on the JVM. */
public class DashboardFormat {

  /** From this health score on the high band applies. */
  public static final int HIGH_BAND_FROM = 80;
  /** From this health score on, below the high band, the middle band applies. */
  public static final int MIDDLE_BAND_FROM = 50;

  public static boolean isUnknown(int score) {
    return score < 0;
  }

  public static boolean isHighBand(int score) {
    return score >= HIGH_BAND_FROM;
  }

  public static boolean isMiddleBand(int score) {
    return score >= MIDDLE_BAND_FROM && score < HIGH_BAND_FROM;
  }

  public static boolean isLowBand(int score) {
    return score >= 0 && score < MIDDLE_BAND_FROM;
  }

  public static String healthText(int score) {
    return isUnknown(score) ? "N/A" : score + " %";
  }

  public static String co2Text(double grams) {
    return MachineFormat.twoDecimals(grams) + " g";
  }

  public static String energyText(double kilowattHours) {
    return MachineFormat.twoDecimals(kilowattHours) + " kWh";
  }

  /** The first machines in the order of registration, which is not the line order. */
  public static List<MonitoringMachine> preview(List<MonitoringMachine> machines) {
    List<MonitoringMachine> ordered = new ArrayList<>();
    if (machines == null) {
      return ordered;
    }
    for (MonitoringMachine machine : machines) {
      int position = 0;
      while (position < ordered.size()
          && ordered.get(position).getRegistrationIndex() < machine.getRegistrationIndex()) {
        position++;
      }
      ordered.add(position, machine);
    }
    List<MonitoringMachine> first = new ArrayList<>();
    for (int i = 0; i < ordered.size() && i < DtpsUiConstants.PREVIEW_COUNT; i++) {
      first.add(ordered.get(i));
    }
    return first;
  }
}
