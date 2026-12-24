/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The texts of the time-planning view. Plain Java that also runs in the browser.
 * @class
 */
export class TimelineText {
    public static NO_DRAFT: string = "No draft yet: apply a suggested hour to record one here.";

    public static NO_SCHEDULES: string = "There are no schedules.";

    /*private*/ static two(number: number): string {
        return (number < 10 ? "0" : "") + number;
    }

    /**
     * "2026-12-03" for day 3 of the timeline's month.
     * @param {MaintenanceTimeline} timeline
     * @param {number} hour
     * @return {string}
     */
    public static dateText(timeline: MaintenanceTimeline, hour: number): string {
        return timeline.getYear() + "-" + TimelineText.two(timeline.getMonth()) + "-" + TimelineText.two(MaintenanceTimeline.dayOf(hour));
    }

    /**
     * The one-hour range of an hour: "03:00-04:00", "23:00-24:00" for the last hour of a day.
     * @param {number} hour
     * @return {string}
     */
    public static rangeText(hour: number): string {
        const hourOfDay: number = MaintenanceTimeline.hourOfDay(hour);
        return TimelineText.two(hourOfDay) + ":00-" + TimelineText.two(hourOfDay + 1) + ":00";
    }

    /**
     * The throughput as a whole number.
     * @param {number} throughput
     * @return {string}
     */
    public static throughputText(throughput: number): string {
        return "" + Math.round(throughput);
    }

    /**
     * A percentage with two decimals, half up: "2.35".
     * @param {number} percent
     * @return {string}
     */
    public static percentText(percent: number): string {
        const hundredths: number = Math.floor(percent * 100 + 0.5);
        const whole: number = Math.floor(hundredths / 100);
        const fraction: number = hundredths - whole * 100;
        return "" + Math.round(whole) + "." + (fraction < 10 ? "0" : "") + Math.round(fraction);
    }

    /**
     * "2026-12-03, 03:00-04:00, throughput 62, error rate 2.35 %".
     * @param {MaintenanceTimeline} timeline
     * @param {number} hour
     * @return {string}
     */
    public static hourText(timeline: MaintenanceTimeline, hour: number): string {
        return TimelineText.dateText(timeline, hour) + ", " + TimelineText.rangeText(hour) + ", throughput " + TimelineText.throughputText(timeline.throughputAt(hour)) + ", error rate " + TimelineText.percentText(timeline.errorRateAt(hour)) + " %";
    }

    public static bestText(timeline: MaintenanceTimeline): string {
        return "Best hour: " + TimelineText.hourText(timeline, timeline.getBestHour());
    }

    public static secondText(timeline: MaintenanceTimeline): string {
        return "Second-best hour: " + TimelineText.hourText(timeline, timeline.getSecondHour());
    }

    /**
     * "Draft: SortingLine #1, 2026-12-03, 03:00-04:00 (not stored, no schedule created)".
     * @param {string} machineName
     * @param {MaintenanceTimeline} timeline
     * @param {number} hour
     * @return {string}
     */
    public static draftText(machineName: string, timeline: MaintenanceTimeline, hour: number): string {
        return "Draft: " + machineName + ", " + TimelineText.dateText(timeline, hour) + ", " + TimelineText.rangeText(hour) + " (shown here only: no schedule is created)";
    }

    /**
     * The title of the chart's series.
     * @param {string} machineName
     * @return {string}
     */
    public static seriesName(machineName: string): string {
        return machineName + " throughput";
    }

    /**
     * One line for a schedule: machine, description, start, duration, interval.
     * @param {Schedule} schedule
     * @return {string}
     */
    public static scheduleLine(schedule: Schedule): string {
        if (!ScheduleDetailText.isLoaded(schedule)){
            return "";
        }
        const start: string = schedule.getStartTime();
        const shown: string = start.length === 16 ? start.substring(0, 10) + " " + start.substring(11) : start;
        return ScheduleForm.machineName(schedule.getMachine()) + ": " + schedule.getDescription() + ", starts " + shown + ", " + ScheduleLists.durationText(schedule) + ", every " + ScheduleLists.count(schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule));
    }

    /**
     * The lines of all schedules by order of creation.
     * @param {Schedule[]} schedules
     * @return {string[]}
     */
    public static async scheduleLines(schedules: Array<Schedule>): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCsv.inCreationOrder(schedules)));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                    /* add */(lines.push(TimelineText.scheduleLine(schedule))>0);
                }
            }
        }
        return lines;
    }
}
TimelineText["__class"] = "gui.logic.TimelineText";




import { ScheduleCsv } from './ScheduleCsv';


import { ScheduleCalendar } from './ScheduleCalendar';


import { ScheduleLists } from './ScheduleLists';


import { ScheduleForm } from './ScheduleForm';


import { ScheduleDetailText } from './ScheduleDetailText';


import { MaintenanceTimeline } from './MaintenanceTimeline';

