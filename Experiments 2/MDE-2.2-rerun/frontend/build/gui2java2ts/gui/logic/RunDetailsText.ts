/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The wording of a run's details (SIM-5, Table 4.3). JSweet-safe.
 * @class
 */
export class RunDetailsText {
    /**
     * The failure reason of a run that the user stopped (MOD-7).
     */
    public static STOPPED: string = "Stopped by user";

    static SKIPPED: string = " lines skipped";

    /**
     * The status of a run with its duration.
     * @param {SimulationState} state
     * @param {string} failureReason
     * @param {number} seconds
     * @return {string}
     */
    public static summary(state: SimulationState, failureReason: string, seconds: number): string {
        const duration: string = seconds + " s";
        if (state === SimulationState.RUNNING){
            return "running for " + duration;
        }
        if (state === SimulationState.FINISHED){
            return "completed in " + duration;
        }
        if (RunDetailsText.STOPPED === failureReason){
            return "stopped by user after " + duration;
        }
        return "failed after " + duration + ": " + failureReason;
    }

    /**
     * The slot key of the slot that runs a process (Table 4.1).
     * @param {string} processName
     * @return {string}
     */
    public static slotKey(processName: string): string {
        if ("sortItem" === processName){
            return "sortingLine";
        }
        if ("takeItemOffSortingLine" === processName){
            return "vacuumGripper-1";
        }
        if ("transportItem" === processName){
            return "conveyorBelt";
        }
        if ("takeItemOffConveyorBelt" === processName){
            return "vacuumGripper-2";
        }
        if ("handleItem" === processName){
            return "multiProcessing";
        }
        if ("insertItem" === processName){
            return "highBay";
        }
        return processName;
    }

    public static processed(done: number, total: number): string {
        return done + " of " + total;
    }

    public static milliseconds(time: number): string {
        return time + " ms";
    }

    public static seconds(time: number): string {
        return time + " s";
    }

    public static wattHours(energy: number): string {
        return energy + " Wh";
    }

    /**
     * Workpieces per hour with one decimal.
     * @param {number} perHour
     * @return {string}
     */
    public static throughput(perHour: number): string {
        const tenths: number = Math.floor(perHour * 10 + 0.5);
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(tenths / 10));
        return whole + "." + (<number>(tenths - whole * 10.0)|0) + " pkg/h";
    }

    /**
     * A log of at most {@link UiConstants#MAX_LOG_LINES} lines: of a longer one the newest lines, led
     * by the number of lines skipped.
     * @param {string} log
     * @return {string}
     */
    public static shownLog(log: string): string {
        if (log == null || log.length === 0){
            return "";
        }
        const lines: string[] = StringHelper.split(log, "\n");
        if (lines.length <= UiConstants.MAX_LOG_LINES){
            return log;
        }
        const first: number = lines.length - (UiConstants.MAX_LOG_LINES - 1);
        let skipped: number = first;
        if (/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(lines[0], RunDetailsText.SKIPPED)){
            const before: number = RunForm.wholeNumber(lines[0].substring(0, lines[0].length - RunDetailsText.SKIPPED.length));
            if (before >= 0){
                skipped = before + first - 1;
            }
        }
        const shown: { str: string, toString: Function } = { str: skipped + RunDetailsText.SKIPPED, toString: function() { return this.str; } };
        for(let i: number = first; i < lines.length; i++) {{
            /* append */(sb => { sb.str += <any>lines[i]; return sb; })(/* append */(sb => { sb.str += <any>"\n"; return sb; })(shown));
        };}
        return /* toString */shown.str;
    }
}
RunDetailsText["__class"] = "gui.logic.RunDetailsText";




import { RunForm } from './RunForm';


import { UiConstants } from './UiConstants';

