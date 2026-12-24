/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The texts of the details of a schedule (SRS SCH-4). Plain Java that also runs in the browser; every
 * method accepts a schedule that has not arrived yet and then gives an empty text.
 * @class
 */
export class ScheduleDetailText {
    /**
     * The hint shown while the time of a schedule is not confirmed.
     */
    public static HINT: string = "The time of day is not confirmed yet: edit the schedule and enter the time.";

    /**
     * Whether a schedule has arrived with its values.
     * @param {Schedule} schedule
     * @return {boolean}
     */
    public static isLoaded(schedule: Schedule): boolean {
        return schedule != null && schedule.getDescription() != null && schedule.getStartTime() != null;
    }

    public static descriptionLine(schedule: Schedule): string {
        return ScheduleDetailText.isLoaded(schedule) ? schedule.getDescription() : "";
    }

    public static machineLine(schedule: Schedule): string {
        return ScheduleDetailText.isLoaded(schedule) ? "Machine: " + ScheduleForm.machineName(schedule.getMachine()) : "";
    }

    /**
     * "Start: 2026-12-24 08:00".
     * @param {Schedule} schedule
     * @return {string}
     */
    public static startLine(schedule: Schedule): string {
        if (!ScheduleDetailText.isLoaded(schedule)){
            return "";
        }
        const start: string = schedule.getStartTime();
        return "Start: " + (start.length === 16 ? start.substring(0, 10) + " " + start.substring(11) : start);
    }

    public static durationLine(schedule: Schedule): string {
        return ScheduleDetailText.isLoaded(schedule) ? "Duration: " + ScheduleLists.durationText(schedule) : "";
    }

    public static intervalLine(schedule: Schedule): string {
        return ScheduleDetailText.isLoaded(schedule) ? "Repeats every " + ScheduleLists.count(schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule)) : "";
    }

    public static monitoringLine(schedule: Schedule): string {
        if (!ScheduleDetailText.isLoaded(schedule)){
            return "";
        }
        return schedule.isApplyToMonitoring() ? "Applied to monitoring: yes" : "Applied to monitoring: no";
    }

    /**
     * The hint while the schedule is unconfirmed, otherwise empty.
     * @param {Schedule} schedule
     * @return {string}
     */
    public static hintLine(schedule: Schedule): string {
        return ScheduleDetailText.isLoaded(schedule) && !schedule.isExactTimeSpecified() ? ScheduleCalendar.WARNING_MARK + ScheduleDetailText.HINT : "";
    }
}
ScheduleDetailText["__class"] = "gui.logic.ScheduleDetailText";




import { ScheduleCalendar } from './ScheduleCalendar';


import { ScheduleLists } from './ScheduleLists';


import { ScheduleForm } from './ScheduleForm';

