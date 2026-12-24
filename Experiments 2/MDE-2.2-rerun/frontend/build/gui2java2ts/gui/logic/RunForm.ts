/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The rules of the form for a new run (Table 3.3, SIM-1). JSweet-safe.
 * @class
 */
export class RunForm {
    public static PARTIAL: string = "partial";

    public static FULL: string = "full";

    static DIGITS: string = "0123456789";

    static MAX_DIGITS: number = 10;

    static MAX_WHOLE: number = 2.147483647E9;

    /**
     * The proposed name of the next run.
     * @param {number} numberOfRuns
     * @return {string}
     */
    public static defaultName(numberOfRuns: number): string {
        return "Simulation " + (numberOfRuns + 1);
    }

    /**
     * The value of a whole number from 0 to 2^31 - 1, or -1 if the text is none.
     * @param {string} text
     * @return {number}
     */
    public static wholeNumber(text: string): number {
        if (text == null){
            return -1;
        }
        const trimmed: string = text.trim();
        if (trimmed.length === 0 || trimmed.length > RunForm.MAX_DIGITS){
            return -1;
        }
        let value: number = 0;
        for(let i: number = 0; i < trimmed.length; i++) {{
            const digit: number = RunForm.DIGITS.indexOf(trimmed.substring(i, i + 1));
            if (digit < 0){
                return -1;
            }
            value = value * 10 + digit;
        };}
        return value > RunForm.MAX_WHOLE ? -1 : (<number>value|0);
    }

    public static isSpeedPreset(speed: number): boolean {
        for(let i: number = 0; i < UiConstants.SPEED_PRESETS_$LI$().length; i++) {{
            if (UiConstants.SPEED_PRESETS_$LI$()[i] === speed){
                return true;
            }
        };}
        return false;
    }

    /**
     * The chosen slot keys in line order, comma-separated.
     * @param {boolean} sortingLine
     * @param {boolean} vacuumGripper1
     * @param {boolean} conveyorBelt
     * @param {boolean} vacuumGripper2
     * @param {boolean} multiProcessing
     * @param {boolean} highBay
     * @return {string}
     */
    public static machineKeys(sortingLine: boolean, vacuumGripper1: boolean, conveyorBelt: boolean, vacuumGripper2: boolean, multiProcessing: boolean, highBay: boolean): string {
        let keys: string = "";
        keys = RunForm.add(keys, sortingLine, "sortingLine");
        keys = RunForm.add(keys, vacuumGripper1, "vacuumGripper-1");
        keys = RunForm.add(keys, conveyorBelt, "conveyorBelt");
        keys = RunForm.add(keys, vacuumGripper2, "vacuumGripper-2");
        keys = RunForm.add(keys, multiProcessing, "multiProcessing");
        return RunForm.add(keys, highBay, "highBay");
    }

    /**
     * What keeps the configuration from starting a run, as a message for the user, or the empty text
     * if nothing does.
     * @param {string} name
     * @param {string} speed
     * @param {boolean} partial
     * @param {string} machineKeys
     * @param {string} errorChance
     * @param {string} nonRecoverableShare
     * @param {string} retries
     * @param {string} recoveryTime
     * @param {string} red
     * @param {string} blue
     * @param {string} seed
     * @return {string}
     */
    public static problem(name: string, speed: string, partial: boolean, machineKeys: string, errorChance: string, nonRecoverableShare: string, retries: string, recoveryTime: string, red: string, blue: string, seed: string): string {
        if (name == null || name.trim().length === 0){
            return "Enter a name for the run.";
        }
        if (!RunForm.isSpeedPreset(RunForm.wholeNumber(speed))){
            return "Speed modifier: choose a value from the list.";
        }
        if (partial && machineKeys.length === 0){
            return "Select at least one machine for a partial run.";
        }
        if (RunForm.wholeNumber(red) < 0){
            return "Red workpieces must be a whole number of 0 or more.";
        }
        if (RunForm.wholeNumber(blue) < 0){
            return "Blue workpieces must be a whole number of 0 or more.";
        }
        if (RunForm.wholeNumber(red) === 0 && RunForm.wholeNumber(blue) === 0){
            return "There is no workpiece: add at least one red or blue one.";
        }
        if (<number>RunForm.wholeNumber(red) + RunForm.wholeNumber(blue) > RunForm.MAX_WHOLE){
            return "There are too many workpieces.";
        }
        const chance: number = RunForm.wholeNumber(errorChance);
        if (chance < 0){
            return "Error chance must be a whole number from 0 to 100 %.";
        }
        if (chance > 100){
            return "The error chance must not be above 100 %.";
        }
        const share: number = RunForm.wholeNumber(nonRecoverableShare);
        if (share < 0 || share > 100){
            return "Non-recoverable share must be a whole number from 0 to 100 %.";
        }
        if (RunForm.wholeNumber(retries) < 0){
            return "Retries per workpiece must be a whole number of 0 or more.";
        }
        if (RunForm.wholeNumber(recoveryTime) < 0){
            return "Recovery time must be a whole number of seconds, 0 or more.";
        }
        if (RunForm.wholeNumber(seed) < 0){
            return "Seed must be a whole number from 0 to 2147483647.";
        }
        return "";
    }

    /*private*/ static add(keys: string, chosen: boolean, key: string): string {
        if (!chosen){
            return keys;
        }
        return keys.length === 0 ? key : keys + "," + key;
    }
}
RunForm["__class"] = "gui.logic.RunForm";




import { UiConstants } from './UiConstants';

