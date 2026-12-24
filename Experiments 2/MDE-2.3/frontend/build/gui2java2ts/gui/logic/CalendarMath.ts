/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Calendar arithmetic on whole numbers: years, months, days and minutes of local wall time, without time
 * zones (PLAN.md "UI-only computations", I-6, I-7). A day number counts the days since 1970-01-01, a minute
 * stamp the minutes since then. Plain Java that JSweet can transpile, testable on the JVM.
 * @class
 */
export class CalendarMath {
    static DIGITS: string = "0123456789";

    public static isLeapYear(year: number): boolean {
        return year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    }

    public static daysInMonth(year: number, month: number): number {
        if (month === 2){
            return CalendarMath.isLeapYear(year) ? 29 : 28;
        }
        return month === 4 || month === 6 || month === 9 || month === 11 ? 30 : 31;
    }

    /**
     * The days from 1970-01-01 to the date.
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @return {number}
     */
    public static dayNumber(year: number, month: number, day: number): number {
        const shiftedYear: number = month <= 2 ? year - 1 : year;
        const era: number = (shiftedYear / 400|0);
        const yearOfEra: number = shiftedYear - era * 400;
        const shiftedMonth: number = month > 2 ? month - 3 : month + 9;
        const dayOfYear: number = ((153 * shiftedMonth + 2) / 5|0) + day - 1;
        const dayOfEra: number = yearOfEra * 365 + (yearOfEra / 4|0) - (yearOfEra / 100|0) + dayOfYear;
        return era * 146097 + dayOfEra - 719468;
    }

    /**
     * The date of a day number from the year 1 on.
     * @param {number} dayNumber
     * @return {CalendarMath.Day}
     */
    public static dayOf(dayNumber: number): CalendarMath.Day {
        const shifted: number = dayNumber + 719468;
        const era: number = (shifted / 146097|0);
        const dayOfEra: number = shifted - era * 146097;
        const yearOfEra: number = ((dayOfEra - (dayOfEra / 1460|0) + (dayOfEra / 36524|0) - (dayOfEra / 146096|0)) / 365|0);
        const dayOfYear: number = dayOfEra - (365 * yearOfEra + (yearOfEra / 4|0) - (yearOfEra / 100|0));
        const shiftedMonth: number = ((5 * dayOfYear + 2) / 153|0);
        const day: number = dayOfYear - ((153 * shiftedMonth + 2) / 5|0) + 1;
        const month: number = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9;
        const year: number = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
        return new CalendarMath.Day(year, month, day);
    }

    /**
     * The day of the week, 0 for Monday to 6 for Sunday.
     * @param {number} dayNumber
     * @return {number}
     */
    public static weekday(dayNumber: number): number {
        return ((dayNumber + 3) % 7 + 7) % 7;
    }

    /**
     * The date of {@code yyyy-MM-dd}, or null if the text is no such date.
     * @param {string} text
     * @return {CalendarMath.Day}
     */
    public static parseDate(text: string): CalendarMath.Day {
        if (text == null || text.length !== 10 || !("-" === text.substring(4, 5)) || !("-" === text.substring(7, 8))){
            return null;
        }
        const year: number = CalendarMath.number(text.substring(0, 4));
        const month: number = CalendarMath.number(text.substring(5, 7));
        const day: number = CalendarMath.number(text.substring(8, 10));
        if (year < 1 || month < 1 || month > 12 || day < 1 || day > CalendarMath.daysInMonth(year, month)){
            return null;
        }
        return new CalendarMath.Day(year, month, day);
    }

    /**
     * The minute stamp of {@code yyyy-MM-ddTHH:mm}.
     * @param {string} dateTime
     * @return {number}
     */
    public static minuteStamp(dateTime: string): number {
        const date: CalendarMath.Day = CalendarMath.parseDate(dateTime.substring(0, 10));
        const minutes: number = CalendarMath.number(dateTime.substring(11, 13)) * 60 + CalendarMath.number(dateTime.substring(14, 16));
        return CalendarMath.dayNumber(date.year, date.month, date.day) * 1440.0 + minutes;
    }

    public static formatDate(year: number, month: number, day: number): string {
        return CalendarMath.padded(year, 4) + "-" + CalendarMath.padded(month, 2) + "-" + CalendarMath.padded(day, 2);
    }

    /**
     * The time of day of a minute stamp as {@code HH:mm}.
     * @param {number} minuteStamp
     * @return {string}
     */
    public static formatTime(minuteStamp: number): string {
        const minutes: number = (<number>(minuteStamp - Math.floor(minuteStamp / 1440) * 1440)|0);
        return CalendarMath.padded((minutes / 60|0), 2) + ":" + CalendarMath.padded(minutes % 60, 2);
    }

    static padded(value: number, width: number): string {
        let text: string = "" + value;
        while((text.length < width)) {{
            text = "0" + text;
        }};
        return text;
    }

    /**
     * The value of a text of digits, or -1 if it holds anything else.
     * @param {string} text
     * @return {number}
     * @private
     */
    static number(text: string): number {
        let value: number = 0;
        for(let i: number = 0; i < text.length; i++) {{
            const digit: number = CalendarMath.DIGITS.indexOf(text.substring(i, i + 1));
            if (digit < 0){
                return -1;
            }
            value = value * 10 + digit;
        };}
        return value;
    }
}
CalendarMath["__class"] = "gui.logic.CalendarMath";


export namespace CalendarMath {

    /**
     * A date of the calendar.
     * @param {number} year
     * @param {number} month
     * @param {number} day
     * @class
     */
    export class Day {
        public year: number;

        public month: number;

        public day: number;

        public constructor(year: number, month: number, day: number) {
            if (this.year === undefined) { this.year = 0; }
            if (this.month === undefined) { this.month = 0; }
            if (this.day === undefined) { this.day = 0; }
            this.year = year;
            this.month = month;
            this.day = day;
        }
    }
    Day["__class"] = "gui.logic.CalendarMath.Day";

}



