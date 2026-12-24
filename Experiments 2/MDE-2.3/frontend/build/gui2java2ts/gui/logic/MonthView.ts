/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What the month calendar shows (SCH-2): the month, its days and what happens on them. A month is written
 * {@code yyyy-MM}, a day {@code yyyy-MM-dd}; a blank day fills a week outside the month. Plain Java that
 * JSweet can transpile, testable on the JVM.
 * @class
 */
export class MonthView {
    public static WARNING_MARK: string = "\u26a0";

    static NAMES: string = "January February March April May June July August September October November December";

    /**
     * The month of a day.
     * @param {string} day
     * @return {string}
     */
    public static monthOf(day: string): string {
        return day.substring(0, 7);
    }

    /**
     * The month so many months later, or earlier for a negative number; the first year is the earliest.
     * @param {string} month
     * @param {number} months
     * @return {string}
     */
    public static shifted(month: string, months: number): string {
        const first: CalendarMath.Day = CalendarMath.parseDate(month + "-01");
        let index: number = first.year * 12 + first.month - 1 + months;
        index = Math.max(12, Math.min(index, 9999 * 12 + 11));
        return MonthView.monthOf(CalendarMath.formatDate((index / 12|0), index % 12 + 1, 1));
    }

    public static title(month: string): string {
        const first: CalendarMath.Day = CalendarMath.parseDate(month + "-01");
        if (first == null){
            return "";
        }
        return StringHelper.split(MonthView.NAMES, " ")[first.month - 1] + " " + first.year;
    }

    /**
     * The cells of the month in whole weeks from Monday: its days, with blanks around them.
     * @param {string} month
     * @return {string[]}
     */
    public static async days(month: string): Promise<Array<string>> {
        const days: Array<string> = <any>([]);
        const first: CalendarMath.Day = CalendarMath.parseDate(month + "-01");
        if (first == null){
            return days;
        }
        const blanks: number = CalendarMath.weekday(CalendarMath.dayNumber(first.year, first.month, 1));
        for(let i: number = 0; i < blanks; i++) {{
            /* add */(days.push("")>0);
        };}
        for(let day: number = 1; day <= CalendarMath.daysInMonth(first.year, first.month); day++) {{
            /* add */(days.push(CalendarMath.formatDate(first.year, first.month, day))>0);
        };}
        while((/* size */(<number>days.length) % 7 !== 0)) {{
            /* add */(days.push("")>0);
        }};
        return days;
    }

    public static dayNumberText(day: string): string {
        return /* isEmpty */(day.length === 0) ? "" : "" + CalendarMath.parseDate(day).day;
    }

    /**
     * The times of day, as {@code HH:mm}, at which the schedule occurs on the day.
     * @param {Schedule} schedule
     * @param {string} day
     * @return {string[]}
     */
    public static async times(schedule: Schedule, day: string): Promise<Array<string>> {
        const times: Array<string> = <any>([]);
        const date: CalendarMath.Day = CalendarMath.parseDate(day);
        if (date == null){
            return times;
        }
        const start: number = CalendarMath.dayNumber(date.year, date.month, date.day) * 1440.0;
        {
            let array = (await GemListUtil.toArraySync(await Occurrences.within(schedule.getStartTime(), schedule.getRepeatEvery(), schedule.getRepeatUnit(), start, start + 1439)));
            for(let index = 0; index < array.length; index++) {
                let stamp = array[index];
                {
                    /* add */(times.push(CalendarMath.formatTime(stamp))>0);
                }
            }
        }
        return times;
    }

    /**
     * The schedules that occur on the day, in the order of the list.
     * @param {Schedule[]} schedules
     * @param {string} day
     * @return {Schedule[]}
     */
    public static async schedulesOn(schedules: Array<Schedule>, day: string): Promise<Array<Schedule>> {
        const found: Array<Schedule> = <any>([]);
        if (schedules == null || /* isEmpty */(day.length === 0)){
            return found;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                if (!/* isEmpty */((await GemListUtil.toArraySync((await MonthView.times(schedule, day)))).length == 0)){
                    /* add */(found.push(schedule)>0);
                }
            }
        }
        return found;
    }

    public static async machineName(scheduleKey: string): Promise<string> {
        const index: number = await (await GemListUtil.toArraySync((await ScheduleInput.machineKeys()))).indexOf(scheduleKey);
        return index < 0 ? scheduleKey : StringHelper.split(DtpsUiConstants.MACHINE_NAMES, ";")[index];
    }

    /**
     * The label of an occurrence: time, description and machine, behind a warning mark while the schedule is
     * unconfirmed.
     * @param {Schedule} schedule
     * @param {string} time
     * @return {string}
     */
    public static async label(schedule: Schedule, time: string): Promise<string> {
        const mark: string = schedule.isExactTimeSpecified() ? "" : MonthView.WARNING_MARK + " ";
        return mark + time + " " + schedule.getDescription() + " \u00b7 " + await MonthView.machineName(schedule.getMachine());
    }
}
MonthView["__class"] = "gui.logic.MonthView";




import { DtpsUiConstants } from './DtpsUiConstants';


import { ScheduleInput } from './ScheduleInput';


import { Occurrences } from './Occurrences';


import { CalendarMath } from './CalendarMath';

