/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RepeatUnit } from 'dtps/RepeatUnit';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The occurrences of a schedule as the calendar shows them (SCH-2, interpretations I-4 to I-6): occurrence k
 * is the start plus k intervals, up to and including the time {@link DtpsUiConstants#CALENDAR_HORIZON_YEARS}
 * years after the start. Plain Java that JSweet can transpile, testable on the JVM.
 * @class
 */
export class Occurrences {
    static MINUTES_PER_HOUR: number = 60;

    static MINUTES_PER_DAY: number = 1440;

    static MONTHS_PER_YEAR: number = 12;

    /**
     * @param {string} startTime   {@code yyyy-MM-ddTHH:mm}
     * @param {number} repeatEvery the number of units between two occurrences, at least 1
     * @return {number[]} the minute stamps of the occurrences from {@code from} to {@code to}, both included, in order
     * @param {RepeatUnit} unit
     * @param {number} from
     * @param {number} to
     */
    public static async within(startTime: string, repeatEvery: number, unit: RepeatUnit, from: number, to: number): Promise<Array<number>> {
        const found: Array<number> = <any>([]);
        const start: number = CalendarMath.minuteStamp(startTime);
        const first: CalendarMath.Day = CalendarMath.parseDate(startTime.substring(0, 10));
        const timeOfDay: number = start - CalendarMath.dayNumber(first.year, first.month, first.day) * 1440.0;
        const horizon: number = Occurrences.stampAfterMonths(first, timeOfDay, DtpsUiConstants.CALENDAR_HORIZON_YEARS * Occurrences.MONTHS_PER_YEAR);
        const last: number = Math.min(to, horizon);
        if (unit === RepeatUnit.MONTHS || unit === RepeatUnit.YEARS){
            const months: number = repeatEvery * (unit === RepeatUnit.YEARS ? 1.0 * Occurrences.MONTHS_PER_YEAR : 1.0);
            for(let k: number = 0; k * months <= DtpsUiConstants.CALENDAR_HORIZON_YEARS * Occurrences.MONTHS_PER_YEAR; k++) {{
                const stamp: number = k === 0 ? start : Occurrences.stampAfterMonths(first, timeOfDay, (<number>(k * months)|0));
                if (stamp >= from && stamp <= last){
                    /* add */(found.push(stamp)>0);
                }
            };}
            return found;
        }
        const step: number = repeatEvery * 1.0 * Occurrences.minutesOf(unit);
        for(let k: number = Math.max(0, Math.ceil((from - start) / step)); start + k * step <= last; k++) {{
            /* add */(found.push(start + k * step)>0);
        };}
        return found;
    }

    /**
     * The minute stamp that stands for no occurrence before the end of the year 9999.
     * @return {number}
     */
    public static none(): number {
        return CalendarMath.dayNumber(10000, 1, 1) * 1440.0;
    }

    /**
     * The first occurrence at or after a time, of the series without a horizon (SCH-3, interpretation I-4).
     * 
     * @return {number} its minute stamp, or {@link #none()}
     * @param {string} startTime
     * @param {number} repeatEvery
     * @param {RepeatUnit} unit
     * @param {number} now
     */
    public static next(startTime: string, repeatEvery: number, unit: RepeatUnit, now: number): number {
        const start: number = CalendarMath.minuteStamp(startTime);
        if (start >= now){
            return start;
        }
        if (unit !== RepeatUnit.MONTHS && unit !== RepeatUnit.YEARS){
            const step: number = repeatEvery * 1.0 * Occurrences.minutesOf(unit);
            return Math.min(Occurrences.none(), start + Math.ceil((now - start) / step) * step);
        }
        const first: CalendarMath.Day = CalendarMath.parseDate(startTime.substring(0, 10));
        const current: CalendarMath.Day = CalendarMath.dayOf((<number>Math.floor(now / 1440)|0));
        const timeOfDay: number = start - CalendarMath.dayNumber(first.year, first.month, first.day) * 1440.0;
        const months: number = repeatEvery * (unit === RepeatUnit.YEARS ? 1.0 * Occurrences.MONTHS_PER_YEAR : 1.0);
        const firstIndex: number = first.year * Occurrences.MONTHS_PER_YEAR + first.month - 1;
        const passed: number = current.year * Occurrences.MONTHS_PER_YEAR + current.month - 1 - firstIndex;
        for(let k: number = Math.max(1, Math.floor(passed / months) - 1); firstIndex + k * months < 10000 * Occurrences.MONTHS_PER_YEAR; k++) {{
            const stamp: number = Occurrences.stampAfterMonths(first, timeOfDay, (<number>(k * months)|0));
            if (stamp >= now){
                return stamp;
            }
        };}
        return Occurrences.none();
    }

    /*private*/ static minutesOf(unit: RepeatUnit): number {
        if (unit === RepeatUnit.HOURS){
            return Occurrences.MINUTES_PER_HOUR;
        }
        return unit === RepeatUnit.DAYS ? Occurrences.MINUTES_PER_DAY : 7 * Occurrences.MINUTES_PER_DAY;
    }

    /**
     * The same day and time so many months later; a day that month lacks becomes its last day (I-6).
     * @param {CalendarMath.Day} date
     * @param {number} timeOfDay
     * @param {number} months
     * @return {number}
     * @private
     */
    /*private*/ static stampAfterMonths(date: CalendarMath.Day, timeOfDay: number, months: number): number {
        const index: number = date.year * Occurrences.MONTHS_PER_YEAR + date.month - 1 + months;
        const year: number = (index / Occurrences.MONTHS_PER_YEAR|0);
        const month: number = index % Occurrences.MONTHS_PER_YEAR + 1;
        const day: number = Math.min(date.day, CalendarMath.daysInMonth(year, month));
        return CalendarMath.dayNumber(year, month, day) * 1440.0 + timeOfDay;
    }
}
Occurrences["__class"] = "gui.logic.Occurrences";




import { DtpsUiConstants } from './DtpsUiConstants';


import { CalendarMath } from './CalendarMath';

