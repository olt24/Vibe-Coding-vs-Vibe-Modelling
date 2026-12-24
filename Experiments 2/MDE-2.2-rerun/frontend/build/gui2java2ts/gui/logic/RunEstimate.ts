/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The estimated duration of a configured run (SIM-2, MOD-9). The inputs are the entries of the form.
 * Times are computed in {@code double}, so that no count overflows. JSweet-safe.
 * @class
 */
export class RunEstimate {
    /**
     * An estimated real time above this is flagged, ms.
     */
    public static LONG_RUN_MS: number = 600000;

    /**
     * The slot keys in line order, and for each the plant time and transitions of one cycle (Table 4.1).
     */
    public static SLOT_KEYS: string[]; public static SLOT_KEYS_$LI$(): string[] { if (RunEstimate.SLOT_KEYS == null) { RunEstimate.SLOT_KEYS = ["sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"]; }  return RunEstimate.SLOT_KEYS; }

    public static CYCLES_MS: number[]; public static CYCLES_MS_$LI$(): number[] { if (RunEstimate.CYCLES_MS == null) { RunEstimate.CYCLES_MS = [4000, 7000, 4000, 7000, 12000, 10000]; }  return RunEstimate.CYCLES_MS; }

    public static TRANSITIONS: number[]; public static TRANSITIONS_$LI$(): number[] { if (RunEstimate.TRANSITIONS == null) { RunEstimate.TRANSITIONS = [4, 6, 3, 6, 9, 8]; }  return RunEstimate.TRANSITIONS; }

    public static plantMs$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(partial: boolean, machineKeys: string, order: string, red: string, blue: string, errorChance: string, recoveryTime: string): number {
        const reds: number = RunForm.wholeNumber(red);
        const blues: number = RunForm.wholeNumber(blue);
        const chance: number = RunForm.wholeNumber(errorChance);
        const recovery: number = RunForm.wholeNumber(recoveryTime);
        if (reds < 0 || blues < 0 || reds === 0 && blues === 0 || chance < 0 || chance > 100 || recovery < 0){
            return -1;
        }
        let cycle: number = 0;
        let transitions: number = 0;
        let allCycles: number = 0;
        let allTransitions: number = 0;
        let sorting: boolean = !partial;
        const listed: string = "," + machineKeys + ",";
        for(let i: number = 0; i < RunEstimate.SLOT_KEYS_$LI$().length; i++) {{
            allCycles += RunEstimate.CYCLES_MS_$LI$()[i];
            allTransitions += RunEstimate.TRANSITIONS_$LI$()[i];
            if (partial && listed.indexOf("," + RunEstimate.SLOT_KEYS_$LI$()[i] + ",") >= 0){
                if (RunEstimate.CYCLES_MS_$LI$()[i] > cycle){
                    cycle = RunEstimate.CYCLES_MS_$LI$()[i];
                    transitions = RunEstimate.TRANSITIONS_$LI$()[i];
                }
                sorting = sorting || i === 0;
            }
        };}
        if (!partial){
            cycle = allCycles;
            transitions = allTransitions;
        }
        if (cycle === 0){
            return -1;
        }
        const workpieces: number = <number>reds + blues;
        let plant: number = workpieces * cycle;
        if (sorting){
            const swaps: number = "RANDOM" === order ? Math.floor(workpieces / 2) + 1 : reds > 0 && blues > 0 ? 2 : 1;
            plant += UiConstants.TOOL_SWAP_MS * swaps;
        }
        return plant + workpieces * transitions * chance * recovery * 10;
    }

    public static plantMs$java_lang_String$boolean$boolean$boolean$boolean$boolean$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode: string, sortingLine: boolean, vacuumGripper1: boolean, conveyorBelt: boolean, vacuumGripper2: boolean, multiProcessing: boolean, highBay: boolean, order: string, errorChance: string, recoveryTime: string, red: string, blue: string): number {
        return RunEstimate.plantMs$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(RunForm.PARTIAL === mode, RunForm.machineKeys(sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay), order, red, blue, errorChance, recoveryTime);
    }

    /**
     * The plant time of the form's entries in ms, or -1 if there is none.
     * @param {string} mode
     * @param {boolean} sortingLine
     * @param {boolean} vacuumGripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} vacuumGripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @param {string} order
     * @param {string} errorChance
     * @param {string} recoveryTime
     * @param {string} red
     * @param {string} blue
     * @return {number}
     */
    public static plantMs(mode?: any, sortingLine?: any, vacuumGripper1?: any, conveyorBelt?: any, vacuumGripper2?: any, multiProcessing?: any, highBay?: any, order?: any, errorChance?: any, recoveryTime?: any, red?: any, blue?: any): number {
        if (((typeof mode === 'string') || mode === null) && ((typeof sortingLine === 'boolean') || sortingLine === null) && ((typeof vacuumGripper1 === 'boolean') || vacuumGripper1 === null) && ((typeof conveyorBelt === 'boolean') || conveyorBelt === null) && ((typeof vacuumGripper2 === 'boolean') || vacuumGripper2 === null) && ((typeof multiProcessing === 'boolean') || multiProcessing === null) && ((typeof highBay === 'boolean') || highBay === null) && ((typeof order === 'string') || order === null) && ((typeof errorChance === 'string') || errorChance === null) && ((typeof recoveryTime === 'string') || recoveryTime === null) && ((typeof red === 'string') || red === null) && ((typeof blue === 'string') || blue === null)) {
            return <any>RunEstimate.plantMs$java_lang_String$boolean$boolean$boolean$boolean$boolean$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay, order, errorChance, recoveryTime, red, blue);
        } else if (((typeof mode === 'boolean') || mode === null) && ((typeof sortingLine === 'string') || sortingLine === null) && ((typeof vacuumGripper1 === 'string') || vacuumGripper1 === null) && ((typeof conveyorBelt === 'string') || conveyorBelt === null) && ((typeof vacuumGripper2 === 'string') || vacuumGripper2 === null) && ((typeof multiProcessing === 'string') || multiProcessing === null) && ((typeof highBay === 'string') || highBay === null) && order === undefined && errorChance === undefined && recoveryTime === undefined && red === undefined && blue === undefined) {
            return <any>RunEstimate.plantMs$boolean$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String$java_lang_String(mode, sortingLine, vacuumGripper1, conveyorBelt, vacuumGripper2, multiProcessing, highBay);
        } else throw new Error('invalid overload');
    }

    /**
     * Plant time and real time of an estimate, or the empty text if there is none.
     * @param {number} plantMs
     * @param {string} speed
     * @return {string}
     */
    public static text(plantMs: number, speed: string): string {
        const modifier: number = RunForm.wholeNumber(speed);
        if (plantMs < 0 || modifier < 1){
            return "";
        }
        return "Estimated plant time " + RunEstimate.seconds(plantMs) + ", real time " + RunEstimate.seconds(plantMs / modifier);
    }

    /**
     * Whether the estimated real time is to be flagged.
     * @param {number} plantMs
     * @param {string} speed
     * @return {boolean}
     */
    public static isLong(plantMs: number, speed: string): boolean {
        const modifier: number = RunForm.wholeNumber(speed);
        return plantMs >= 0 && modifier >= 1 && plantMs / modifier > RunEstimate.LONG_RUN_MS;
    }

    /**
     * A time in ms as seconds, rounded half up to one decimal, which is left out if it is 0.
     * @param {number} milliseconds
     * @return {string}
     */
    public static seconds(milliseconds: number): string {
        const tenths: number = Math.floor(milliseconds / 100 + 0.5);
        const whole: number = Math.floor(tenths / 10);
        const rest: number = (<number>(tenths - whole * 10)|0);
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>whole) + (rest === 0 ? "" : "." + rest) + " s";
    }
}
RunEstimate["__class"] = "gui.logic.RunEstimate";




import { UiConstants } from './UiConstants';


import { RunForm } from './RunForm';

