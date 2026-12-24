/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The readable form of monitored values (SRS MON-3, I-15). JSweet-safe. */
public class MachineFormat {

  public static String yesNo(boolean value) {
    return value ? "yes" : "no";
  }

  /** The belt's {@code forward}. */
  public static String direction(boolean forward) {
    return forward ? "forward" : "backward";
  }

  /** One value for the two signals of a gripper axis; the first named wins if both are true. */
  public static String axis(boolean first, boolean second, String firstName, String secondName) {
    if (first) {
      return firstName;
    }
    return second ? secondName : "none";
  }

  /** An angle in [0, 360) with two decimals. */
  public static String degrees(double angle) {
    int hundredths = (int) Math.round(angle * 100);
    if (hundredths >= 36000) {
      hundredths = hundredths - 36000;
    }
    return decimal(hundredths) + " °";
  }

  public static String celsius(double temperature) {
    return decimal((int) Math.round(temperature * 100)) + " °C";
  }

  public static String millimetres(int length) {
    return length + " mm";
  }

  public static String grams(double mass) {
    return twoDecimals(mass) + " g";
  }

  public static String kilowattHours(double energy) {
    return twoDecimals(energy) + " kWh";
  }

  public static String percent(int share) {
    return share + " %";
  }

  /**
   * A non-negative total with two decimals. Totals keep growing while the line runs, so unlike
   * {@link #decimal} this does not count hundredths in an {@code int}.
   */
  public static String twoDecimals(double value) {
    double hundredths = Math.floor(value * 100 + 0.5);
    long whole = (long) Math.floor(hundredths / 100);
    int rest = (int) (hundredths - whole * 100.0);
    return whole + (rest < 10 ? ".0" : ".") + rest;
  }

  /** A non-negative number of hundredths as a number with two decimals. */
  private static String decimal(int hundredths) {
    int whole = (int) Math.floor(hundredths / 100.0);
    int rest = hundredths - whole * 100;
    return whole + (rest < 10 ? ".0" : ".") + rest;
  }
}
