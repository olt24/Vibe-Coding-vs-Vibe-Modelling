/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The new-run form (SRS Table 3.3, SIM-1, SIM-3; Interpretations I-21 and I-24): its choices,
 * defaults and the check before a run is created. Plain Java that also runs in the browser;
 * the fields are handled as the texts the user entered.
 * @class
 */
export class SimulationForm {
    /**
     * The speeds a run may have (SRS SPEED_PRESETS), ascending.
     */
    public static SPEED_PRESETS: number[]; public static SPEED_PRESETS_$LI$(): number[] { if (SimulationForm.SPEED_PRESETS == null) { SimulationForm.SPEED_PRESETS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]; }  return SimulationForm.SPEED_PRESETS; }

    /**
     * The slot keys of SRS Table 1.2 in line order; a test compares them with the backend's.
     */
    public static SLOT_KEYS: string[]; public static SLOT_KEYS_$LI$(): string[] { if (SimulationForm.SLOT_KEYS == null) { SimulationForm.SLOT_KEYS = ["sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"]; }  return SimulationForm.SLOT_KEYS; }

    public static COLOR_SORTED: string = "COLOR_SORTED";

    public static RANDOM: string = "RANDOM";

    /**
     * The highest value of an int field and of the seed (I-21).
     */
    public static MAX_VALUE: number = 2147483647;

    public static DEFAULT_SPEED: string = "1";

    public static DEFAULT_ERROR_CHANCE: string = "0";

    public static DEFAULT_NON_RECOVERABLE: string = "0";

    public static DEFAULT_RETRIES: string = "2";

    public static DEFAULT_RECOVERY_SEC: string = "10";

    public static DEFAULT_RED: string = "1";

    public static DEFAULT_BLUE: string = "1";

    public static DEFAULT_ORDER: string; public static DEFAULT_ORDER_$LI$(): string { if (SimulationForm.DEFAULT_ORDER == null) { SimulationForm.DEFAULT_ORDER = SimulationForm.COLOR_SORTED; }  return SimulationForm.DEFAULT_ORDER; }

    public static DEFAULT_SEED: string = "0";

    /**
     * The default name: "Simulation n", n the number of runs plus 1.
     * @param {number} runCount
     * @return {string}
     */
    public static defaultName(runCount: number): string {
        return "Simulation " + (runCount + 1);
    }

    /**
     * The speed presets as the texts of a choice.
     * @return {string[]}
     */
    public static async speedTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        for(let index = 0; index < SimulationForm.SPEED_PRESETS_$LI$().length; index++) {
            let speed = SimulationForm.SPEED_PRESETS_$LI$()[index];
            {
                /* add */(texts.push("" + speed)>0);
            }
        }
        return texts;
    }

    /**
     * The keys of the chosen slots in line order, separated by commas; "" if none.
     * @param {boolean[]} chosen
     * @return {string}
     */
    public static machineKeys(chosen: boolean[]): string {
        let keys: string = "";
        for(let i: number = 0; i < SimulationForm.SLOT_KEYS_$LI$().length; i++) {{
            if (chosen != null && i < chosen.length && chosen[i]){
                keys = keys + (keys.length === 0 ? "" : ",") + SimulationForm.SLOT_KEYS_$LI$()[i];
            }
        };}
        return keys;
    }

    /**
     * A whole number from the text of a field, or -1 if the text is not one: empty, with a sign,
     * a letter or a space inside, or more than ten digits. Surrounding spaces are ignored.
     * @param {string} text
     * @return {number}
     */
    public static parseWhole(text: string): number {
        const digits: string = text == null ? "" : text.trim();
        if (digits.length === 0 || digits.length > 10){
            return -1;
        }
        let value: number = 0;
        for(let i: number = 0; i < digits.length; i++) {{
            const digit: number = "0123456789".indexOf(digits.substring(i, i + 1));
            if (digit < 0){
                return -1;
            }
            value = value * 10 + digit;
        };}
        return value;
    }

    /**
     * The problems of a configuration, each as a message that names it; empty if a run may be
     * created. {@code chosen} holds one choice for each of {@link #SLOT_KEYS}.
     * @param {string} name
     * @param {boolean} fullRun
     * @param {boolean[]} chosen
     * @param {string} speed
     * @param {string} errorChance
     * @param {string} nonRecoverable
     * @param {string} retries
     * @param {string} recoverySec
     * @param {string} red
     * @param {string} blue
     * @param {string} order
     * @param {string} seed
     * @return {string[]}
     */
    public static async problems(name: string, fullRun: boolean, chosen: boolean[], speed: string, errorChance: string, nonRecoverable: string, retries: string, recoverySec: string, red: string, blue: string, order: string, seed: string): Promise<Array<string>> {
        const messages: Array<string> = <any>([]);
        if (name == null || name.trim().length === 0){
            /* add */(messages.push("The name is blank.")>0);
        }
        await SimulationForm.percentProblem(messages, "error chance", errorChance);
        await SimulationForm.percentProblem(messages, "non-recoverable share", nonRecoverable);
        await SimulationForm.countProblem(messages, "retries per workpiece", retries, SimulationForm.MAX_VALUE);
        await SimulationForm.countProblem(messages, "recovery time in s", recoverySec, SimulationForm.MAX_VALUE);
        const redCount: number = await SimulationForm.countProblem(messages, "red workpieces", red, SimulationForm.MAX_VALUE);
        const blueCount: number = await SimulationForm.countProblem(messages, "blue workpieces", blue, SimulationForm.MAX_VALUE);
        if (redCount === 0 && blueCount === 0){
            /* add */(messages.push("No workpiece: the red and blue workpieces are both 0.")>0);
        }
        if (!fullRun && SimulationForm.machineKeys(chosen).length === 0){
            /* add */(messages.push("A partial run needs at least one machine.")>0);
        }
        await SimulationForm.countProblem(messages, "seed", seed, SimulationForm.MAX_VALUE);
        if (!SimulationForm.isSpeedPreset(speed)){
            /* add */(messages.push("The speed must be one of " + SimulationForm.presetsText() + ".")>0);
        }
        if (!(SimulationForm.COLOR_SORTED === order) && !(SimulationForm.RANDOM === order)){
            /* add */(messages.push("The order must be " + SimulationForm.COLOR_SORTED + " or " + SimulationForm.RANDOM + ".")>0);
        }
        return messages;
    }

    /*private*/ static presetsText(): string {
        let text: string = "";
        for(let index = 0; index < SimulationForm.SPEED_PRESETS_$LI$().length; index++) {
            let preset = SimulationForm.SPEED_PRESETS_$LI$()[index];
            {
                text = text + (text.length === 0 ? "" : ", ") + preset;
            }
        }
        return text;
    }

    /**
     * Whether a text is one of the speed presets.
     * @param {string} speed
     * @return {boolean}
     */
    public static isSpeedPreset(speed: string): boolean {
        const value: number = SimulationForm.parseWhole(speed);
        for(let index = 0; index < SimulationForm.SPEED_PRESETS_$LI$().length; index++) {
            let preset = SimulationForm.SPEED_PRESETS_$LI$()[index];
            {
                if (preset === value){
                    return true;
                }
            }
        }
        return false;
    }

    /**
     * A percentage: a whole number from 0 to 100; above 100 is its own message.
     * @param {string[]} messages
     * @param {string} field
     * @param {string} text
     * @private
     */
    /*private*/ static async percentProblem(messages: Array<string>, field: string, text: string) {
        const value: number = SimulationForm.parseWhole(text);
        if (value < 0){
            /* add */(messages.push("The " + field + " must be a whole number from 0 to 100 %.")>0);
        } else if (value > 100){
            /* add */(messages.push("The " + field + " is above 100 %.")>0);
        }
    }

    /**
     * A count: a whole number from 0 to the limit. Returns it, or -1 after a message.
     * @param {string[]} messages
     * @param {string} field
     * @param {string} text
     * @param {number} limit
     * @return {number}
     * @private
     */
    /*private*/ static async countProblem(messages: Array<string>, field: string, text: string, limit: number): Promise<number> {
        const value: number = SimulationForm.parseWhole(text);
        if (value < 0 || value > limit){
            /* add */(messages.push("The " + field + " must be a whole number from 0 to " + limit + ".")>0);
            return -1;
        }
        return value;
    }
}
SimulationForm["__class"] = "gui.logic.SimulationForm";



