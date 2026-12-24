/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The logic of the simulation parameter form: strict parsing of what the inputs deliver, the
 * range checks of SRS Table 3.2 with a message per field, and the display of the durations. Plain
 * Java that is transpiled for the browser: no streams, no String.format, no regular expressions
 * and no exceptions for parsing. Only Java code calls the static methods; the .gui files go
 * through instance helpers of the page and the form. The ranges mirror the backend; the backend
 * validates again and has the final word.
 * @class
 */
export class SimulationFormLogic {
    /**
     * The machines in process order (SRS Table 1.2).
     */
    public static MACHINES: string[]; public static MACHINES_$LI$(): string[] { if (SimulationFormLogic.MACHINES == null) { SimulationFormLogic.MACHINES = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return SimulationFormLogic.MACHINES; }

    public static DEFAULT_DAYS: string = "0";

    public static DEFAULT_HOURS: string = "2";

    public static DEFAULT_MINUTES: string = "30";

    public static DEFAULT_SPEED: string = "2";

    public static DEFAULT_INTERVAL: string = "1.0";

    public static DEFAULT_MULTIPLIER: string = "1.0";

    public static MAX_DAYS: number = 365;

    public static MAX_HOURS: number = 23;

    public static MAX_MINUTES: number = 59;

    public static MAX_TOTAL_MINUTES: number = 365 * 1440;

    public static MAX_SPEED: number = 500;

    static MAX_LENGTH: number = 15;

    constructor() {
    }

    /**
     * Whether the text is an optional minus, digits, and at most one dot with digits after it.
     * @param {string} text
     * @return {boolean}
     */
    public static isNumber(text: string): boolean {
        if (text == null){
            return false;
        }
        const value: string = text.trim();
        if (value.length === 0 || value.length > SimulationFormLogic.MAX_LENGTH){
            return false;
        }
        let digits: number = 0;
        let dots: number = 0;
        let digitsAfterDot: number = 0;
        for(let i: number = 0; i < value.length; i++) {{
            const c: string = value.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '-'.charCodeAt(0) && i === 0 && value.length > 1){
                continue;
            }
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '.'.charCodeAt(0)){
                dots++;
                if (dots > 1){
                    return false;
                }
                continue;
            }
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) >= '0'.charCodeAt(0) && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) <= '9'.charCodeAt(0)){
                digits++;
                if (dots === 1){
                    digitsAfterDot++;
                }
                continue;
            }
            return false;
        };}
        return digits > 0 && !(dots === 1 && digitsAfterDot === 0);
    }

    /**
     * Whether the text is a number without a fraction (digits after the dot all zero are fine).
     * @param {string} text
     * @return {boolean}
     */
    public static isWholeNumber(text: string): boolean {
        return SimulationFormLogic.isNumber(text) && SimulationFormLogic.fractionDigits(text) === 0;
    }

    /**
     * The number of significant fraction digits: trailing zeros after the dot are not counted.
     * @param {string} text
     * @return {number}
     * @private
     */
    /*private*/ static fractionDigits(text: string): number {
        const value: string = text.trim();
        const dot: number = value.indexOf('.');
        if (dot < 0){
            return 0;
        }
        let end: number = value.length;
        while((end > dot + 1 && (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(value.charAt(end - 1)) == '0'.charCodeAt(0))) {{
            end--;
        }};
        return end - dot - 1;
    }

    /**
     * The value of a text for which {@link #isNumber} is true; 0 for anything else.
     * @param {string} text
     * @return {number}
     */
    public static toNumber(text: string): number {
        if (!SimulationFormLogic.isNumber(text)){
            return 0.0;
        }
        const value: string = text.trim();
        const negative: boolean = (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(value.charAt(0)) == '-'.charCodeAt(0);
        const start: number = negative ? 1 : 0;
        let whole: number = 0.0;
        let fraction: number = 0.0;
        let scale: number = 1.0;
        let afterDot: boolean = false;
        for(let i: number = start; i < value.length; i++) {{
            const c: string = value.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) == '.'.charCodeAt(0)){
                afterDot = true;
            } else if (afterDot){
                scale = scale / 10.0;
                fraction = fraction + ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) - '0'.charCodeAt(0)) * scale;
            } else {
                whole = whole * 10.0 + ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(c) - '0'.charCodeAt(0));
            }
        };}
        const result: number = whole + fraction;
        return negative ? -result : result;
    }

    /**
     * The whole number a text stands for, or the fallback if it is not a whole number.
     * @param {string} text
     * @param {number} fallback
     * @return {number}
     */
    public static toInt(text: string, fallback: number): number {
        if (!SimulationFormLogic.isWholeNumber(text)){
            return fallback;
        }
        return (<number>Math.round(SimulationFormLogic.toNumber(text))|0);
    }

    /*private*/ static notANumber(label: string, wholeNumber: boolean): string {
        const text: string = label + " must be " + (wholeNumber ? "a whole number" : "a number");
        return text + " (use digits and a decimal point)";
    }

    /*private*/ static wholeNumberMessage(label: string, text: string, min: number, max: number): string {
        if (!SimulationFormLogic.isWholeNumber(text)){
            return SimulationFormLogic.notANumber(label, true) + " between " + min + " and " + max;
        }
        const value: number = SimulationFormLogic.toNumber(text);
        if (value < min || value > max){
            return label + " must be between " + min + " and " + max;
        }
        return null;
    }

    /*private*/ static stepMessage(label: string, text: string, min: number, max: number, range: string): string {
        if (!SimulationFormLogic.isNumber(text)){
            return SimulationFormLogic.notANumber(label, false) + " " + range;
        }
        const value: number = SimulationFormLogic.toNumber(text);
        if (SimulationFormLogic.fractionDigits(text) > 1){
            return label + " must have at most one decimal place, " + range;
        }
        if (value < min - 1.0E-9 || value > max + 1.0E-9){
            return label + " must be " + range;
        }
        return null;
    }

    public static daysMessage(text: string): string {
        return SimulationFormLogic.wholeNumberMessage("Days", text, 0, SimulationFormLogic.MAX_DAYS);
    }

    public static hoursMessage(text: string): string {
        return SimulationFormLogic.wholeNumberMessage("Hours", text, 0, SimulationFormLogic.MAX_HOURS);
    }

    public static minutesMessage(text: string): string {
        return SimulationFormLogic.wholeNumberMessage("Minutes", text, 0, SimulationFormLogic.MAX_MINUTES);
    }

    public static speedMessage(text: string): string {
        return SimulationFormLogic.wholeNumberMessage("Speed multiplier", text, 1, SimulationFormLogic.MAX_SPEED);
    }

    public static intervalMessage(text: string): string {
        return SimulationFormLogic.stepMessage("Package generation interval", text, 1.0, 5.0, "between 1.0 and 5.0 minutes in steps of 0.1");
    }

    public static multiplierMessage(machine: string, text: string): string {
        return SimulationFormLogic.stepMessage("Power multiplier of " + machine, text, 0.5, 2.0, "between 0.5 and 2.0 in steps of 0.1");
    }

    /**
     * The check of the total duration, if the three parts are valid on their own: T has to be at
     * least 1 minute and at most 365 days. Null while a part is invalid (its own message shows).
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @return {string}
     */
    public static durationMessage(days: string, hours: string, minutes: string): string {
        if (SimulationFormLogic.daysMessage(days) != null || SimulationFormLogic.hoursMessage(hours) != null || SimulationFormLogic.minutesMessage(minutes) != null){
            return null;
        }
        const total: number = SimulationFormLogic.totalMinutes(SimulationFormLogic.toInt(days, 0), SimulationFormLogic.toInt(hours, 0), SimulationFormLogic.toInt(minutes, 0));
        if (total < 1 || total > SimulationFormLogic.MAX_TOTAL_MINUTES){
            return "The simulated duration must be between 1 minute and 365 days";
        }
        return null;
    }

    /**
     * The first problem of the form in field order, or an empty text if every field is valid.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @param {string[]} multipliers
     * @return {string}
     */
    public static async firstProblem(days: string, hours: string, minutes: string, speed: string, interval: string, multipliers: Array<string>): Promise<string> {
        const messages: string[] = [SimulationFormLogic.daysMessage(days), SimulationFormLogic.hoursMessage(hours), SimulationFormLogic.minutesMessage(minutes), SimulationFormLogic.durationMessage(days, hours, minutes), SimulationFormLogic.speedMessage(speed), SimulationFormLogic.intervalMessage(interval)];
        for(let i: number = 0; i < messages.length; i++) {{
            if (messages[i] != null){
                return messages[i];
            }
        };}
        for(let i: number = 0; i < SimulationFormLogic.MACHINES_$LI$().length; i++) {{
            const text: string = multipliers != null && i < /* size */(<number>multipliers.length) ? /* get */multipliers[i] : null;
            const message: string = SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[i], text);
            if (message != null){
                return message;
            }
        };}
        return "";
    }

    /**
     * Whether all fields are valid, including the total duration.
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @param {string[]} multipliers
     * @return {boolean}
     */
    public static async isFormValid(days: string, hours: string, minutes: string, speed: string, interval: string, multipliers: Array<string>): Promise<boolean> {
        if (SimulationFormLogic.daysMessage(days) != null || SimulationFormLogic.hoursMessage(hours) != null || SimulationFormLogic.minutesMessage(minutes) != null || SimulationFormLogic.durationMessage(days, hours, minutes) != null || SimulationFormLogic.speedMessage(speed) != null || SimulationFormLogic.intervalMessage(interval) != null){
            return false;
        }
        if (multipliers == null || /* size */(<number>multipliers.length) !== SimulationFormLogic.MACHINES_$LI$().length){
            return false;
        }
        for(let i: number = 0; i < SimulationFormLogic.MACHINES_$LI$().length; i++) {{
            if (SimulationFormLogic.multiplierMessage(SimulationFormLogic.MACHINES_$LI$()[i], /* get */multipliers[i]) != null){
                return false;
            }
        };}
        return true;
    }

    /**
     * The line under the inputs: T and the real duration, or the reason why they cannot be shown
     * (the first invalid part, the total duration, or the speed).
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @return {string}
     */
    public static durationText(days: string, hours: string, minutes: string, speed: string): string {
        let problem: string = SimulationFormLogic.daysMessage(days);
        if (problem == null){
            problem = SimulationFormLogic.hoursMessage(hours);
        }
        if (problem == null){
            problem = SimulationFormLogic.minutesMessage(minutes);
        }
        if (problem == null){
            problem = SimulationFormLogic.durationMessage(days, hours, minutes);
        }
        if (problem == null){
            problem = SimulationFormLogic.speedMessage(speed);
        }
        if (problem != null){
            return "Durations not available: " + problem;
        }
        const total: number = SimulationFormLogic.totalMinutes(SimulationFormLogic.toInt(days, 0), SimulationFormLogic.toInt(hours, 0), SimulationFormLogic.toInt(minutes, 0));
        const real: number = SimulationFormLogic.realSeconds(total, SimulationFormLogic.toInt(speed, 1));
        return "Simulated duration T = " + SimulationFormLogic.formatMinutes(total) + ", real duration = " + SimulationFormLogic.formatSeconds(real);
    }

    /**
     * T = days × 1440 + hours × 60 + minutes.
     * @param {number} days
     * @param {number} hours
     * @param {number} minutes
     * @return {number}
     */
    public static totalMinutes(days: number, hours: number, minutes: number): number {
        return days * 1440 + hours * 60 + minutes;
    }

    /**
     * The real duration T × 60 ÷ s in whole seconds, rounded.
     * @param {number} totalMinutes
     * @param {number} speed
     * @return {number}
     */
    public static realSeconds(totalMinutes: number, speed: number): number {
        if (speed < 1){
            return 0;
        }
        return Math.round(totalMinutes * 60.0 / speed);
    }

    /**
     * For example {@code 150 min (2 h 30 min)}; a duration below an hour has no bracket.
     * @param {number} minutes
     * @return {string}
     */
    public static formatMinutes(minutes: number): string {
        if (minutes < 60){
            return minutes + " min";
        }
        return minutes + " min (" + SimulationFormLogic.parts(minutes * 60, false) + ")";
    }

    /**
     * For example {@code 4500 s (1 h 15 min 0 s)}; a duration below a minute has no bracket.
     * @param {number} seconds
     * @return {string}
     */
    public static formatSeconds(seconds: number): string {
        if (seconds < 60){
            return seconds + " s";
        }
        return seconds + " s (" + SimulationFormLogic.parts(seconds, true) + ")";
    }

    /**
     * Days, hours, minutes and seconds from the largest non-zero unit down.
     * @param {number} seconds
     * @param {boolean} withSeconds
     * @return {string}
     * @private
     */
    /*private*/ static parts(seconds: number, withSeconds: boolean): string {
        const days: number = (n => n<0?Math.ceil(n):Math.floor(n))(seconds / 86400);
        const hours: number = (n => n<0?Math.ceil(n):Math.floor(n))((seconds % 86400) / 3600);
        const minutes: number = (n => n<0?Math.ceil(n):Math.floor(n))((seconds % 3600) / 60);
        const secs: number = seconds % 60;
        let text: string = "";
        let started: boolean = false;
        if (days > 0){
            text = days + " d";
            started = true;
        }
        if (started || hours > 0){
            text = text + (started ? " " : "") + hours + " h";
            started = true;
        }
        if (started || minutes > 0 || !withSeconds){
            if (!withSeconds && started && minutes === 0){
                return text;
            }
            text = text + (started ? " " : "") + minutes + " min";
            started = true;
        }
        if (withSeconds){
            text = text + (started ? " " : "") + secs + " s";
        }
        return text;
    }
}
SimulationFormLogic["__class"] = "gui.SimulationFormLogic";



