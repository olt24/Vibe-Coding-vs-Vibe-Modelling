/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The month calendar (SCH-2). A cell is the date of a day of the shown month, or the date led by
 * {@link #OUTSIDE} for a day of a neighbouring month that fills a week; such a day stays empty.
 * JSweet-safe.
 * @class
 */
export class ScheduleCalendar {
    public static OUTSIDE: string = "~";

    static MONTHS: string[]; public static MONTHS_$LI$(): string[] { if (ScheduleCalendar.MONTHS == null) { ScheduleCalendar.MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]; }  return ScheduleCalendar.MONTHS; }

    public static title(year: number, month: number): string {
        return month < 1 || month > 12 ? "" : ScheduleCalendar.MONTHS_$LI$()[month - 1] + " " + year;
    }

    /**
     * The Mondays of the weeks that hold days of the month.
     * @param {number} year
     * @param {number} month
     * @return {string[]}
     */
    public static async weeks(year: number, month: number): Promise<Array<string>> {
        const weeks: Array<string> = <any>([]);
        if (month < 1 || month > 12){
            return weeks;
        }
        const first: number = CalendarDates.dayNumber(year, month, 1);
        const last: number = first + CalendarDates.daysInMonth(year, month) - 1;
        const sinceMonday: number = ((first + 3) % 7 + 7) % 7;
        for(let monday: number = first - sinceMonday; monday <= last; monday += 7) {{
            /* add */(weeks.push(CalendarDates.dateOf(monday))>0);
        };}
        return weeks;
    }

    /**
     * The seven cells of a week of the shown month.
     * @param {number} year
     * @param {number} month
     * @param {string} monday
     * @return {string[]}
     */
    public static async cells(year: number, month: number, monday: string): Promise<Array<string>> {
        const cells: Array<string> = <any>([]);
        const day: number = CalendarDates.parseDay(monday);
        for(let i: number = 0; i < 7; i++) {{
            const parts: number[] = CalendarDates.dateOfDay(day + i);
            const date: string = CalendarDates.dateOf(day + i);
            /* add */(cells.push(parts[0] === year && parts[1] === month ? date : ScheduleCalendar.OUTSIDE + date)>0);
        };}
        return cells;
    }

    public static isOutside(cell: string): boolean {
        return /* startsWith */((str, searchString, position = 0) => str.substr(position, searchString.length) === searchString)(cell, ScheduleCalendar.OUTSIDE);
    }

    /**
     * The number of the day within its month.
     * @param {string} cell
     * @return {string}
     */
    public static dayLabel(cell: string): string {
        const date: string = ScheduleCalendar.isOutside(cell) ? cell.substring(1) : cell;
        return "" + RunForm.wholeNumber(date.substring(8, 10));
    }

    /**
     * The times at which a schedule occurs on the day of a cell.
     * @param {string} startTime
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {string} cell
     * @return {string[]}
     */
    public static async times(startTime: string, every: number, unit: RepeatUnit, cell: string): Promise<Array<string>> {
        const times: Array<string> = <any>([]);
        if (cell == null || startTime == null || ScheduleCalendar.isOutside(cell)){
            return times;
        }
        const from: number = <number>CalendarDates.parseDay(cell) * CalendarDates.MINUTES_PER_DAY;
        const occurrences: Array<number> = (await GemListUtil.toArraySync(await CalendarDates.occurrences(CalendarDates.moment(startTime), every, unit, from, from + CalendarDates.MINUTES_PER_DAY)));
        for(let index = 0; index < occurrences.length; index++) {
            let at = occurrences[index];
            {
                /* add */(times.push(CalendarDates.timeOf(at))>0);
            }
        }
        return times;
    }

    /**
     * The schedules that occur on the day of a cell, the earliest first, then the oldest.
     * @param {Schedule[]} schedules
     * @param {string} cell
     * @return {Schedule[]}
     */
    public static async onDay(schedules: Array<Schedule>, cell: string): Promise<Array<Schedule>> {
        const found: Array<Schedule> = <any>([]);
        const firsts: Array<string> = <any>([]);
        if (schedules == null){
            return found;
        }
        for(let index = 0; index < schedules.length; index++) {
            let schedule = schedules[index];
            {
                const times: Array<string> = (await GemListUtil.toArraySync(await ScheduleCalendar.times(schedule.getStartTime(), schedule.getRepeatEvery(), schedule.getRepeatUnit(), cell)));
                if (/* isEmpty */(times.length == 0)){
                    continue;
                }
                const first: string = /* get */times[0];
                let position: number = 0;
                while((position < /* size */(<number>found.length) && (/* compareTo *//* get */firsts[position].localeCompare(first) < 0 || (/* get */firsts[position] === first) && /* get */found[position].getGemId() < schedule.getGemId()))) {{
                    position++;
                }};
                /* add */found.splice(position, 0, schedule);
                /* add */firsts.splice(position, 0, first);
            }
        }
        return found;
    }

    /**
     * The times of the occurrences of a day, the description and the machine.
     * @param {string[]} times
     * @param {string} description
     * @param {string} machine
     * @return {string}
     */
    public static async label(times: Array<string>, description: string, machine: string): Promise<string> {
        const label: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        for(let index = 0; index < times.length; index++) {
            let time = times[index];
            {
                /* append */(sb => { sb.str += <any>time; return sb; })(/* append */(sb => { sb.str += <any>/* length */label.str.length === 0 ? "" : ", "; return sb; })(label));
            }
        }
        return label + " " + description + " \u00b7 " + ScheduleMachines.displayName(machine);
    }
}
ScheduleCalendar["__class"] = "gui.logic.ScheduleCalendar";




import { ScheduleMachines } from './ScheduleMachines';


import { RunForm } from './RunForm';


import { CalendarDates } from './CalendarDates';

