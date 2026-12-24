/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The estimated plant time and real time of a run configuration (SRS SIM-2, MOD-9, Table 4.1).
 * Plant time = workpieces N × cycle + 500 ms × swaps (if the sorting line takes part) + N ×
 * transitions × error chance × recovery time. Plain Java that also runs in the browser. The sums are
 * in {@code double}: exact for every realistic value (below 2^53 ms), without overflow for the
 * extreme ones the form still allows.
 * @class
 */
export class RunEstimate {
    /**
     * The cycle of each slot in plant ms, in the line order of {@link SimulationForm#SLOT_KEYS} (Table 4.1); a test compares it with the backend's.
     */
    public static CYCLE_MS: number[]; public static CYCLE_MS_$LI$(): number[] { if (RunEstimate.CYCLE_MS == null) { RunEstimate.CYCLE_MS = [4000, 7000, 4000, 7000, 12000, 10000]; }  return RunEstimate.CYCLE_MS; }

    /**
     * The transitions of each slot's process in the same order.
     */
    public static TRANSITIONS: number[]; public static TRANSITIONS_$LI$(): number[] { if (RunEstimate.TRANSITIONS == null) { RunEstimate.TRANSITIONS = [4, 6, 3, 6, 9, 8]; }  return RunEstimate.TRANSITIONS; }

    /**
     * The cycle of a full run: the six cycles together.
     */
    public static FULL_CYCLE_MS: number = 44000;

    /**
     * The transitions of a full run.
     */
    public static FULL_TRANSITIONS: number = 36;

    /**
     * The sorting line's delay for a colour change (SRS TOOL_SWAP_MS).
     */
    public static TOOL_SWAP_MS: number = 500;

    /**
     * Where a view that has no estimate finds it.
     */
    public static PLANT: number = 0;

    public static REAL: number = 1;

    public static LONG_FLAG: number = 2;

    /**
     * The estimate as {plant ms, real ms, 1 if the real time is above 10 min else 0}, or an empty array
     * if there is none: no workpiece, a partial run without a machine, or an entry the estimate needs
     * that is not valid (the error chance a whole percent from 0 to 100, the recovery time whole
     * seconds, the speed a preset, the order one of the two).
     * @param {boolean} fullRun
     * @param {boolean[]} chosen
     * @param {string} speed
     * @param {string} errorChance
     * @param {string} recoverySec
     * @param {string} red
     * @param {string} blue
     * @param {string} order
     * @return {double[]}
     */
    public static estimate(fullRun: boolean, chosen: boolean[], speed: string, errorChance: string, recoverySec: string, red: string, blue: string, order: string): number[] {
        const redCount: number = SimulationForm.parseWhole(red);
        const blueCount: number = SimulationForm.parseWhole(blue);
        const percent: number = SimulationForm.parseWhole(errorChance);
        const recovery: number = SimulationForm.parseWhole(recoverySec);
        if (redCount < 0 || blueCount < 0 || redCount > SimulationForm.MAX_VALUE || blueCount > SimulationForm.MAX_VALUE || redCount + blueCount < 1 || percent < 0 || percent > 100 || recovery < 0 || recovery > SimulationForm.MAX_VALUE || !SimulationForm.isSpeedPreset(speed) || (!(SimulationForm.COLOR_SORTED === order) && !(SimulationForm.RANDOM === order))){
            return [];
        }
        let slot: number = -1;
        if (!fullRun){
            for(let i: number = 0; i < RunEstimate.CYCLE_MS_$LI$().length; i++) {{
                if (chosen != null && i < chosen.length && chosen[i] && (slot < 0 || RunEstimate.CYCLE_MS_$LI$()[i] > RunEstimate.CYCLE_MS_$LI$()[slot])){
                    slot = i;
                }
            };}
            if (slot < 0){
                return [];
            }
        }
        const workpieces: number = <number>(redCount + blueCount);
        const cycle: number = fullRun ? RunEstimate.FULL_CYCLE_MS : RunEstimate.CYCLE_MS_$LI$()[slot];
        const transitions: number = fullRun ? RunEstimate.FULL_TRANSITIONS : RunEstimate.TRANSITIONS_$LI$()[slot];
        const sortingLine: boolean = fullRun || (chosen != null && chosen.length > 0 && chosen[0]);
        let swaps: number = 0;
        if (sortingLine){
            if (SimulationForm.RANDOM === order){
                swaps = Math.floor(workpieces / 2) + 1;
            } else {
                swaps = redCount > 0 && blueCount > 0 ? 2 : 1;
            }
        }
        const plant: number = workpieces * cycle + RunEstimate.TOOL_SWAP_MS * swaps + workpieces * transitions * percent * recovery * 10;
        const speedValue: number = <number>SimulationForm.parseWhole(speed);
        const real: number = plant / speedValue;
        const longRun: boolean = plant > UiConstants.LONG_RUN_SECONDS * 1000.0 * speedValue;
        return [plant, real, longRun ? 1 : 0];
    }

    /**
     * Seconds from milliseconds: rounded half up to two decimals, written without trailing zeros and
     * without an exponent ("89 s", "4.2 s", "0.01 s"). From 10^12 s on only "more than 1000000000000 s".
     * @param {number} milliseconds
     * @return {string}
     */
    public static secondsText(milliseconds: number): string {
        if (milliseconds >= 1.0E15){
            return "more than 1000000000000 s";
        }
        const hundredths: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(milliseconds / 10 + 0.5));
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(hundredths / 100.0));
        const fraction: number = hundredths - whole * 100;
        let text: string = "" + whole;
        if (fraction > 0){
            let digits: string = (fraction < 10 ? "0" : "") + fraction;
            if (/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(digits, "0")){
                digits = digits.substring(0, 1);
            }
            text = text + "." + digits;
        }
        return text + " s";
    }

    /**
     * "89 s", or empty if there is no estimate.
     * @param {double[]} estimate
     * @return {string}
     */
    public static plantText(estimate: number[]): string {
        return estimate == null || estimate.length === 0 ? "" : RunEstimate.secondsText(estimate[RunEstimate.PLANT]);
    }

    public static realText(estimate: number[]): string {
        return estimate == null || estimate.length === 0 ? "" : RunEstimate.secondsText(estimate[RunEstimate.REAL]);
    }

    /**
     * Whether the real time is above 10 minutes.
     * @param {double[]} estimate
     * @return {boolean}
     */
    public static isLong(estimate: number[]): boolean {
        return estimate != null && estimate.length > 0 && estimate[RunEstimate.LONG_FLAG] === 1;
    }
}
RunEstimate["__class"] = "gui.logic.RunEstimate";




import { UiConstants } from './UiConstants';


import { SimulationForm } from './SimulationForm';

