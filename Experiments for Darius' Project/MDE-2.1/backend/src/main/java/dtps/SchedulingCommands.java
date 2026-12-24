/* (c) https://github.com/MontiCore/monticore */

package dtps;

/**
 * The way from the generated scheduling commands to the backend. The commands are translated for
 * the browser, so they may name only classes that exist there: this one and its handler interface
 * use scalars only. The backend installs a handler; in the browser there is none.
 */
public class SchedulingCommands {

  /** What the commands ask for; each answers whether it did what was asked. */
  public interface Handler {

    boolean createSchedule(String description, String machine, String startDate, int duration, String durationUnit,
                           int repeatEvery, String repeatUnit);

    boolean saveSchedule(long scheduleGemId, String description, String machine, String startDate,
                         String startTimeOfDay, int duration, String durationUnit, int repeatEvery,
                         String repeatUnit, boolean applyToMonitoring, boolean timePicked);

    boolean deleteSchedule(long scheduleGemId);
  }

  private static Handler handler;

  public static void install(Handler newHandler) {
    handler = newHandler;
  }

  public static Handler handler() {
    return handler;
  }
}
