/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';
import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The month calendar (SRS SCH-2): the days of a month's weeks from Monday, and the labelled
 * occurrences of the schedules on a day for one machine. Plain Java that also runs in the browser;
 * everything accepts schedules whose values have not arrived yet.
 * @class
 */
export class ScheduleCalendar {
    static MONTH_NAMES: string[]; public static MONTH_NAMES_$LI$(): string[] { if (ScheduleCalendar.MONTH_NAMES == null) { ScheduleCalendar.MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; }  return ScheduleCalendar.MONTH_NAMES; }

    /**
     * The mark in front of an occurrence of an unconfirmed schedule.
     */
    public static WARNING_MARK: string = "\u26a0 ";

    public static WEEKDAYS: string[]; public static WEEKDAYS_$LI$(): string[] { if (ScheduleCalendar.WEEKDAYS == null) { ScheduleCalendar.WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]; }  return ScheduleCalendar.WEEKDAYS; }

    public static async weekdayTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        for(let index = 0; index < ScheduleCalendar.WEEKDAYS_$LI$().length; index++) {
            let weekday = ScheduleCalendar.WEEKDAYS_$LI$()[index];
            {
                /* add */(texts.push(weekday)>0);
            }
        }
        return texts;
    }

    /**
     * "December 2026".
     * @param {number} year
     * @param {number} month
     * @return {string}
     */
    public static monthTitle(year: number, month: number): string {
        return month >= 1 && month <= 12 ? ScheduleCalendar.MONTH_NAMES_$LI$()[month - 1] + " " + year : "";
    }

    /**
     * {year, month} of the month before.
     * @param {number} year
     * @param {number} month
     * @return {int[]}
     */
    public static previous(year: number, month: number): number[] {
        return month === 1 ? [year - 1, 12] : [year, month - 1];
    }

    /**
     * {year, month} of the month after.
     * @param {number} year
     * @param {number} month
     * @return {int[]}
     */
    public static next(year: number, month: number): number[] {
        return month === 12 ? [year + 1, 1] : [year, month + 1];
    }

    /**
     * The days of the weeks that cover the month, as yyyy-MM-dd texts: from the Monday on or before the
     * first of the month to the Sunday on or after its last day, so five or six rows of seven.
     * @param {number} year
     * @param {number} month
     * @return {string[]}
     */
    public static async days(year: number, month: number): Promise<Array<string>> {
        const days: Array<string> = <any>([]);
        if (month < 1 || month > 12){
            return days;
        }
        const first: number = ScheduleDates.daysFromCivil(year, month, 1);
        const last: number = ScheduleDates.daysFromCivil(year, month, ScheduleDates.daysInMonth(year, month));
        const from: number = first - ScheduleDates.weekday(first);
        const to: number = last + (6 - ScheduleDates.weekday(last));
        for(let day: number = from; day <= to; day++) {{
            /* add */(days.push(ScheduleDates.dateText(day))>0);
        };}
        return days;
    }

    /**
     * The day of the month of a day text: "24" for 2026-12-24; empty if it is not a date.
     * @param {string} dayText
     * @return {string}
     */
    public static dayNumber(dayText: string): string {
        const date: number[] = ScheduleDates.parseDate(dayText);
        return date == null ? "" : "" + date[2];
    }

    /**
     * The labelled occurrences on a day for one machine, earliest first.
     * @param {Schedule[]} schedules
     * @param {string} dayText
     * @param {string} machineKey
     * @return {string[]}
     */
    public static async entries(schedules: Array<Schedule>, dayText: string, machineKey: string): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleCalendar.entryTexts(schedules, dayText, machineKey)));
            for(let index = 0; index < array.length; index++) {
                let entry = array[index];
                {
                    /* add */(labels.push(ScheduleCalendar.entryLabel(entry))>0);
                }
            }
        }
        return labels;
    }

    /**
     * The occurrences on a day for one machine, earliest first, each as the identifier of its schedule,
     * a colon and its label: the view iterates over texts, and the identifier lets a click find the
     * schedule. {@link #entryId} and {@link #entryLabel} take such a text apart.
     * @param {Schedule[]} schedules
     * @param {string} dayText
     * @param {string} machineKey
     * @return {string[]}
     */
    public static async entryTexts(schedules: Array<Schedule>, dayText: string, machineKey: string): Promise<Array<string>> {
        const found: Array<string> = <any>([]);
        const sortKeys: Array<string> = <any>([]);
        const date: number[] = ScheduleDates.parseDate(dayText);
        if (schedules == null || date == null){
            return found;
        }
        const day: number = ScheduleDates.daysFromCivil(date[0], date[1], date[2]);
        const from: number = day * ScheduleDates.MINUTES_PER_DAY;
        const to: number = from + ScheduleDates.MINUTES_PER_DAY - 1;
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                if (machineKey == null || !(machineKey === schedule.getMachine())){
                    continue;
                }
                const start: number = ScheduleDates.parseMinutes(schedule.getStartTime());
                {
                    let array = (await GemListUtil.toArraySync(await ScheduleOccurrences.between(start, schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule), from, to)));
                    for(let index1 = 0; index1 < array.length; index1++) {
                        let occurrence = array[index1];
                        {
                            const sortKey: string = ScheduleDates.timeText(occurrence) + schedule.getDescription();
                            let at: number = 0;
                            while((at < /* size */(<number>sortKeys.length) && /* compareTo *//* get */sortKeys[at].localeCompare(sortKey) <= 0)) {{
                                at++;
                            }};
                            /* add */sortKeys.splice(at, 0, sortKey);
                            /* add */found.splice(at, 0, schedule.getGemId() + ":" + ScheduleCalendar.label(schedule, occurrence));
                        }
                    }
                }
            }
        }
        return found;
    }

    /**
     * The schedule identifier of an entry text, as text; empty if it has none.
     * @param {string} entry
     * @return {string}
     */
    public static entryId(entry: string): string {
        const colon: number = entry == null ? -1 : entry.indexOf(":");
        return colon < 0 ? "" : entry.substring(0, colon);
    }

    /**
     * The label of an entry text.
     * @param {string} entry
     * @return {string}
     */
    public static entryLabel(entry: string): string {
        const colon: number = entry == null ? -1 : entry.indexOf(":");
        return colon < 0 ? "" : entry.substring(colon + 1);
    }

    /**
     * "HH:mm description (machine)", with the warning mark first for an unconfirmed schedule.
     * @param {Schedule} schedule
     * @param {number} minutes
     * @return {string}
     */
    public static label(schedule: Schedule, minutes: number): string {
        const text: string = ScheduleDates.timeText(minutes) + " " + schedule.getDescription() + " (" + ScheduleForm.machineName(schedule.getMachine()) + ")";
        return schedule.isExactTimeSpecified() ? text : ScheduleCalendar.WARNING_MARK + text;
    }

    /**
     * The interval unit of a schedule as lower-case text; written out, as the browser prints an enum's ordinal.
     * @param {Schedule} schedule
     * @return {string}
     */
    public static unitText(schedule: Schedule): string {
        const unit: ScheduleRepeatUnit = schedule.getRepeatUnit();
        if (unit === ScheduleRepeatUnit.HOURS){
            return "hours";
        }
        if (unit === ScheduleRepeatUnit.DAYS){
            return "days";
        }
        if (unit === ScheduleRepeatUnit.WEEKS){
            return "weeks";
        }
        if (unit === ScheduleRepeatUnit.MONTHS){
            return "months";
        }
        return unit === ScheduleRepeatUnit.YEARS ? "years" : "";
    }

    /**
     * The duration unit of a schedule as lower-case text.
     * @param {Schedule} schedule
     * @return {string}
     */
    public static durationUnitText(schedule: Schedule): string {
        const unit: ScheduleDurationUnit = schedule.getDurationUnit();
        if (unit === ScheduleDurationUnit.MINUTES){
            return "minutes";
        }
        return unit === ScheduleDurationUnit.HOURS ? "hours" : "";
    }

    /**
     * Whether two lists hold the same labels in the same order.
     * @param {string[]} a
     * @param {string[]} b
     * @return {boolean}
     */
    public static async sameTexts(a: Array<string>, b: Array<string>): Promise<boolean> {
        if (/* size */(<number>a.length) !== /* size */(<number>b.length)){
            return false;
        }
        for(let i: number = 0; i < /* size */(<number>a.length); i++) {{
            if (!(/* get */a[i] === /* get */b[i])){
                return false;
            }
        };}
        return true;
    }
}
ScheduleCalendar["__class"] = "gui.logic.ScheduleCalendar";




import { ScheduleForm } from './ScheduleForm';


import { ScheduleOccurrences } from './ScheduleOccurrences';


import { ScheduleDates } from './ScheduleDates';

