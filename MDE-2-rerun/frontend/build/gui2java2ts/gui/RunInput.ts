/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What the entries of the run parameter form mean: the defaults and ranges of SRS Table 3.2, T and
 * the real duration. The text is read character by character, because the number parsing of the
 * browser answers "not a number" where Java fails, and the two have to agree.
 * @class
 */
export class RunInput {
    /**
     * The kinds of entries, each with its range.
     */
    public static DAYS: string = "days";

    public static HOURS: string = "hours";

    public static MINUTES: string = "minutes";

    public static SPEED: string = "speed";

    public static INTERVAL: string = "interval";

    public static MULTIPLIER: string = "multiplier";

    public static DEFAULT_DAYS: string = "0";

    public static DEFAULT_HOURS: string = "2";

    public static DEFAULT_MINUTES: string = "30";

    public static DEFAULT_SPEED: string = "2";

    public static DEFAULT_INTERVAL: string = "1.0";

    public static DEFAULT_MULTIPLIER: string = "1.0";

    /**
     * What is shown for a value that cannot be computed from the entries.
     */
    public static UNKNOWN: string = "-";

    static MINUTES_PER_DAY: number = 1440;

    static MAX_DURATION_MINUTES: number; public static MAX_DURATION_MINUTES_$LI$(): number { if (RunInput.MAX_DURATION_MINUTES == null) { RunInput.MAX_DURATION_MINUTES = 365 * RunInput.MINUTES_PER_DAY; }  return RunInput.MAX_DURATION_MINUTES; }

    static DIGITS: string = "0123456789";

    /**
     * The whole number the text holds, or -1 if it holds none.
     * @param {string} text
     * @return {number}
     */
    public static whole(text: string): number {
        if (text == null){
            return -1;
        }
        const digits: string = text.trim();
        if (digits.length === 0 || digits.length > 6){
            return -1;
        }
        let value: number = 0;
        for(let i: number = 0; i < digits.length; i++) {{
            const digit: number = RunInput.DIGITS.indexOf(digits.substring(i, i + 1));
            if (digit < 0){
                return -1;
            }
            value = value * 10 + digit;
        };}
        return value;
    }

    /**
     * The tenths of a number with at most one decimal after a point or comma, or -1.
     * @param {string} text
     * @return {number}
     */
    public static tenths(text: string): number {
        if (text == null){
            return -1;
        }
        const number: string = /* replace */text.trim().split(",").join(".");
        const point: number = number.indexOf(".");
        if (point < 0){
            const value: number = RunInput.whole(number);
            return value < 0 ? -1 : value * 10;
        }
        const decimal: string = number.substring(point + 1);
        const before: number = RunInput.whole(number.substring(0, point));
        const after: number = RunInput.whole(decimal);
        if (decimal.length !== 1 || before < 0 || after < 0){
            return -1;
        }
        return before * 10 + after;
    }

    /**
     * The number an entry with a decimal stands for; only for a valid entry.
     * @param {string} text
     * @return {number}
     */
    public static decimal(text: string): number {
        return RunInput.tenths(text) / 10.0;
    }

    /**
     * Whether the text lies in the range of its kind.
     * @param {string} kind
     * @param {string} text
     * @return {boolean}
     */
    public static isValid(kind: string, text: string): boolean {
        if (kind === RunInput.DAYS){
            return RunInput.within(RunInput.whole(text), 0, 365);
        }
        if (kind === RunInput.HOURS){
            return RunInput.within(RunInput.whole(text), 0, 23);
        }
        if (kind === RunInput.MINUTES){
            return RunInput.within(RunInput.whole(text), 0, 59);
        }
        if (kind === RunInput.SPEED){
            return RunInput.within(RunInput.whole(text), 1, 500);
        }
        if (kind === RunInput.INTERVAL){
            return RunInput.within(RunInput.tenths(text), 10, 50);
        }
        return RunInput.within(RunInput.tenths(text), 5, 20);
    }

    /**
     * The allowed values of a kind, in words.
     * @param {string} kind
     * @return {string}
     */
    public static range(kind: string): string {
        if (kind === RunInput.DAYS){
            return "Allowed: 0 to 365";
        }
        if (kind === RunInput.HOURS){
            return "Allowed: 0 to 23";
        }
        if (kind === RunInput.MINUTES){
            return "Allowed: 0 to 59";
        }
        if (kind === RunInput.SPEED){
            return "Allowed: 1 to 500";
        }
        if (kind === RunInput.INTERVAL){
            return "Allowed: 1.0 to 5.0 with one decimal";
        }
        return "Allowed: 0.5 to 2.0 with one decimal";
    }

    /**
     * T in minutes as entered, whether allowed or not; -1 if a part is invalid.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @return {number}
     */
    public static enteredMinutes(days: string, hours: string, minutes: string): number {
        if (!RunInput.isValid(RunInput.DAYS, days) || !RunInput.isValid(RunInput.HOURS, hours) || !RunInput.isValid(RunInput.MINUTES, minutes)){
            return -1;
        }
        return RunInput.whole(days) * RunInput.MINUTES_PER_DAY + RunInput.whole(hours) * 60 + RunInput.whole(minutes);
    }

    /**
     * Whether the three parts give a T between 1 min and 365 days.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @return {boolean}
     */
    public static isDurationValid(days: string, hours: string, minutes: string): boolean {
        return RunInput.within(RunInput.enteredMinutes(days, hours, minutes), 1, RunInput.MAX_DURATION_MINUTES_$LI$());
    }

    public static durationText(days: string, hours: string, minutes: string): string {
        const total: number = RunInput.enteredMinutes(days, hours, minutes);
        if (total < 0){
            return "T = " + RunInput.UNKNOWN;
        }
        if (!RunInput.isDurationValid(days, hours, minutes)){
            return "T = " + total + " min is not allowed: 1 min to 365 days";
        }
        return "T = " + total + " min";
    }

    /**
     * T × 60 ÷ s seconds, with one decimal only where needed.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @return {string}
     */
    public static realDurationText(days: string, hours: string, minutes: string, speed: string): string {
        if (!RunInput.isDurationValid(days, hours, minutes) || !RunInput.isValid(RunInput.SPEED, speed)){
            return "Real duration: " + RunInput.UNKNOWN;
        }
        const factor: number = RunInput.whole(speed);
        const tenthsOfSeconds: number = ((RunInput.enteredMinutes(days, hours, minutes) * 600 + (factor / 2|0)) / factor|0);
        const seconds: number = (tenthsOfSeconds / 10|0);
        const rest: number = tenthsOfSeconds - seconds * 10;
        return "Real duration: " + seconds + (rest === 0 ? "" : "." + rest) + " s";
    }

    /*private*/ static within(value: number, min: number, max: number): boolean {
        return value >= min && value <= max;
    }
}
RunInput["__class"] = "gui.RunInput";



