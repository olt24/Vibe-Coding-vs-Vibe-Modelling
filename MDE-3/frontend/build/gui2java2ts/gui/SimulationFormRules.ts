/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Parsing, range checks and formatting for the run parameter form (SRS Table 3.2). Plain static
 * code that is transpiled by JSweet: no exceptions are used for parsing and no integer division
 * is used, because both behave differently in JavaScript. The limits are those of the backend
 * validation, which still has the last word.
 * @class
 */
export class SimulationFormRules {
    public static DEFAULT_DAYS: string = "0";

    public static DEFAULT_HOURS: string = "2";

    public static DEFAULT_MINUTES: string = "30";

    public static DEFAULT_SPEED: string = "2";

    public static DEFAULT_INTERVAL: string = "1.0";

    public static DEFAULT_MULTIPLIER: string = "1.0";

    /**
     * Machine names in process order (SRS Table 1.2).
     */
    public static MACHINES: string[]; public static MACHINES_$LI$(): string[] { if (SimulationFormRules.MACHINES == null) { SimulationFormRules.MACHINES = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return SimulationFormRules.MACHINES; }

    static MAX_DIGITS: number = 9;

    static MAX_TOTAL_MINUTES: number = 365.0 * 1440.0;

    constructor() {
    }

    /**
     * A whole number written with digits only, or null.
     * @param {string} text
     * @return {number}
     */
    public static parseInteger(text: string): number {
        if (text == null){
            return null;
        }
        const t: string = text.trim();
        if (t.length === 0 || t.length > SimulationFormRules.MAX_DIGITS){
            return null;
        }
        let value: number = 0;
        for(let i: number = 0; i < t.length; i++) {{
            const c: string = t.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) < '0'.charCodeAt(0) || (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) > '9'.charCodeAt(0)){
                return null;
            }
            value = value * 10 + ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) - '0'.charCodeAt(0));
        };}
        return value;
    }

    /**
     * A number with at most one decimal (separator '.' or ','), or null.
     * @param {string} text
     * @return {number}
     */
    public static parseOneDecimal(text: string): number {
        if (text == null){
            return null;
        }
        const t: string = text.trim();
        let separator: number = -1;
        for(let i: number = 0; i < t.length; i++) {{
            const c: string = t.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '.'.charCodeAt(0) || (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == ','.charCodeAt(0)){
                if (separator >= 0){
                    return null;
                }
                separator = i;
            }
        };}
        const whole: string = separator < 0 ? t : t.substring(0, separator);
        const decimal: string = separator < 0 ? "" : t.substring(separator + 1);
        if (decimal.length > 1){
            return null;
        }
        const w: number = SimulationFormRules.parseInteger(whole);
        if (w == null){
            return null;
        }
        let tenth: number = 0;
        if (decimal.length === 1){
            const d: number = SimulationFormRules.parseInteger(decimal);
            if (d == null){
                return null;
            }
            tenth = /* intValue */(d|0);
        }
        return /* intValue */(w|0) + tenth / 10.0;
    }

    /**
     * The reason an integer entry is invalid, or null.
     * @param {string} label
     * @param {string} text
     * @param {number} min
     * @param {number} max
     * @return {string}
     */
    public static integerError(label: string, text: string, min: number, max: number): string {
        const v: number = SimulationFormRules.parseInteger(text);
        if (v == null || /* intValue */(v|0) < min || /* intValue */(v|0) > max){
            return label + " must be a whole number between " + min + " and " + max + ".";
        }
        return null;
    }

    /**
     * The reason a one-decimal entry is invalid, or null.
     * @param {string} label
     * @param {string} text
     * @param {number} min
     * @param {number} max
     * @return {string}
     */
    public static decimalError(label: string, text: string, min: number, max: number): string {
        const v: number = SimulationFormRules.parseOneDecimal(text);
        if (v == null || /* doubleValue */v < min - 1.0E-9 || /* doubleValue */v > max + 1.0E-9){
            return label + " must be a number between " + SimulationFormRules.oneDecimal(min) + " and " + SimulationFormRules.oneDecimal(max) + " with one decimal.";
        }
        return null;
    }

    /**
     * The first problem of the whole form in the order of the inputs, or null if the form is valid.
     * 
     * @param {java.lang.String[]} multipliers the six multiplier entries in process order
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @return {string}
     */
    public static firstError(days: string, hours: string, minutes: string, speed: string, interval: string, multipliers: string[]): string {
        let e: string = SimulationFormRules.integerError("Days", days, 0, 365);
        if (e == null){
            e = SimulationFormRules.integerError("Hours", hours, 0, 23);
        }
        if (e == null){
            e = SimulationFormRules.integerError("Minutes", minutes, 0, 59);
        }
        if (e == null){
            const total: number = /* doubleValue */SimulationFormRules.totalMinutes(days, hours, minutes);
            if (total < 1){
                e = "The simulated duration must be at least 1 minute.";
            } else if (total > SimulationFormRules.MAX_TOTAL_MINUTES){
                e = "The simulated duration must not exceed 365 days.";
            }
        }
        if (e == null){
            e = SimulationFormRules.integerError("The speed multiplier", speed, 1, 500);
        }
        if (e == null){
            e = SimulationFormRules.decimalError("The package generation interval", interval, 1.0, 5.0);
        }
        for(let i: number = 0; e == null && i < SimulationFormRules.MACHINES_$LI$().length; i++) {{
            e = SimulationFormRules.decimalError("The multiplier of " + SimulationFormRules.MACHINES_$LI$()[i], multipliers[i], 0.5, 2.0);
        };}
        return e;
    }

    /**
     * T in minutes, or null while days, hours or minutes are not valid numbers.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @return {number}
     */
    public static totalMinutes(days: string, hours: string, minutes: string): number {
        const d: number = SimulationFormRules.parseInteger(days);
        const h: number = SimulationFormRules.parseInteger(hours);
        const m: number = SimulationFormRules.parseInteger(minutes);
        if (d == null || h == null || m == null){
            return null;
        }
        return /* intValue */(d|0) * 1440.0 + /* intValue */(h|0) * 60.0 + /* intValue */(m|0);
    }

    /**
     * Text for T, e.g. "150 minutes", or a dash.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @return {string}
     */
    public static durationText(days: string, hours: string, minutes: string): string {
        const t: number = SimulationFormRules.totalMinutes(days, hours, minutes);
        if (t == null){
            return "-";
        }
        return SimulationFormRules.wholeNumber(/* doubleValue */t) + " minutes";
    }

    /**
     * Text for the real duration T x 60 / s in seconds, e.g. "4500 seconds", or a dash.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @return {string}
     */
    public static realDurationText(days: string, hours: string, minutes: string, speed: string): string {
        const t: number = SimulationFormRules.totalMinutes(days, hours, minutes);
        const s: number = SimulationFormRules.parseInteger(speed);
        if (t == null || s == null || /* intValue */(s|0) < 1){
            return "-";
        }
        const seconds: number = /* doubleValue */t * 60.0 / /* intValue */(s|0);
        const tenths: number = Math.floor(seconds * 10.0 + 0.5);
        if (tenths % 10.0 === 0.0){
            return SimulationFormRules.wholeNumber(tenths / 10.0) + " seconds";
        }
        return SimulationFormRules.wholeNumber(Math.floor(tenths / 10.0)) + "." + SimulationFormRules.wholeNumber(tenths % 10.0) + " seconds";
    }

    /**
     * A non-negative whole number without exponent or decimals.
     * @param {number} value
     * @return {string}
     */
    static wholeNumber(value: number): string {
        return /* valueOf */String((n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(value + 0.5))).toString();
    }

    /**
     * A number with exactly one decimal, e.g. 5 -> "5.0".
     * @param {number} value
     * @return {string}
     */
    static oneDecimal(value: number): string {
        const tenths: number = Math.floor(value * 10.0 + 0.5);
        return SimulationFormRules.wholeNumber(Math.floor(tenths / 10.0)) + "." + SimulationFormRules.wholeNumber(tenths % 10.0);
    }
}
SimulationFormRules["__class"] = "gui.SimulationFormRules";



