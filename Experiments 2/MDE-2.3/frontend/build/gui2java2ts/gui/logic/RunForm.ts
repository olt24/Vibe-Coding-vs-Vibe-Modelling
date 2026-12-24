/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StartSimulation } from 'dtps/commands/StartSimulation';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The values of the new-run form as the user states them (SRS Table 3.3) and the checks made before a run is
 * created (SIM-1, interpretation I-24). Plain Java that JSweet can transpile, testable on the JVM.
 * @class
 */
export class RunForm {
    public static FULL_RUN: string = "full";

    public static PARTIAL_RUN: string = "partial";

    public static COLOR_SORTED: string = "COLOR_SORTED";

    public static RANDOM: string = "RANDOM";

    /**
     * The largest whole number a field takes, also the largest seed (interpretation I-21).
     */
    static MAXIMUM: number = 2147483647;

    static DIGITS: string = "0123456789";

    public name: string;

    public speed: string;

    public mode: string;

    /**
     * The selected slot keys, in any order.
     */
    public selectedKeys: Array<string>;

    public errorChance: string;

    public nonRecoverableShare: string;

    public retries: string;

    public recoveryTime: string;

    public redCount: string;

    public blueCount: string;

    public packageOrder: string;

    public seed: string;

    public verboseLog: boolean;

    /**
     * Whether any whole speed from 1 is accepted, as for a file (interpretation I-23), not only a preset.
     */
    public anySpeed: boolean;

    /**
     * The proposed name of the next run when there are this many runs.
     * @param {number} numberOfRuns
     * @return {string}
     */
    public static defaultName(numberOfRuns: number): string {
        return "Simulation " + (numberOfRuns + 1);
    }

    public static async speedPresets(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunForm.words(DtpsUiConstants.SPEED_PRESETS)));
    }

    public static async slotKeys(): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunForm.words(DtpsUiConstants.SLOT_KEYS)));
    }

    public isFullRun(): boolean {
        return RunForm.FULL_RUN === this.mode;
    }

    /**
     * Why no run may be created from these values: the first problem found, or an empty text.
     * @return {string}
     */
    public async problem(): Promise<string> {
        if (this.name == null || /* isEmpty */(this.name.trim().length === 0)){
            return "The name is blank";
        }
        if (this.anySpeed ? RunForm.number(this.speed) < 1 || RunForm.number(this.speed) > RunForm.MAXIMUM : !/* contains */((await GemListUtil.toArraySync((await RunForm.speedPresets()))).indexOf(<any>(this.speed)) >= 0)){
            return "Speed must be one of the offered values";
        }
        if (RunForm.number(this.errorChance) < 0){
            return "Error chance must be a whole number from 0 to 100";
        }
        if (!RunForm.isUpTo(this.nonRecoverableShare, 100)){
            return "Non-recoverable share must be a whole number from 0 to 100";
        }
        if (!RunForm.isUpTo(this.retries, RunForm.MAXIMUM)){
            return RunForm.rangeMessage("Retries per workpiece", RunForm.MAXIMUM);
        }
        if (!RunForm.isUpTo(this.recoveryTime, RunForm.MAXIMUM)){
            return RunForm.rangeMessage("Recovery time", RunForm.MAXIMUM);
        }
        if (!RunForm.isUpTo(this.redCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)){
            return RunForm.rangeMessage("Red workpieces", DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
        }
        if (!RunForm.isUpTo(this.blueCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)){
            return RunForm.rangeMessage("Blue workpieces", DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
        }
        if (!(RunForm.COLOR_SORTED === this.packageOrder) && !(RunForm.RANDOM === this.packageOrder)){
            return "Order must be COLOR_SORTED or RANDOM";
        }
        if (!RunForm.isUpTo(this.seed, RunForm.MAXIMUM)){
            return RunForm.rangeMessage("Seed", RunForm.MAXIMUM);
        }
        if (RunForm.number(this.errorChance) > 100){
            return "The error chance is above 100 %";
        }
        if (RunForm.number(this.redCount) === 0 && RunForm.number(this.blueCount) === 0){
            return "There is no workpiece";
        }
        if (!this.isFullRun() && /* isEmpty */((await this.machineKeys()).length === 0)){
            return "No machine is selected for the partial run";
        }
        return "";
    }

    /**
     * The selected slot keys of a partial run in line order, comma-separated; empty for a full run.
     * @return {string}
     */
    public async machineKeys(): Promise<string> {
        let keys: string = "";
        if (this.isFullRun()){
            return keys;
        }
        {
            let array = (await GemListUtil.toArraySync(await RunForm.slotKeys()));
            for(let index = 0; index < array.length; index++) {
                let key = array[index];
                {
                    if (/* contains */(this.selectedKeys.indexOf(<any>(key)) >= 0)){
                        keys = /* isEmpty */(keys.length === 0) ? key : keys + "," + key;
                    }
                }
            }
        }
        return keys;
    }

    /**
     * The value of a field that passed {@link #problem()}.
     * @param {string} text
     * @return {number}
     */
    public static intValue(text: string): number {
        return (<number>RunForm.number(text)|0);
    }

    /**
     * The whole number a field holds, anything beyond the maximum as maximum + 1; -1 if it holds none.
     * @param {string} text
     * @return {number}
     * @private
     */
    /*private*/ static number(text: string): number {
        const digits: string = text == null ? "" : text.trim();
        if (/* isEmpty */(digits.length === 0)){
            return -1;
        }
        let value: number = 0;
        for(let i: number = 0; i < digits.length; i++) {{
            const digit: number = RunForm.DIGITS.indexOf(digits.substring(i, i + 1));
            if (digit < 0){
                return -1;
            }
            value = value * 10 + digit;
            if (value > RunForm.MAXIMUM){
                value = RunForm.MAXIMUM + 1;
            }
        };}
        return value;
    }

    /**
     * Whether a field holds a whole number from 0 to the maximum.
     * @param {string} text
     * @param {number} maximum
     * @return {boolean}
     */
    static isUpTo(text: string, maximum: number): boolean {
        const value: number = RunForm.number(text);
        return value >= 0 && value <= maximum;
    }

    /*private*/ static rangeMessage(field: string, maximum: number): string {
        return field + " must be a whole number from 0 to " + maximum;
    }

    /**
     * The command that starts a run from values that passed {@link #problem()}.
     * @return {StartSimulation}
     */
    public async startCommand(): Promise<StartSimulation> {
        return new StartSimulation(this.name, RunForm.intValue(this.speed), this.isFullRun(), await this.machineKeys(), RunForm.intValue(this.errorChance), RunForm.intValue(this.nonRecoverableShare), RunForm.intValue(this.retries), RunForm.intValue(this.recoveryTime), RunForm.intValue(this.redCount), RunForm.intValue(this.blueCount), this.packageOrder, RunForm.intValue(this.seed), this.verboseLog);
    }

    /*private*/ static async words(text: string): Promise<Array<string>> {
        const words: Array<string> = <any>([]);
        {
            let array = StringHelper.split(text, " ");
            for(let index = 0; index < array.length; index++) {
                let word = array[index];
                {
                    /* add */(words.push(word)>0);
                }
            }
        }
        return words;
    }

    constructor() {
        this.name = "";
        this.speed = "1";
        this.mode = RunForm.PARTIAL_RUN;
        this.selectedKeys = <any>([]);
        this.errorChance = "0";
        this.nonRecoverableShare = "0";
        this.retries = "2";
        this.recoveryTime = "10";
        this.redCount = "1";
        this.blueCount = "1";
        this.packageOrder = RunForm.COLOR_SORTED;
        this.seed = "0";
        if (this.verboseLog === undefined) { this.verboseLog = false; }
        if (this.anySpeed === undefined) { this.anySpeed = false; }
    }
}
RunForm["__class"] = "gui.logic.RunForm";




import { DtpsUiConstants } from './DtpsUiConstants';

