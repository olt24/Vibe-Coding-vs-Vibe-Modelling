/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Names and texts of the parameter suggestions (SRS OPT-1, OPT-2, OPT-4, OPT-5). Plain Java that
 * is transpiled for the browser. Only Java code calls the static methods; the .gui files go
 * through instance helpers of the HWC classes.
 * @class
 */
export class SuggestionLogic {
    /**
     * The goals in the order of the model enum {@code Goal}.
     */
    public static MAX_PACKAGES: string = "MAX_PACKAGES_PER_HOUR";

    public static MIN_ENERGY_HOUR: string = "MIN_ENERGY_PER_HOUR";

    public static MIN_ENERGY_PACKAGE: string = "MIN_ENERGY_PER_PACKAGE";

    /**
     * The parameters in the order of the table: g, then the six machines in process order.
     */
    static NAMES: string[]; public static NAMES_$LI$(): string[] { if (SuggestionLogic.NAMES == null) { SuggestionLogic.NAMES = ["g", "m SortingLine01", "m VacuumGripper02", "m ConveyorBelt01", "m VacuumGripper01", "m MultiProcessing01", "m HighBay01"]; }  return SuggestionLogic.NAMES; }

    constructor() {
    }

    /**
     * The name of the parameter at the position (0 = g, 1 to 6 = the machines).
     * @param {number} position
     * @return {string}
     */
    public static parameterName(position: number): string {
        return SuggestionLogic.NAMES_$LI$()[position];
    }

    /**
     * The number of parameters (g and the six multipliers).
     * @return {number}
     */
    public static parameterCount(): number {
        return SuggestionLogic.NAMES_$LI$().length;
    }

    /**
     * The position of a parameter name, or -1.
     * @param {string} name
     * @return {number}
     */
    public static positionOf(name: string): number {
        for(let i: number = 0; i < SuggestionLogic.NAMES_$LI$().length; i++) {{
            if (SuggestionLogic.NAMES_$LI$()[i] === name){
                return i;
            }
        };}
        return -1;
    }

    /**
     * The label of a goal.
     * @param {string} goal
     * @return {string}
     */
    public static goalLabel(goal: string): string {
        if (SuggestionLogic.MAX_PACKAGES === goal){
            return "Most packages per hour";
        }
        if (SuggestionLogic.MIN_ENERGY_HOUR === goal){
            return "Least energy per hour";
        }
        if (SuggestionLogic.MIN_ENERGY_PACKAGE === goal){
            return "Least energy per package";
        }
        return "";
    }

    /**
     * The text above the table, naming the goal that is shown.
     * @param {string} goal
     * @return {string}
     */
    public static goalInfo(goal: string): string {
        return "Suggestion for the goal: " + SuggestionLogic.goalLabel(goal);
    }

    /**
     * The eleven values of the Simulation form for a suggestion, as the texts of the inputs: days,
     * hours, minutes, speed multiplier, g and the six multipliers in process order.
     * @param {number} days
     * @param {number} hours
     * @param {number} minutes
     * @param {number} speed
     * @param {number} g
     * @param {double[]} multipliers
     * @return {java.lang.String[]}
     */
    public static formStrings(days: number, hours: number, minutes: number, speed: number, g: number, multipliers: number[]): string[] {
        const values: string[] = (s => { let a=[]; while(s-->0) a.push(null); return a; })(11);
        values[0] = "" + days;
        values[1] = "" + hours;
        values[2] = "" + minutes;
        values[3] = "" + speed;
        values[4] = RunListLogic.decimals(g, 1);
        for(let i: number = 0; i < 6; i++) {{
            values[5 + i] = RunListLogic.decimals(multipliers[i], 1);
        };}
        return values;
    }
}
SuggestionLogic["__class"] = "gui.SuggestionLogic";




import { RunListLogic } from './RunListLogic';

