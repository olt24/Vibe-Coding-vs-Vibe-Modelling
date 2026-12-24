/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The estimated duration of the run a form describes (SIM-2, MOD-9): the workpieces times the cycle, the tool
 * swaps of the sorting line and the expected recovery times. Colour surcharges are not part of it. Plain Java
 * that JSweet can transpile, testable on the JVM.
 * @class
 */
export class RunEstimate {
    /**
     * The estimate in ms of plant time.
     */
    public plantMillis: number;

    /**
     * The estimate in ms of real time.
     */
    public realMillis: number;

    constructor(plantMillis: number, realMillis: number) {
        if (this.plantMillis === undefined) { this.plantMillis = 0; }
        if (this.realMillis === undefined) { this.realMillis = 0; }
        this.plantMillis = plantMillis;
        this.realMillis = realMillis;
    }

    /**
     * @return {RunEstimate} the estimate, or null while there is no workpiece, no machine, or a value the estimate uses is not
     * acceptable
     * @param {RunForm} form
     */
    public static async of(form: RunForm): Promise<RunEstimate> {
        if (!/* contains */((await GemListUtil.toArraySync((await RunForm.speedPresets()))).indexOf(<any>(form.speed)) >= 0) || !RunForm.isUpTo(form.errorChance, 100) || !RunForm.isUpTo(form.recoveryTime, RunForm.MAXIMUM) || !RunForm.isUpTo(form.redCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR) || !RunForm.isUpTo(form.blueCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR) || !(RunForm.COLOR_SORTED === form.packageOrder) && !(RunForm.RANDOM === form.packageOrder)){
            return null;
        }
        const red: number = RunForm.intValue(form.redCount);
        const blue: number = RunForm.intValue(form.blueCount);
        const workpieces: number = red + blue;
        if (workpieces === 0 || !form.isFullRun() && /* isEmpty */((await form.machineKeys()).length === 0)){
            return null;
        }
        const cycles: Array<number> = (await GemListUtil.toArraySync(await RunEstimate.numbers(DtpsUiConstants.SLOT_CYCLES_MS)));
        const transitionCounts: Array<number> = (await GemListUtil.toArraySync(await RunEstimate.numbers(DtpsUiConstants.SLOT_TRANSITIONS)));
        const keys: Array<string> = (await GemListUtil.toArraySync(await RunForm.slotKeys()));
        const sorts: boolean = form.isFullRun() || /* contains */(form.selectedKeys.indexOf(<any>(/* get */keys[0])) >= 0);
        let cycle: number = 0;
        let transitions: number = 0;
        for(let i: number = 0; i < /* size */(<number>keys.length); i++) {{
            if (form.isFullRun()){
                cycle += /* get */cycles[i];
                transitions += /* get */transitionCounts[i];
            } else if (/* contains */(form.selectedKeys.indexOf(<any>(/* get */keys[i])) >= 0) && /* get */cycles[i] > cycle){
                cycle = /* get */cycles[i];
                transitions = /* get */transitionCounts[i];
            }
        };}
        let plant: number = 1.0 * workpieces * cycle;
        if (sorts){
            plant += 1.0 * DtpsUiConstants.TOOL_SWAP_MS * RunEstimate.swaps(form.packageOrder, red, blue);
        }
        plant += 10.0 * workpieces * transitions * RunForm.intValue(form.errorChance) * RunForm.intValue(form.recoveryTime);
        return new RunEstimate(plant, plant / RunForm.intValue(form.speed));
    }

    /**
     * The tool swaps the estimate counts for the sorting line.
     * @param {string} packageOrder
     * @param {number} red
     * @param {number} blue
     * @return {number}
     */
    public static swaps(packageOrder: string, red: number, blue: number): number {
        if (RunForm.RANDOM === packageOrder){
            return ((red + blue) / 2|0) + 1;
        }
        return red > 0 && blue > 0 ? 2 : 1;
    }

    /**
     * Whether the real time is one the form flags.
     * @return {boolean}
     */
    public isLong(): boolean {
        return this.realMillis > DtpsUiConstants.LONG_RUN_MS;
    }

    public text(): string {
        return "Estimate: " + RunEstimate.seconds(this.plantMillis) + " plant time, " + RunEstimate.seconds(this.realMillis) + " real time";
    }

    /**
     * A duration in seconds with at most three decimals, such as {@code 4.2 s}.
     * @param {number} millis
     * @return {string}
     */
    public static seconds(millis: number): string {
        const rounded: number = Math.floor(millis + 0.5);
        const whole: number = Math.floor(rounded / 1000);
        const rest: number = (<number>(rounded - whole * 1000)|0);
        let text: string = "" + (n => n<0?Math.ceil(n):Math.floor(n))(<number>whole);
        if (rest > 0){
            let decimals: string = ("" + (1000 + rest)).substring(1);
            while(("0" === decimals.substring(decimals.length - 1))) {{
                decimals = decimals.substring(0, decimals.length - 1);
            }};
            text = text + "." + decimals;
        }
        return text + " s";
    }

    /*private*/ static async numbers(words: string): Promise<Array<number>> {
        const numbers: Array<number> = <any>([]);
        {
            let array = StringHelper.split(words, " ");
            for(let index = 0; index < array.length; index++) {
                let word = array[index];
                {
                    /* add */(numbers.push(RunForm.intValue(word))>0);
                }
            }
        }
        return numbers;
    }
}
RunEstimate["__class"] = "gui.logic.RunEstimate";




import { DtpsUiConstants } from './DtpsUiConstants';


import { RunForm } from './RunForm';

