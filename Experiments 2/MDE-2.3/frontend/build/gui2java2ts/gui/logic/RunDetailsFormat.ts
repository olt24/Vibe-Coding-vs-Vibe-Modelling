/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * How the details of a run are read out (SIM-5, PER-5). Plain Java that JSweet can transpile, testable on the
 * JVM.
 * @class
 */
export class RunDetailsFormat {
    /**
     * The failure reason of a run that a user stopped (MOD-7).
     */
    public static STOP_REASON: string = "Stopped by user";

    static SKIPPED: string = " lines skipped";

    /**
     * @param {number} durationSec the duration of the run in s
     * @param {SimulationState} state
     * @param {string} failureReason
     * @return {string}
     */
    public static summary(state: SimulationState, durationSec: number, failureReason: string): string {
        if (state === SimulationState.RUNNING){
            return "running for " + durationSec + " s";
        }
        if (state === SimulationState.FINISHED){
            return "completed in " + durationSec + " s";
        }
        if (RunDetailsFormat.STOP_REASON === failureReason){
            return "stopped by user after " + durationSec + " s";
        }
        return "failed after " + durationSec + " s: " + failureReason;
    }

    /**
     * The slot key of the slot with this process name, or the name itself if there is none.
     * @param {string} processName
     * @return {string}
     */
    public static async slotKey(processName: string): Promise<string> {
        const index: number = RunDetailsFormat.lineIndex(processName);
        return index < 0 ? processName : /* get */(await GemListUtil.toArraySync((await RunForm.slotKeys())))[index];
    }

    /**
     * The slots in line order.
     * @param {SimMachine[]} slots
     * @return {SimMachine[]}
     */
    public static async inLineOrder(slots: Array<SimMachine>): Promise<Array<SimMachine>> {
        const ordered: Array<SimMachine> = <any>([]);
        if (slots == null){
            return ordered;
        }
        for(let index1 = 0; index1 < slots.length; index1++) {
            let slot = slots[index1];
            {
                const index: number = RunDetailsFormat.lineIndex((await slot.getConfig()).getProcessName());
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && RunDetailsFormat.lineIndex((await /* get */ordered[position].getConfig()).getProcessName()) < index)) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, slot);
            }
        }
        return ordered;
    }

    /**
     * The log as a view shows it: at most {@link DtpsUiConstants#MAX_LOG_LINES} lines. Of a longer one the
     * newest are kept behind a line that tells how many are missing, counting those a first line of the log
     * already reports.
     * @param {string} log
     * @return {string}
     */
    public static visibleLog(log: string): string {
        if (log == null || /* isEmpty */(log.length === 0)){
            return "";
        }
        const lines: string[] = StringHelper.split(log, "\n");
        if (lines.length <= DtpsUiConstants.MAX_LOG_LINES){
            return log;
        }
        const from: number = lines.length - DtpsUiConstants.MAX_LOG_LINES + 1;
        let skipped: number = from;
        if (/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(lines[0], RunDetailsFormat.SKIPPED)){
            skipped = skipped - 1 + /* parseLong */parseInt(lines[0].substring(0, lines[0].length - RunDetailsFormat.SKIPPED.length));
        }
        const shown: { str: string, toString: Function } = { str: "", toString: function() { return this.str; } };
        /* append */(sb => { sb.str += <any>RunDetailsFormat.SKIPPED; return sb; })(/* append */(sb => { sb.str += <any>skipped; return sb; })(shown));
        for(let i: number = from; i < lines.length; i++) {{
            /* append */(sb => { sb.str += <any>lines[i]; return sb; })(/* append */(sb => { sb.str += <any>"\n"; return sb; })(shown));
        };}
        return /* toString */shown.str;
    }

    /*private*/ static lineIndex(processName: string): number {
        const names: string[] = StringHelper.split(DtpsUiConstants.PROCESS_NAMES, " ");
        for(let i: number = 0; i < names.length; i++) {{
            if (names[i] === processName){
                return i;
            }
        };}
        return -1;
    }
}
RunDetailsFormat["__class"] = "gui.logic.RunDetailsFormat";




import { DtpsUiConstants } from './DtpsUiConstants';


import { RunForm } from './RunForm';

