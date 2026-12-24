/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * @param {number} windowStart the first minute of the peak window
 * @param {number} windowEnd the first minute after it; equal to the start for a window of the whole day
 * @param {number} length the length of the slots, 1 to 1440 minutes
 * @class
 */
export class SlotSuggestions {
    /**
     * The minutes between two candidate slots, and between two points of the profile.
     */
    public static SUGGESTION_STEP: number = 15;

    /**
     * How many percentage points the alternative slot may lie above the best one.
     */
    public static SUBOPTIMAL_DEPLETION_GAP: number = 10;

    static DAY: number = 1440;

    static FALLBACK_LENGTH: number = 60;

    /**
     * The length of a slot in minutes.
     */
    public length: number;

    /**
     * The start of the best slot.
     */
    public bestStart: number;

    /**
     * The depletion of the best slot in whole percent.
     */
    public bestPercent: number;

    /**
     * The start of the alternative slot, which can be the best one.
     */
    public alternativeStart: number;

    /**
     * The depletion of the alternative slot in whole percent.
     */
    public alternativePercent: number;

    public constructor(windowStart: number, windowEnd: number, length: number) {
        if (this.length === undefined) { this.length = 0; }
        if (this.bestStart === undefined) { this.bestStart = 0; }
        if (this.bestPercent === undefined) { this.bestPercent = 0; }
        if (this.alternativeStart === undefined) { this.alternativeStart = 0; }
        if (this.alternativePercent === undefined) { this.alternativePercent = 0; }
        this.length = length;
        const scale: number = SlotSuggestions.scale(windowStart, windowEnd);
        const sums: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(2 * SlotSuggestions.DAY + 1);
        sums[0] = 0;
        for(let i: number = 0; i < 2 * SlotSuggestions.DAY; i++) {{
            sums[i + 1] = sums[i] + SlotSuggestions.scaled(windowStart, windowEnd, i % SlotSuggestions.DAY);
        };}
        let least: number = -1;
        let leastDistance: number = 0;
        for(let start: number = 0; start < SlotSuggestions.DAY; start += SlotSuggestions.SUGGESTION_STEP) {{
            const sum: number = sums[start + length] - sums[start];
            const distance: number = this.distance(windowStart, windowEnd, start);
            if (least < 0 || sum < least || sum === least && distance < leastDistance){
                least = sum;
                leastDistance = distance;
                this.bestStart = start;
            }
        };}
        const limit: number = least + SlotSuggestions.SUBOPTIMAL_DEPLETION_GAP * scale * length;
        let closest: number = -1;
        for(let start: number = 0; start < SlotSuggestions.DAY; start += SlotSuggestions.SUGGESTION_STEP) {{
            const sum: number = sums[start + length] - sums[start];
            const distance: number = this.distance(windowStart, windowEnd, start);
            if (sum <= limit && (closest < 0 || distance < closest)){
                closest = distance;
                this.alternativeStart = start;
            }
        };}
        this.bestPercent = SlotSuggestions.roundedMean(sums[this.bestStart + length] - sums[this.bestStart], scale * length);
        this.alternativePercent = SlotSuggestions.roundedMean(sums[this.alternativeStart + length] - sums[this.alternativeStart], scale * length);
    }

    /**
     * The suggestions for the entries of the editor, or null while the peak window is not two times of day.
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {string} duration
     * @param {string} durationUnit
     * @return {SlotSuggestions}
     */
    public static async of(peakStart: string, peakEnd: string, duration: string, durationUnit: string): Promise<SlotSuggestions> {
        if (!SlotSuggestions.isWindow(peakStart, peakEnd)){
            return null;
        }
        return new SlotSuggestions(SlotSuggestions.minuteOfDay(peakStart), SlotSuggestions.minuteOfDay(peakEnd), await SlotSuggestions.slotLength(duration, durationUnit));
    }

    public static isWindow(peakStart: string, peakEnd: string): boolean {
        return SlotSuggestions.minuteOfDay(peakStart) >= 0 && SlotSuggestions.minuteOfDay(peakEnd) >= 0;
    }

    /**
     * The minute of the day in the entry of a time input, or -1 if it holds no time of day.
     * @param {string} entry
     * @return {number}
     */
    public static minuteOfDay(entry: string): number {
        const time: string = ScheduleInput.timeOf(entry);
        if (!ScheduleInput.isTime(time)){
            return -1;
        }
        return RunForm.intValue(time.substring(0, 2)) * 60 + RunForm.intValue(time.substring(3, 5));
    }

    /**
     * The length of the slots for the entered duration: at most a day, an hour if the duration is invalid.
     * @param {string} duration
     * @param {string} durationUnit
     * @return {number}
     */
    public static async slotLength(duration: string, durationUnit: string): Promise<number> {
        if (!ScheduleInput.isPositive(duration) || !/* contains */((await GemListUtil.toArraySync((await ScheduleInput.durationUnits()))).indexOf(<any>(durationUnit)) >= 0)){
            return SlotSuggestions.FALLBACK_LENGTH;
        }
        const value: number = RunForm.intValue(duration);
        if (ScheduleInput.HOURS === durationUnit){
            return value >= (SlotSuggestions.DAY / 60|0) ? SlotSuggestions.DAY : value * 60;
        }
        return value > SlotSuggestions.DAY ? SlotSuggestions.DAY : value;
    }

    /**
     * The throughput in percent at the start of a minute of the day.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @param {number} minute
     * @return {number}
     */
    public static throughput(windowStart: number, windowEnd: number, minute: number): number {
        return <number>SlotSuggestions.scaled(windowStart, windowEnd, minute) / SlotSuggestions.scale(windowStart, windowEnd);
    }

    /**
     * The times of the points of the daily profile.
     * @return {string[]}
     */
    public static async profileTimes(): Promise<Array<string>> {
        const times: Array<string> = <any>([]);
        for(let minute: number = 0; minute < SlotSuggestions.DAY; minute += SlotSuggestions.SUGGESTION_STEP) {{
            /* add */(times.push(SlotSuggestions.time(minute))>0);
        };}
        return times;
    }

    /**
     * The throughput at each point of the daily profile.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @return {number[]}
     */
    public static async profile(windowStart: number, windowEnd: number): Promise<Array<number>> {
        const values: Array<number> = <any>([]);
        for(let minute: number = 0; minute < SlotSuggestions.DAY; minute += SlotSuggestions.SUGGESTION_STEP) {{
            /* add */(values.push(SlotSuggestions.throughput(windowStart, windowEnd, minute))>0);
        };}
        return values;
    }

    /**
     * The peak window at each point of the daily profile: 100 inside, 0 outside.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @return {number[]}
     */
    public static async windowProfile(windowStart: number, windowEnd: number): Promise<Array<number>> {
        const values: Array<number> = <any>([]);
        for(let minute: number = 0; minute < SlotSuggestions.DAY; minute += SlotSuggestions.SUGGESTION_STEP) {{
            /* add */(values.push(SlotSuggestions.isInWindow(windowStart, windowEnd, minute) ? 100.0 : 0.0)>0);
        };}
        return values;
    }

    public hasAlternative(): boolean {
        return this.alternativeStart !== this.bestStart;
    }

    public bestTime(): string {
        return SlotSuggestions.time(this.bestStart);
    }

    public alternativeTime(): string {
        return SlotSuggestions.time(this.alternativeStart);
    }

    public bestText(): string {
        return "Best slot: " + this.range(this.bestStart) + ", " + this.bestPercent + " % depletion";
    }

    public alternativeText(): string {
        return "Alternative: " + this.range(this.alternativeStart) + ", " + this.alternativePercent + " % depletion";
    }

    /*private*/ range(start: number): string {
        return SlotSuggestions.time(start) + "\u2013" + SlotSuggestions.time((start + this.length) % SlotSuggestions.DAY);
    }

    /*private*/ static time(minute: number): string {
        return CalendarMath.formatTime(minute);
    }

    /**
     * The smaller of the way from the slot's end to the window and from the window's end to the slot.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @param {number} start
     * @return {number}
     * @private
     */
    /*private*/ distance(windowStart: number, windowEnd: number, start: number): number {
        const before: number = (windowStart - (start + this.length) % SlotSuggestions.DAY + SlotSuggestions.DAY) % SlotSuggestions.DAY;
        const after: number = (start - windowEnd + SlotSuggestions.DAY) % SlotSuggestions.DAY;
        return before < after ? before : after;
    }

    /*private*/ static windowLength(windowStart: number, windowEnd: number): number {
        const minutes: number = (windowEnd - windowStart + SlotSuggestions.DAY) % SlotSuggestions.DAY;
        return minutes === 0 ? SlotSuggestions.DAY : minutes;
    }

    /*private*/ static isInWindow(windowStart: number, windowEnd: number, minute: number): boolean {
        return (minute - windowStart + SlotSuggestions.DAY) % SlotSuggestions.DAY < SlotSuggestions.windowLength(windowStart, windowEnd);
    }

    /**
     * The time outside the window, 1 if there is none.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @return {number}
     * @private
     */
    /*private*/ static scale(windowStart: number, windowEnd: number): number {
        const outside: number = SlotSuggestions.DAY - SlotSuggestions.windowLength(windowStart, windowEnd);
        return outside === 0 ? 1 : outside;
    }

    /**
     * The throughput at a minute in percent, times {@link #scale}.
     * @param {number} windowStart
     * @param {number} windowEnd
     * @param {number} minute
     * @return {number}
     * @private
     */
    /*private*/ static scaled(windowStart: number, windowEnd: number, minute: number): number {
        if (SlotSuggestions.isInWindow(windowStart, windowEnd, minute)){
            return 100 * SlotSuggestions.scale(windowStart, windowEnd);
        }
        const since: number = (minute - windowEnd + SlotSuggestions.DAY) % SlotSuggestions.DAY;
        const fromMiddle: number = 2 * since - SlotSuggestions.scale(windowStart, windowEnd);
        return 100 * (fromMiddle < 0 ? -fromMiddle : fromMiddle);
    }

    /**
     * The quotient of two positive numbers, rounded half up.
     * @param {number} sum
     * @param {number} count
     * @return {number}
     * @private
     */
    /*private*/ static roundedMean(sum: number, count: number): number {
        return ((2 * sum + count) / (2 * count)|0);
    }
}
SlotSuggestions["__class"] = "gui.logic.SlotSuggestions";




import { CalendarMath } from './CalendarMath';


import { RunForm } from './RunForm';


import { ScheduleInput } from './ScheduleInput';

