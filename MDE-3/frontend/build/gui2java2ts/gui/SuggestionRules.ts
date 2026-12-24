/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { SimulationFormRules } from './SimulationFormRules';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Texts and rows of the parameter suggestions (SRS OPT-4, OPT-5). Plain static code transpiled by
 * JSweet: no exceptions, no streams, no <code>String.format</code>. Every list it returns is new.
 * @class
 */
export class SuggestionRules {
    static GOALS: string[]; public static GOALS_$LI$(): string[] { if (SuggestionRules.GOALS == null) { SuggestionRules.GOALS = ["Most packages per hour", "Least energy per hour", "Least energy per package"]; }  return SuggestionRules.GOALS; }

    static MACHINES: string[]; public static MACHINES_$LI$(): string[] { if (SuggestionRules.MACHINES == null) { SuggestionRules.MACHINES = SimulationFormRules.MACHINES_$LI$(); }  return SuggestionRules.MACHINES; }

    constructor() {
    }

    /**
     * The number of goals; the suggestions come in this order.
     * @return {number}
     */
    public static goalCount(): number {
        return SuggestionRules.GOALS_$LI$().length;
    }

    /**
     * The label of a goal; the first goal for an index outside the range.
     * @param {number} index
     * @return {string}
     */
    public static goalLabel(index: number): string {
        return index >= 0 && index < SuggestionRules.GOALS_$LI$().length ? SuggestionRules.GOALS_$LI$()[index] : SuggestionRules.GOALS_$LI$()[0];
    }

    /**
     * The head of the suggestion table.
     * @return {string[]}
     */
    public static async header(): Promise<Array<string>> {
        const head: Array<string> = <any>([]);
        /* add */(head.push("Parameter")>0);
        /* add */(head.push("Current value")>0);
        /* add */(head.push("Suggested value")>0);
        return head;
    }

    /**
     * The table rows: name, current value, suggested value for g and for each machine multiplier
     * that is not fixed, g first, then the machines in process order.
     * 
     * @param {boolean[]} fixM six flags in process order
     * @param {boolean} fixG
     * @param {number} currentG
     * @param {number[]} currentM
     * @param {number} suggestedG
     * @param {number[]} suggestedM
     * @return {string[][]}
     */
    public static async rows(fixG: boolean, fixM: boolean[], currentG: number, currentM: Array<number>, suggestedG: number, suggestedM: Array<number>): Promise<Array<Array<string>>> {
        const rows: Array<Array<string>> = <any>([]);
        if (!fixG){
            /* add */(rows.push((await GemListUtil.toArraySync((await SuggestionRules.row("Package generation interval g", currentG, suggestedG)))))>0);
        }
        for(let i: number = 0; i < SuggestionRules.MACHINES_$LI$().length; i++) {{
            if (!fixM[i]){
                /* add */(rows.push((await GemListUtil.toArraySync((await SuggestionRules.row(SuggestionRules.MACHINES_$LI$()[i] + " multiplier m", /* doubleValue *//* get */currentM[i], /* doubleValue *//* get */suggestedM[i])))))>0);
            }
        };}
        return rows;
    }

    /*private*/ static async row(name: string, current: number, suggested: number): Promise<Array<string>> {
        const cells: Array<string> = <any>([]);
        /* add */(cells.push(name)>0);
        /* add */(cells.push(SimulationFormRules.oneDecimal(current))>0);
        /* add */(cells.push(SimulationFormRules.oneDecimal(suggested))>0);
        return cells;
    }

    /**
     * A checkbox value that may be missing as a plain boolean.
     * @param {boolean} value
     * @return {boolean}
     */
    public static isTrue(value: boolean): boolean {
        return value != null && /* booleanValue */value;
    }

    /**
     * A whole number as the text of a form entry.
     * @param {number} value
     * @return {string}
     */
    public static wholeEntry(value: number): string {
        return /* valueOf */String(value).toString();
    }

    /**
     * A number with one decimal as the text of a form entry.
     * @param {number} value
     * @return {string}
     */
    public static decimalEntry(value: number): string {
        return SimulationFormRules.oneDecimal(value);
    }

    /**
     * The label of the checkbox that keeps the multiplier of a machine fixed.
     * @param {number} machine
     * @return {string}
     */
    public static keepLabel(machine: number): string {
        return "keep m of " + SuggestionRules.MACHINES_$LI$()[machine] + " fixed";
    }
}
SuggestionRules["__class"] = "gui.SuggestionRules";



