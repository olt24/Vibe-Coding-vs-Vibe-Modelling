package dtps;

import dtps.commands.CreateSchedule;
import dtps.commands.SaveSchedule;

/**
 * What the commands of {@code SchedulingService} ask of the backend. Like {@link RunActions} a class that a
 * browser can compile, because command classes also end up there; the backend installs the implementation.
 */
public abstract class ScheduleActions {

  private static ScheduleActions installed;

  /** Makes these the actions of the commands. */
  public static void install(ScheduleActions actions) {
    installed = actions;
  }

  public static ScheduleActions installed() {
    return installed;
  }

  /** @return whether a schedule was created from the arguments of the command */
  public abstract boolean createSchedule(CreateSchedule arguments);

  /** @return whether the schedule the command names exists and was saved with its arguments */
  public abstract boolean saveSchedule(SaveSchedule arguments);

  /** @return whether the schedule with this identifier existed and was deleted */
  public abstract boolean deleteSchedule(long scheduleGemId);
}
