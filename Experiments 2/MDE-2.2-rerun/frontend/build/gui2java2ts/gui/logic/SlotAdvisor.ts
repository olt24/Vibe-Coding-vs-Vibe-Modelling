/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Suggests maintenance slots from a peak window (SCH-6, steps 1 to 4, I-26). Times are minutes of
 * the day. With L minutes outside the window, L &times; p is a whole number at every minute, so
 * slots are rated by whole sums and ties are exact. JSweet-safe.
 * @class
 */
export class SlotAdvisor {
    static DAY: number = 1440;

    static DEFAULT_LENGTH: number = 60;

    /**
     * The minute of the day of what a time input hands over, or -1 if it is no time.
     * @param {string} entry
     * @return {number}
     */
    public static minute(entry: string): number {
        const time: string = ScheduleForm.timeOfEntry(entry);
        if (!ScheduleForm.isTime(time)){
            return -1;
        }
        return RunForm.wholeNumber(time.substring(0, 2)) * 60 + RunForm.wholeNumber(time.substring(3, 5));
    }

    /**
     * The length of the slots for the duration as entered.
     * @param {string} duration
     * @param {string} unit
     * @return {number}
     */
    public static slotLength(duration: string, unit: string): number {
        const number: number = RunForm.wholeNumber(duration);
        if (number < 1 || !("MINUTES" === unit) && !("HOURS" === unit)){
            return SlotAdvisor.DEFAULT_LENGTH;
        }
        const minutes: number = "HOURS" === unit ? number * 60.0 : number;
        return minutes > SlotAdvisor.DAY ? SlotAdvisor.DAY : (<number>minutes|0);
    }

    /*private*/ static around(minutes: number): number {
        return (minutes % SlotAdvisor.DAY + SlotAdvisor.DAY) % SlotAdvisor.DAY;
    }

    /**
     * The minutes outside the window [start, end); none if start equals end.
     * @param {number} start
     * @param {number} end
     * @return {number}
     * @private
     */
    /*private*/ static outside(start: number, end: number): number {
        return SlotAdvisor.around(start - end);
    }

    /**
     * What p of a minute is a fraction of.
     * @param {number} start
     * @param {number} end
     * @return {number}
     * @private
     */
    /*private*/ static scale(start: number, end: number): number {
        return Math.max(SlotAdvisor.outside(start, end), 1);
    }

    /**
     * p of a minute as a whole number of {@link #scale} parts.
     * @param {number} minute
     * @param {number} start
     * @param {number} end
     * @return {number}
     * @private
     */
    /*private*/ static parts(minute: number, start: number, end: number): number {
        const length: number = SlotAdvisor.outside(start, end);
        const sinceEnd: number = SlotAdvisor.around(minute - end);
        if (sinceEnd >= length){
            return SlotAdvisor.scale(start, end);
        }
        return Math.abs(2 * sinceEnd - length);
    }

    /**
     * p of a minute in %.
     * @param {number} minute
     * @param {number} start
     * @param {number} end
     * @return {number}
     */
    public static profile(minute: number, start: number, end: number): number {
        return 100.0 * SlotAdvisor.parts(minute, start, end) / SlotAdvisor.scale(start, end);
    }

    public static isPeak(minute: number, start: number, end: number): boolean {
        return SlotAdvisor.around(minute - end) >= SlotAdvisor.outside(start, end);
    }

    /*private*/ static sum(slot: number, length: number, start: number, end: number): number {
        let sum: number = 0;
        for(let i: number = 0; i < length; i++) {{
            sum += SlotAdvisor.parts(SlotAdvisor.around(slot + i), start, end);
        };}
        return sum;
    }

    /*private*/ static sums(length: number, start: number, end: number): number[] {
        const sums: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })((SlotAdvisor.DAY / UiConstants.SUGGESTION_STEP|0));
        for(let i: number = 0; i < sums.length; i++) {{
            sums[i] = SlotAdvisor.sum(i * UiConstants.SUGGESTION_STEP, length, start, end);
        };}
        return sums;
    }

    public static distance(slot: number, length: number, start: number, end: number): number {
        return Math.min(SlotAdvisor.around(start - SlotAdvisor.around(slot + length)), SlotAdvisor.around(slot - end));
    }

    /**
     * The start of the best slot and of the alternative; the second is -1 if the alternative is the
     * best slot.
     * @param {number} length
     * @param {number} start
     * @param {number} end
     * @return {int[]}
     */
    public static suggest(length: number, start: number, end: number): number[] {
        const sums: number[] = SlotAdvisor.sums(length, start, end);
        let best: number = 0;
        let bestSum: number = sums[0];
        let bestDistance: number = SlotAdvisor.distance(0, length, start, end);
        for(let i: number = 1; i < sums.length; i++) {{
            const slot: number = i * UiConstants.SUGGESTION_STEP;
            const away: number = SlotAdvisor.distance(slot, length, start, end);
            if (sums[i] < bestSum || sums[i] === bestSum && away < bestDistance){
                best = slot;
                bestSum = sums[i];
                bestDistance = away;
            }
        };}
        const limit: number = 100 * bestSum + UiConstants.SUBOPTIMAL_DEPLETION_GAP * SlotAdvisor.scale(start, end) * length;
        let alternative: number = -1;
        let alternativeDistance: number = SlotAdvisor.DAY;
        for(let i: number = 0; i < sums.length; i++) {{
            const slot: number = i * UiConstants.SUGGESTION_STEP;
            const away: number = SlotAdvisor.distance(slot, length, start, end);
            if (100 * sums[i] <= limit && away < alternativeDistance){
                alternative = slot;
                alternativeDistance = away;
            }
        };}
        return [best, alternative === best ? -1 : alternative];
    }

    /**
     * The depletion of a slot in whole %, rounded half up.
     * @param {number} slot
     * @param {number} length
     * @param {number} start
     * @param {number} end
     * @return {number}
     */
    public static depletion(slot: number, length: number, start: number, end: number): number {
        const whole: number = SlotAdvisor.scale(start, end) * length;
        return (<number>Math.floor((200.0 * SlotAdvisor.sum(slot, length, start, end) + whole) / (2.0 * whole))|0);
    }

    /**
     * A minute of the day as {@code HH:mm}.
     * @param {number} minute
     * @return {string}
     */
    public static time(minute: number): string {
        const hour: number = (<number>Math.floor(minute / 60.0)|0);
        const rest: number = minute - hour * 60;
        return (hour < 10 ? "0" + hour : "" + hour) + ":" + (rest < 10 ? "0" + rest : "" + rest);
    }

    /**
     * Time range and depletion of a slot.
     * @param {number} slot
     * @param {number} length
     * @param {number} start
     * @param {number} end
     * @return {string}
     */
    public static text(slot: number, length: number, start: number, end: number): string {
        return SlotAdvisor.time(slot) + "\u2013" + SlotAdvisor.time(SlotAdvisor.around(slot + length)) + ", depletion " + SlotAdvisor.depletion(slot, length, start, end) + " %";
    }

    /**
     * The suggestions for what the editor holds: the starts of the best slot and of the alternative,
     * -1 where there is none.
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @return {int[]}
     */
    public static suggested(duration: string, unit: string, from: string, to: string): number[] {
        const start: number = SlotAdvisor.minute(from);
        const end: number = SlotAdvisor.minute(to);
        if (start < 0 || end < 0){
            return [-1, -1];
        }
        return SlotAdvisor.suggest(SlotAdvisor.slotLength(duration, unit), start, end);
    }

    /**
     * The line of the best slot (choice 0) or the alternative (choice 1), empty if there is none.
     * @param {string} name
     * @param {number} choice
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @return {string}
     */
    public static label(name: string, choice: number, duration: string, unit: string, from: string, to: string): string {
        const slot: number = SlotAdvisor.suggested(duration, unit, from, to)[choice];
        if (slot < 0){
            return "";
        }
        return name + ": " + SlotAdvisor.text(slot, SlotAdvisor.slotLength(duration, unit), SlotAdvisor.minute(from), SlotAdvisor.minute(to));
    }

    /**
     * The minutes at which the chart shows the profile.
     * @return {number[]}
     */
    public static async samples(): Promise<Array<number>> {
        const samples: Array<number> = <any>([]);
        for(let minute: number = 0; minute < SlotAdvisor.DAY; minute += UiConstants.SUGGESTION_STEP) {{
            /* add */(samples.push(minute)>0);
        };}
        return samples;
    }
}
SlotAdvisor["__class"] = "gui.logic.SlotAdvisor";




import { UiConstants } from './UiConstants';


import { RunForm } from './RunForm';


import { ScheduleForm } from './ScheduleForm';

