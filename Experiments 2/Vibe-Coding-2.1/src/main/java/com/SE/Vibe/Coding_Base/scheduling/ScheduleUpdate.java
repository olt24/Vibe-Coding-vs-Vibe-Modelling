package com.SE.Vibe.Coding_Base.scheduling;

/**
 * A checked request to change a schedule.
 *
 * @param schedule   the new values, without identifier and not yet saying whether the time is confirmed
 * @param timePicked whether the user chose a suggested slot while editing (I-19)
 */
public record ScheduleUpdate(Schedule schedule, boolean timePicked) {
}
