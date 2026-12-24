/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.time.LocalDateTime;

/** Now in the local time of the browser (I-7). JSweet-safe. */
public class LocalNow {

  /** {@code yyyy-MM-ddTHH:mm:ss} */
  public static String text() {
    LocalDateTime now = LocalDateTime.now();
    return CalendarDates.date(now.getYear(), now.getMonthValue(), now.getDayOfMonth()) + "T" + two(now.getHour())
        + ":" + two(now.getMinute()) + ":" + two(now.getSecond());
  }

  private static String two(int value) {
    return value < 10 ? "0" + value : "" + value;
  }
}
