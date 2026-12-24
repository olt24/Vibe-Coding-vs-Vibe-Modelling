/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { RepeatUnit } from 'dtps/RepeatUnit';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Calendar arithmetic on whole numbers (SCH-2, I-5, I-6). Dates are {@code yyyy-MM-dd}, a day
 * number counts the days since 1970-01-01, and a moment is a number of minutes since then, in
 * wall-clock time without daylight-saving shifts. Moments are {@code double}, so that no interval
 * overflows. JSweet-safe.
 * @class
 */
export class CalendarDates {
    public static MINUTES_PER_DAY: number = 1440;

    /**
     * How far the calendar repeats a schedule.
     */
    public static HORIZON_YEARS: number = 2;

    static LAST_YEAR: number = 1000000;

    static NEVER: number = 1.0E15;

    /*private*/ static quotient(value: number, by: number): number {
        return (<number>Math.floor(<number>value / by)|0);
    }

    public static isLeap(year: number): boolean {
        return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }

    public static daysInMonth(year: number, month: number): number {
        if (month === 2){
            return CalendarDates.isLeap(year) ? 29 : 28;
        }
        return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
    }

    public static dayNumber(year: number, month: number, day: number): number {
        const y: number = month <= 2 ? year - 1 : year;
        const era: number = CalendarDates.quotient(y, 400);
        const yearOfEra: number = y - era * 400;
        const dayOfYear: number = CalendarDates.quotient(153 * (month > 2 ? month - 3 : month + 9) + 2, 5) + day - 1;
        const dayOfEra: number = yearOfEra * 365 + CalendarDates.quotient(yearOfEra, 4) - CalendarDates.quotient(yearOfEra, 100) + dayOfYear;
        return era * 146097 + dayOfEra - 719468;
    }

    /**
     * Year, month and day of a day number.
     * @param {number} dayNumber
     * @return {int[]}
     */
    public static dateOfDay(dayNumber: number): number[] {
        const shifted: number = dayNumber + 719468;
        const era: number = CalendarDates.quotient(shifted, 146097);
        const dayOfEra: number = shifted - era * 146097;
        const yearOfEra: number = CalendarDates.quotient(dayOfEra - CalendarDates.quotient(dayOfEra, 1460) + CalendarDates.quotient(dayOfEra, 36524) - CalendarDates.quotient(dayOfEra, 146096), 365);
        const dayOfYear: number = dayOfEra - (365 * yearOfEra + CalendarDates.quotient(yearOfEra, 4) - CalendarDates.quotient(yearOfEra, 100));
        const shiftedMonth: number = CalendarDates.quotient(5 * dayOfYear + 2, 153);
        const day: number = dayOfYear - CalendarDates.quotient(153 * shiftedMonth + 2, 5) + 1;
        const month: number = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9;
        const year: number = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
        return [year, month, day];
    }

    /*private*/ static padded(value: number, width: number): string {
        let text: string = "" + value;
        while((text.length < width)) {{
            text = "0" + text;
        }};
        return text;
    }

    public static date(year: number, month: number, day: number): string {
        return CalendarDates.padded(year, 4) + "-" + CalendarDates.padded(month, 2) + "-" + CalendarDates.padded(day, 2);
    }

    public static dateOf(dayNumber: number): string {
        const parts: number[] = CalendarDates.dateOfDay(dayNumber);
        return CalendarDates.date(parts[0], parts[1], parts[2]);
    }

    /**
     * The day number of a date {@code yyyy-MM-dd} that exists, or null.
     * @param {string} text
     * @return {number}
     */
    public static parseDay(text: string): number {
        if (text == null || text.length !== 10 || !(text.substring(4, 5) === ("-")) || !(text.substring(7, 8) === ("-"))){
            return null;
        }
        const year: number = RunForm.wholeNumber(text.substring(0, 4));
        const month: number = RunForm.wholeNumber(text.substring(5, 7));
        const day: number = RunForm.wholeNumber(text.substring(8, 10));
        if (year < 1 || month < 1 || month > 12 || day < 1 || day > CalendarDates.daysInMonth(year, month)){
            return null;
        }
        const number: number = CalendarDates.dayNumber(year, month, day);
        return CalendarDates.dateOf(number) === text ? number : null;
    }

    /**
     * The moment of a start time {@code yyyy-MM-ddTHH:mm}.
     * @param {string} startTime
     * @return {number}
     */
    public static moment(startTime: string): number {
        const day: number = CalendarDates.parseDay(startTime.substring(0, 10));
        const hour: number = RunForm.wholeNumber(startTime.substring(11, 13));
        const minute: number = RunForm.wholeNumber(startTime.substring(14, 16));
        return <number>day * CalendarDates.MINUTES_PER_DAY + hour * 60 + minute;
    }

    /**
     * The time of day {@code HH:mm} of a moment.
     * @param {number} moment
     * @return {string}
     */
    public static timeOf(moment: number): string {
        const minutes: number = (<number>(moment - Math.floor(moment / CalendarDates.MINUTES_PER_DAY) * CalendarDates.MINUTES_PER_DAY)|0);
        return CalendarDates.padded(CalendarDates.quotient(minutes, 60), 2) + ":" + CalendarDates.padded(minutes % 60, 2);
    }

    /**
     * The minutes of an interval of hours, days or weeks, or 0 for months and years.
     * @param {RepeatUnit} unit
     * @return {number}
     * @private
     */
    /*private*/ static unitMinutes(unit: RepeatUnit): number {
        if (unit === RepeatUnit.HOURS){
            return 60;
        }
        if (unit === RepeatUnit.DAYS){
            return CalendarDates.MINUTES_PER_DAY;
        }
        if (unit === RepeatUnit.WEEKS){
            return 7 * CalendarDates.MINUTES_PER_DAY;
        }
        return 0;
    }

    /**
     * Occurrence k of a series, counted from its start. A month or year interval keeps the day of the
     * month and takes the last day where the month is shorter.
     * @param {number} start
     * @param {number} k
     * @param {number} every
     * @param {RepeatUnit} unit
     * @return {number}
     */
    public static occurrence(start: number, k: number, every: number, unit: RepeatUnit): number {
        const minutes: number = CalendarDates.unitMinutes(unit);
        if (minutes > 0){
            return start + <number>k * every * minutes;
        }
        const startDay: number = (<number>Math.floor(start / CalendarDates.MINUTES_PER_DAY)|0);
        const timeOfDay: number = start - <number>startDay * CalendarDates.MINUTES_PER_DAY;
        const parts: number[] = CalendarDates.dateOfDay(startDay);
        const months: number = <number>parts[0] * 12 + parts[1] - 1 + <number>k * every * (unit === RepeatUnit.YEARS ? 12 : 1);
        const year: number = Math.floor(months / 12);
        if (year > CalendarDates.LAST_YEAR){
            return CalendarDates.NEVER;
        }
        const month: number = (<number>(months - year * 12)|0) + 1;
        const day: number = Math.min(parts[2], CalendarDates.daysInMonth((<number>year|0), month));
        return <number>CalendarDates.dayNumber((<number>year|0), month, day) * CalendarDates.MINUTES_PER_DAY + timeOfDay;
    }

    /**
     * The last moment of the year 9999; nothing later is listed.
     * @return {number}
     */
    public static latest(): number {
        return <number>CalendarDates.dayNumber(9999, 12, 31) * CalendarDates.MINUTES_PER_DAY + CalendarDates.MINUTES_PER_DAY - 1;
    }

    /**
     * The first occurrence at or after a moment, on the series without a horizon (I-4); later than
     * {@link #latest()} if there is none before the year 10000.
     * @param {number} start
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {number} now
     * @return {number}
     */
    public static next(start: number, every: number, unit: RepeatUnit, now: number): number {
        if (now <= start){
            return start;
        }
        const minutes: number = CalendarDates.unitMinutes(unit);
        if (minutes > 0){
            const step: number = <number>every * minutes;
            return start + Math.ceil((now - start) / step) * step;
        }
        const from: number[] = CalendarDates.dateOfDay((<number>Math.floor(start / CalendarDates.MINUTES_PER_DAY)|0));
        const to: number[] = CalendarDates.dateOfDay((<number>Math.floor(now / CalendarDates.MINUTES_PER_DAY)|0));
        const step: number = <number>every * (unit === RepeatUnit.YEARS ? 12 : 1);
        let k: number = (<number>Math.max(0, Math.floor(((to[0] - from[0]) * 12 + to[1] - from[1]) / step) - 1)|0);
        let at: number = CalendarDates.occurrence(start, k, every, unit);
        while((at < now)) {{
            k++;
            at = CalendarDates.occurrence(start, k, every, unit);
        }};
        return at;
    }

    /**
     * The last moment at which the calendar still shows an occurrence.
     * @param {number} start
     * @return {number}
     */
    public static horizon(start: number): number {
        return CalendarDates.occurrence(start, 1, CalendarDates.HORIZON_YEARS, RepeatUnit.YEARS);
    }

    /**
     * The occurrences from {@code from} up to before {@code before}, not beyond the horizon.
     * @param {number} start
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {number} from
     * @param {number} before
     * @return {number[]}
     */
    public static async occurrences(start: number, every: number, unit: RepeatUnit, from: number, before: number): Promise<Array<number>> {
        const found: Array<number> = <any>([]);
        const last: number = CalendarDates.horizon(start);
        let k: number = 0;
        const minutes: number = CalendarDates.unitMinutes(unit);
        if (minutes > 0 && from > start){
            k = (<number>Math.ceil((from - start) / (<number>every * minutes))|0);
        }
        let at: number = CalendarDates.occurrence(start, k, every, unit);
        while((at < before && at <= last)) {{
            if (at >= from){
                /* add */(found.push(at)>0);
            }
            k++;
            at = CalendarDates.occurrence(start, k, every, unit);
        }};
        return found;
    }
}
CalendarDates["__class"] = "gui.logic.CalendarDates";




import { RunForm } from './RunForm';

