/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The profile of a window (minutes of the day) and the suggestions for slots of a length in minutes.
 * @param {number} windowStart
 * @param {number} windowEnd
 * @param {number} slotLength
 * @class
 */
export class SlotSuggestions {
    public static MINUTES_PER_DAY: number = 1440;

    /**
     * The length of a slot when the duration is invalid.
     */
    public static DEFAULT_SLOT_MINUTES: number = 60;

    /**
     * The default peak window.
     */
    public static DEFAULT_WINDOW_START: string = "08:00";

    public static DEFAULT_WINDOW_END: string = "16:00";

    /*private*/ windowStart: number;

    /*private*/ windowEnd: number;

    /*private*/ slotLength: number;

    /**
     * v(m) for every minute m of the day.
     */
    /*private*/ values: number[];

    /**
     * The L of the formula: the divisor of v.
     */
    /*private*/ outside: number;

    public constructor(windowStart: number, windowEnd: number, slotLength: number) {
        if (this.windowStart === undefined) { this.windowStart = 0; }
        if (this.windowEnd === undefined) { this.windowEnd = 0; }
        if (this.slotLength === undefined) { this.slotLength = 0; }
        this.values = (s => { let a=[]; while(s-->0) a.push(0); return a; })(SlotSuggestions.MINUTES_PER_DAY);
        if (this.outside === undefined) { this.outside = 0; }
        this.windowStart = windowStart;
        this.windowEnd = windowEnd;
        this.slotLength = slotLength;
        const length: number = SlotSuggestions.mod(windowEnd - windowStart, SlotSuggestions.MINUTES_PER_DAY);
        const wholeDay: boolean = length === 0;
        this.outside = wholeDay ? 1 : SlotSuggestions.MINUTES_PER_DAY - length;
        for(let m: number = 0; m < SlotSuggestions.MINUTES_PER_DAY; m++) {{
            if (wholeDay){
                this.values[m] = 1;
            } else if (SlotSuggestions.mod(m - windowStart, SlotSuggestions.MINUTES_PER_DAY) < length){
                this.values[m] = this.outside;
            } else {
                const u: number = SlotSuggestions.mod(m - windowEnd, SlotSuggestions.MINUTES_PER_DAY);
                this.values[m] = Math.abs(2 * u - this.outside);
            }
        };}
    }

    /**
     * The remainder that is never negative (Math.floorMod is not in the browser's Java library).
     * @param {number} value
     * @param {number} divisor
     * @return {number}
     * @private
     */
    /*private*/ static mod(value: number, divisor: number): number {
        const rest: number = value % divisor;
        return rest < 0 ? rest + divisor : rest;
    }

    /**
     * The length of a slot from the form's duration text and unit: a positive whole number, times 60
     * for hours, at most 1,440; 60 for anything invalid.
     * @param {string} durationText
     * @param {string} durationUnit
     * @return {number}
     */
    public static slotMinutes(durationText: string, durationUnit: string): number {
        const number: number = SimulationForm.parseWhole(durationText);
        const hours: boolean = "hours" === durationUnit;
        if (number < 1 || (!hours && !("minutes" === durationUnit))){
            return SlotSuggestions.DEFAULT_SLOT_MINUTES;
        }
        const minutes: number = hours ? number * 60 : number;
        return (<number>Math.min(minutes, SlotSuggestions.MINUTES_PER_DAY)|0);
    }

    /**
     * The minute of the day of a time written HH:mm, or -1 if it is none.
     * @param {string} time
     * @return {number}
     */
    public static minuteOfDay(time: string): number {
        if (!ScheduleForm.isTimeOfDay(time)){
            return -1;
        }
        return (<number>(SimulationForm.parseWhole(time.substring(0, 2)) * 60 + SimulationForm.parseWhole(time.substring(3, 5)))|0);
    }

    /**
     * HH:mm of a minute of the day (the day wraps).
     * @param {number} minute
     * @return {string}
     */
    public static timeText(minute: number): string {
        const m: number = SlotSuggestions.mod(minute, SlotSuggestions.MINUTES_PER_DAY);
        const hours: number = (m / 60|0);
        const minutes: number = m % 60;
        return (hours < 10 ? "0" : "") + hours + ":" + (minutes < 10 ? "0" : "") + minutes;
    }

    /**
     * p, in percent, at the start of a minute of the day.
     * @param {number} minute
     * @return {number}
     */
    public profile(minute: number): number {
        return 100.0 * this.values[SlotSuggestions.mod(minute, SlotSuggestions.MINUTES_PER_DAY)] / this.outside;
    }

    /**
     * Whether a minute of the day is inside the peak window.
     * @param {number} minute
     * @return {boolean}
     */
    public insideWindow(minute: number): boolean {
        const length: number = SlotSuggestions.mod(this.windowEnd - this.windowStart, SlotSuggestions.MINUTES_PER_DAY);
        return length === 0 || SlotSuggestions.mod(minute - this.windowStart, SlotSuggestions.MINUTES_PER_DAY) < length;
    }

    /**
     * The profile for the chart: one value every SUGGESTION_STEP minutes of the day.
     * @return {number[]}
     */
    public async profilePoints(): Promise<Array<number>> {
        const points: Array<number> = <any>([]);
        for(let m: number = 0; m < SlotSuggestions.MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {{
            /* add */(points.push(this.profile(m))>0);
        };}
        return points;
    }

    /**
     * The window for the chart: 100 inside, 0 outside, at the same points.
     * @return {number[]}
     */
    public async windowPoints(): Promise<Array<number>> {
        const points: Array<number> = <any>([]);
        for(let m: number = 0; m < SlotSuggestions.MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {{
            /* add */(points.push(this.insideWindow(m) ? 100.0 : 0.0)>0);
        };}
        return points;
    }

    /**
     * The labels of the chart's points: HH:mm every SUGGESTION_STEP minutes.
     * @return {string[]}
     */
    public static async pointLabels(): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        for(let m: number = 0; m < SlotSuggestions.MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {{
            /* add */(labels.push(SlotSuggestions.timeText(m))>0);
        };}
        return labels;
    }

    /**
     * The sum of v over the minutes of the slot that starts at a minute of the day.
     * @param {number} start
     * @return {number}
     * @private
     */
    /*private*/ sum(start: number): number {
        let total: number = 0;
        for(let i: number = 0; i < this.slotLength; i++) {{
            total += this.values[(start + i) % SlotSuggestions.MINUTES_PER_DAY];
        };}
        return total;
    }

    /**
     * The distance of a slot to the window: the smaller of the forward minutes slot end to window start and window end to slot start.
     * @param {number} start
     * @return {number}
     */
    public distance(start: number): number {
        const end: number = (start + this.slotLength) % SlotSuggestions.MINUTES_PER_DAY;
        return Math.min(SlotSuggestions.mod(this.windowStart - end, SlotSuggestions.MINUTES_PER_DAY), SlotSuggestions.mod(start - this.windowEnd, SlotSuggestions.MINUTES_PER_DAY));
    }

    /**
     * The depletion of the slot that starts at a minute, in percent, unrounded.
     * @param {number} start
     * @return {number}
     */
    public depletion(start: number): number {
        return 100.0 * this.sum(start) / (<number>this.slotLength * this.outside);
    }

    /**
     * The depletion shown: whole percent, rounded half up.
     * @param {number} start
     * @return {number}
     */
    public shownDepletion(start: number): number {
        const denominator: number = 2 * this.slotLength * this.outside;
        return (<number>Math.floor(<number>(200 * this.sum(start) + (n => n<0?Math.ceil(n):Math.floor(n))(<number>this.slotLength) * this.outside) / <number>denominator)|0);
    }

    /**
     * The start of the best slot (least depletion, then closest to the window, then earlier start).
     * @return {number}
     */
    public bestStart(): number {
        let best: number = 0;
        let bestSum: number = this.sum(0);
        let bestDistance: number = this.distance(0);
        for(let start: number = UiConstants.SUGGESTION_STEP; start < SlotSuggestions.MINUTES_PER_DAY; start += UiConstants.SUGGESTION_STEP) {{
            const total: number = this.sum(start);
            const distance: number = this.distance(start);
            if (total < bestSum || (total === bestSum && distance < bestDistance)){
                best = start;
                bestSum = total;
                bestDistance = distance;
            }
        };}
        return best;
    }

    /**
     * The start of the alternative slot: among the slots at most SUBOPTIMAL_DEPLETION_GAP percentage
     * points above the best slot's depletion the one closest to the window, ties to the earlier start;
     * -1 if it is the best slot itself.
     * @return {number}
     */
    public alternativeStart(): number {
        const best: number = this.bestStart();
        const bestSum: number = this.sum(best);
        let found: number = -1;
        let foundDistance: number = 0;
        for(let start: number = 0; start < SlotSuggestions.MINUTES_PER_DAY; start += UiConstants.SUGGESTION_STEP) {{
            const near: boolean = 100 * (this.sum(start) - bestSum) <= (n => n<0?Math.ceil(n):Math.floor(n))(<number>UiConstants.SUBOPTIMAL_DEPLETION_GAP) * this.slotLength * this.outside;
            if (near && (found < 0 || this.distance(start) < foundDistance)){
                found = start;
                foundDistance = this.distance(start);
            }
        };}
        return found === best ? -1 : found;
    }

    /**
     * "23:30-00:30 (3 %)": the time range and the shown depletion of the slot that starts at a minute.
     * @param {number} start
     * @return {string}
     */
    public slotText(start: number): string {
        return SlotSuggestions.timeText(start) + "-" + SlotSuggestions.timeText(start + this.slotLength) + " (" + this.shownDepletion(start) + " %)";
    }

    /**
     * The suggestions as texts "startMinutes:label", the best slot first and the alternative if it
     * differs; a view iterates over texts, and the start lets a click find the time.
     * @return {string[]}
     */
    public async suggestionTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        const best: number = this.bestStart();
        /* add */(texts.push(best + ":" + this.slotText(best))>0);
        const alternative: number = this.alternativeStart();
        if (alternative >= 0){
            /* add */(texts.push(alternative + ":" + this.slotText(alternative))>0);
        }
        return texts;
    }

    /**
     * The suggestions for what the form holds: no suggestion for a window that is not two real times of day.
     * @param {string} windowStart
     * @param {string} windowEnd
     * @param {string} durationText
     * @param {string} durationUnit
     * @return {string[]}
     */
    public static async suggestionTexts(windowStart: string, windowEnd: string, durationText: string, durationUnit: string): Promise<Array<string>> {
        const start: number = SlotSuggestions.minuteOfDay(windowStart);
        const end: number = SlotSuggestions.minuteOfDay(windowEnd);
        if (start < 0 || end < 0){
            return <any>([]);
        }
        return (await GemListUtil.toArraySync(await new SlotSuggestions(start, end, SlotSuggestions.slotMinutes(durationText, durationUnit)).suggestionTexts()));
    }

    /**
     * The start minute of a suggestion text, -1 if it has none.
     * @param {string} suggestion
     * @return {number}
     */
    public static suggestionStart(suggestion: string): number {
        const colon: number = suggestion == null ? -1 : suggestion.indexOf(":");
        return colon < 0 ? -1 : (<number>SimulationForm.parseWhole(suggestion.substring(0, colon))|0);
    }

    /**
     * The label of a suggestion text.
     * @param {string} suggestion
     * @return {string}
     */
    public static suggestionLabel(suggestion: string): string {
        const colon: number = suggestion == null ? -1 : suggestion.indexOf(":");
        return colon < 0 ? "" : suggestion.substring(colon + 1);
    }
}
SlotSuggestions["__class"] = "gui.logic.SlotSuggestions";




import { UiConstants } from './UiConstants';


import { ScheduleForm } from './ScheduleForm';


import { SimulationForm } from './SimulationForm';

