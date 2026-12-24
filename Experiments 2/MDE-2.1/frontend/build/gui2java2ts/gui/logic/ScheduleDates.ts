/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Calendar arithmetic with whole numbers (Decision "UI-only computations"): a day is the number of
 * days since 1970-01-01, a time the number of minutes since then, both as local wall time without
 * any shift for daylight saving. Plain Java that gives the same results in the browser, where the
 * date classes of the JVM are not reliable.
 * @class
 */
export class ScheduleDates {
    public static MINUTES_PER_DAY: number = 1440;

    public static isLeap(year: number): boolean {
        return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }

    public static daysInMonth(year: number, month: number): number {
        if (month === 2){
            return ScheduleDates.isLeap(year) ? 29 : 28;
        }
        return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
    }

    public static isRealDate(year: number, month: number, day: number): boolean {
        return year >= 1 && month >= 1 && month <= 12 && day >= 1 && day <= ScheduleDates.daysInMonth(year, month);
    }

    /**
     * Whether a text is a real calendar date written yyyy-MM-dd.
     * @param {string} text
     * @return {boolean}
     */
    public static isDateText(text: string): boolean {
        return ScheduleDates.parseDate(text) != null;
    }

    /**
     * {year, month, day} of a text yyyy-MM-dd, or null if it is not a real date written so.
     * @param {string} text
     * @return {int[]}
     */
    public static parseDate(text: string): number[] {
        if (text == null || text.length !== 10 || !(text.substring(4, 5) === ("-")) || !(text.substring(7, 8) === ("-"))){
            return null;
        }
        const year: number = SimulationForm.parseWhole(text.substring(0, 4));
        const month: number = SimulationForm.parseWhole(text.substring(5, 7));
        const day: number = SimulationForm.parseWhole(text.substring(8, 10));
        if (year < 0 || month < 0 || day < 0 || !ScheduleDates.isRealDate((<number>year|0), (<number>month|0), (<number>day|0))){
            return null;
        }
        return [(<number>year|0), (<number>month|0), (<number>day|0)];
    }

    /**
     * The number of minutes since 1970-01-01 00:00 of a text yyyy-MM-ddTHH:mm, or -1 if it is not one.
     * @param {string} text
     * @return {number}
     */
    public static parseMinutes(text: string): number {
        if (text == null || text.length !== 16 || !(text.substring(10, 11) === ("T")) || !(text.substring(13, 14) === (":"))){
            return -1;
        }
        const date: number[] = ScheduleDates.parseDate(text.substring(0, 10));
        const hour: number = SimulationForm.parseWhole(text.substring(11, 13));
        const minute: number = SimulationForm.parseWhole(text.substring(14, 16));
        if (date == null || hour < 0 || hour > 23 || minute < 0 || minute > 59){
            return -1;
        }
        return ScheduleDates.daysFromCivil(date[0], date[1], date[2]) * ScheduleDates.MINUTES_PER_DAY + hour * 60 + minute;
    }

    /*private*/ static floorDiv(a: number, b: number): number {
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(<number>a / <number>b));
    }

    /**
     * The day number of a date: days since 1970-01-01 (the algorithm of H. Hinnant).
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @return {number}
     */
    public static daysFromCivil(year: number, month: number, day: number): number {
        const y: number = month <= 2 ? year - 1 : year;
        const era: number = ScheduleDates.floorDiv(y, 400);
        const yearOfEra: number = y - era * 400;
        const monthIndex: number = month > 2 ? month - 3 : month + 9;
        const dayOfYear: number = ScheduleDates.floorDiv(153 * monthIndex + 2, 5) + day - 1;
        const dayOfEra: number = yearOfEra * 365 + ScheduleDates.floorDiv(yearOfEra, 4) - ScheduleDates.floorDiv(yearOfEra, 100) + dayOfYear;
        return era * 146097 + dayOfEra - 719468;
    }

    /**
     * {year, month, day} of a day number.
     * @param {number} days
     * @return {int[]}
     */
    public static civilFromDays(days: number): number[] {
        const z: number = days + 719468;
        const era: number = ScheduleDates.floorDiv(z, 146097);
        const dayOfEra: number = z - era * 146097;
        const yearOfEra: number = ScheduleDates.floorDiv(dayOfEra - ScheduleDates.floorDiv(dayOfEra, 1460) + ScheduleDates.floorDiv(dayOfEra, 36524) - ScheduleDates.floorDiv(dayOfEra, 146096), 365);
        const dayOfYear: number = dayOfEra - (365 * yearOfEra + ScheduleDates.floorDiv(yearOfEra, 4) - ScheduleDates.floorDiv(yearOfEra, 100));
        const monthIndex: number = ScheduleDates.floorDiv(5 * dayOfYear + 2, 153);
        const day: number = dayOfYear - ScheduleDates.floorDiv(153 * monthIndex + 2, 5) + 1;
        const month: number = monthIndex < 10 ? monthIndex + 3 : monthIndex - 9;
        const year: number = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
        return [(<number>year|0), (<number>month|0), (<number>day|0)];
    }

    /**
     * The day of the week of a day number: 0 for Monday to 6 for Sunday.
     * @param {number} days
     * @return {number}
     */
    public static weekday(days: number): number {
        const shifted: number = days + 3;
        return (<number>(shifted - ScheduleDates.floorDiv(shifted, 7) * 7)|0);
    }

    /**
     * The day number of the minute number.
     * @param {number} minutes
     * @return {number}
     */
    public static dayOf(minutes: number): number {
        return ScheduleDates.floorDiv(minutes, ScheduleDates.MINUTES_PER_DAY);
    }

    /**
     * The minutes since midnight of the minute number.
     * @param {number} minutes
     * @return {number}
     */
    public static minuteOfDay(minutes: number): number {
        return (<number>(minutes - ScheduleDates.dayOf(minutes) * ScheduleDates.MINUTES_PER_DAY)|0);
    }

    /**
     * A month counted from year 0: year × 12 + (month - 1).
     * @param {number} year
     * @param {number} month
     * @return {number}
     */
    public static monthNumber(year: number, month: number): number {
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>year) * 12 + (month - 1);
    }

    /**
     * The date k months after another; the day of the month is kept, or becomes the last day if the month is shorter.
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @param {number} months
     * @return {number}
     */
    public static addMonths(year: number, month: number, day: number, months: number): number {
        const total: number = ScheduleDates.monthNumber(year, month) + months;
        const targetYear: number = (<number>ScheduleDates.floorDiv(total, 12)|0);
        const targetMonth: number = (<number>(total - ScheduleDates.floorDiv(total, 12) * 12)|0) + 1;
        const targetDay: number = Math.min(day, ScheduleDates.daysInMonth(targetYear, targetMonth));
        return ScheduleDates.daysFromCivil(targetYear, targetMonth, targetDay);
    }

    /*private*/ static pad(value: number, width: number): string {
        let text: string = "" + value;
        while((text.length < width)) {{
            text = "0" + text;
        }};
        return text;
    }

    /**
     * yyyy-MM-dd of a day number.
     * @param {number} days
     * @return {string}
     */
    public static dateText(days: number): string {
        const date: number[] = ScheduleDates.civilFromDays(days);
        return ScheduleDates.pad(date[0], 4) + "-" + ScheduleDates.pad(date[1], 2) + "-" + ScheduleDates.pad(date[2], 2);
    }

    /**
     * HH:mm of a minute number.
     * @param {number} minutes
     * @return {string}
     */
    public static timeText(minutes: number): string {
        const minuteOfDay: number = ScheduleDates.minuteOfDay(minutes);
        return ScheduleDates.pad((minuteOfDay / 60|0), 2) + ":" + ScheduleDates.pad(minuteOfDay % 60, 2);
    }

    /**
     * yyyy-MM-ddTHH:mm of a minute number.
     * @param {number} minutes
     * @return {string}
     */
    public static dateTimeText(minutes: number): string {
        return ScheduleDates.dateText(ScheduleDates.dayOf(minutes)) + "T" + ScheduleDates.timeText(minutes);
    }
}
ScheduleDates["__class"] = "gui.logic.ScheduleDates";




import { SimulationForm } from './SimulationForm';

