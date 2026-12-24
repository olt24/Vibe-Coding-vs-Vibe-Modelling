package gui;

import java.time.LocalDateTime;

/** How the values of stored runs read, the same in Java and in the browser. */
public class RunTexts {

  /** The number of runs the run list adds at a time. */
  public static final int RUN_PAGE_SIZE = 50;

  /** A non-negative number with one decimal. */
  public static String oneDecimal(double value) {
    long tenths = Math.round(value * 10);
    long whole = (long) Math.floor(tenths / 10.0);
    return whole + "." + (tenths - whole * 10);
  }

  /** A non-negative number with two decimals. */
  public static String twoDecimals(double value) {
    long hundredths = Math.round(value * 100);
    long whole = (long) Math.floor(hundredths / 100.0);
    long rest = hundredths - whole * 100;
    return whole + (rest < 10 ? ".0" : ".") + rest;
  }

  /** (generated − expected) ÷ expected × 100 with one decimal; expected must not be 0. */
  public static String differenceInPercent(int expected, int generated) {
    long tenths = Math.round(Math.abs(generated - expected) * 1000.0 / expected);
    String sign = generated < expected && tenths > 0 ? "-" : "";
    return sign + oneDecimal(tenths / 10.0) + " %";
  }

  /** A duration given in milliseconds, in whole hours, minutes and seconds. */
  public static String duration(long millis) {
    long seconds = (long) Math.floor(millis / 1000.0);
    long hours = (long) Math.floor(seconds / 3600.0);
    long minutes = (long) Math.floor((seconds - hours * 3600) / 60.0);
    long rest = seconds - hours * 3600 - minutes * 60;
    String text = minutes + " min " + rest + " s";
    return hours > 0 ? hours + " h " + text : text;
  }

  /*
   * JSweet transpiles the LocalDateTime getters to the UTC getters of a JavaScript Date, while the
   * runtime reads server timestamps as local time. The browser therefore uses the replacement below,
   * which reads the local fields; the Java body is what runs in JVM tests.
   */
  @jsweet.lang.Replace("const date = new Date(<any>time); "
      + "const two = (value: number) => (value < 10 ? '0' : '') + value; "
      + "return date.getFullYear() + '-' + two(date.getMonth() + 1) + '-' + two(date.getDate()) + ' ' "
      + "+ two(date.getHours()) + ':' + two(date.getMinutes()) + ':' + two(date.getSeconds());")
  public static String dateTime(LocalDateTime time) {
    return time.getYear() + "-" + twoDigits(time.getMonthValue()) + "-" + twoDigits(time.getDayOfMonth())
        + " " + twoDigits(time.getHour()) + ":" + twoDigits(time.getMinute()) + ":" + twoDigits(time.getSecond());
  }

  public static String twoDigits(int value) {
    return value < 10 ? "0" + value : "" + value;
  }
}
