/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineState } from 'dtps/SimMachineState';
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The texts and the order of a run's details (SRS SIM-5, SIM-7, MOD-7, PER-5). Plain Java
 * that also runs in the browser. Everything accepts {@code null} and values that have not
 * arrived yet: a nested component is drawn once before its inputs arrive.
 * @class
 */
export class RunDetailText {
    /**
     * The failure reason of a run that a user stopped (MOD-7).
     */
    public static STOPPED_BY_USER: string = "Stopped by user";

    /**
     * The text a log's leading line ends with when older lines were dropped.
     */
    public static SKIPPED_SUFFIX: string = " lines skipped";

    /**
     * The process of each slot (SRS Table 4.1), in the order of {@link SimulationForm#SLOT_KEYS}.
     */
    static PROCESS_NAMES: string[]; public static PROCESS_NAMES_$LI$(): string[] { if (RunDetailText.PROCESS_NAMES == null) { RunDetailText.PROCESS_NAMES = ["sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt", "handleItem", "insertItem"]; }  return RunDetailText.PROCESS_NAMES; }

    /**
     * The process names in line order; a test compares them with the backend's.
     * @return {string[]}
     */
    public static async processNames(): Promise<Array<string>> {
        const names: Array<string> = <any>([]);
        for(let index = 0; index < RunDetailText.PROCESS_NAMES_$LI$().length; index++) {
            let name = RunDetailText.PROCESS_NAMES_$LI$()[index];
            {
                /* add */(names.push(name)>0);
            }
        }
        return names;
    }

    public static modeText(run: Simulation): string {
        return run == null ? "" : SimulationList.modeText(run);
    }

    /**
     * The id of the run, as text.
     * @param {Simulation} run
     * @return {string}
     */
    public static idText(run: Simulation): string {
        return run == null || run.getSimulationId() == null ? "" : run.getSimulationId();
    }

    /**
     * The status summary: "Running for d s", "Completed in d s", "Failed after d s: reason" or
     * "Stopped by user after d s", d being the run's duration.
     * @param {Simulation} run
     * @return {string}
     */
    public static summaryText(run: Simulation): string {
        if (run == null || run.getState() == null){
            return "";
        }
        const seconds: string = run.getDuration() + " s";
        const state: SimulationState = run.getState();
        if (state === SimulationState.RUNNING){
            return "Running for " + seconds;
        }
        if (state === SimulationState.FINISHED){
            return "Completed in " + seconds;
        }
        const reason: string = run.getFailureReason() == null ? "" : run.getFailureReason();
        if (RunDetailText.STOPPED_BY_USER === reason){
            return "Stopped by user after " + seconds;
        }
        return reason.length === 0 ? "Failed after " + seconds : "Failed after " + seconds + ": " + reason;
    }

    /**
     * Whether the run works: only then can it be stopped.
     * @param {Simulation} run
     * @return {boolean}
     */
    public static isRunning(run: Simulation): boolean {
        return run != null && run.getState() === SimulationState.RUNNING;
    }

    /**
     * Whether the run has ended, finished or failed: only then can it be restarted.
     * @param {Simulation} run
     * @return {boolean}
     */
    public static hasEnded(run: Simulation): boolean {
        return run != null && run.getState() != null && run.getState() !== SimulationState.RUNNING;
    }

    /**
     * The slot key of a slot, told by the process of its configuration; both grippers have the
     * machine name vacuumGripper. A slot whose configuration has not arrived has none.
     * @param {SimMachine} slot
     * @return {string}
     */
    public static async slotKey(slot: SimMachine): Promise<string> {
        if (slot == null || !await slot.getConfigGem().isPresent() || (await slot.getConfig()).getProcessName() == null){
            return "";
        }
        const index: number = await RunDetailText.lineIndex(slot);
        return index < 0 ? slot.getName() : SimulationForm.SLOT_KEYS_$LI$()[index];
    }

    /*private*/ static async lineIndex(slot: SimMachine): Promise<number> {
        if (slot == null || !await slot.getConfigGem().isPresent()){
            return -1;
        }
        const process: string = (await slot.getConfig()).getProcessName();
        for(let i: number = 0; i < RunDetailText.PROCESS_NAMES_$LI$().length; i++) {{
            if (RunDetailText.PROCESS_NAMES_$LI$()[i] === process){
                return i;
            }
        };}
        return -1;
    }

    /**
     * A new list of the slots in line order; a slot of an unknown process goes last.
     * @param {SimMachine[]} slots
     * @return {SimMachine[]}
     */
    public static async inLineOrder(slots: Array<SimMachine>): Promise<Array<SimMachine>> {
        const sorted: Array<SimMachine> = <any>([]);
        if (slots == null){
            return sorted;
        }
        for(let index = 0; index < slots.length; index++) {
            let slot = slots[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>sorted.length) && !await RunDetailText.comesBefore(slot, /* get */sorted[position]))) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, slot);
            }
        }
        return sorted;
    }

    /*private*/ static async comesBefore(a: SimMachine, b: SimMachine): Promise<boolean> {
        return await RunDetailText.rank(a) < await RunDetailText.rank(b);
    }

    /*private*/ static async rank(slot: SimMachine): Promise<number> {
        const index: number = await RunDetailText.lineIndex(slot);
        return index < 0 ? RunDetailText.PROCESS_NAMES_$LI$().length : index;
    }

    /**
     * Whether two lists hold the same slots in the same order.
     * @param {SimMachine[]} a
     * @param {SimMachine[]} b
     * @return {boolean}
     */
    public static async sameSlots(a: Array<SimMachine>, b: Array<SimMachine>): Promise<boolean> {
        if (/* size */(<number>a.length) !== /* size */(<number>b.length)){
            return false;
        }
        for(let i: number = 0; i < /* size */(<number>a.length); i++) {{
            if (/* get */a[i] !== /* get */b[i]){
                return false;
            }
        };}
        return true;
    }

    /**
     * "processed / total": the workpieces of its result, 0 before it has started, and those of the run.
     * @param {SimMachine} slot
     * @param {Simulation} run
     * @return {string}
     */
    public static async processedText(slot: SimMachine, run: Simulation): Promise<string> {
        let processed: number = 0;
        if (slot != null && await slot.getResultGem().isPresent()){
            processed = (await slot.getResult()).getProcessedPackagesCount();
        }
        let total: number = 0;
        if (run != null && await run.getConfigGem().isPresent()){
            total = (await run.getConfig()).getRedPackagesCount() + (await run.getConfig()).getBluePackagesCount();
        }
        return processed + " / " + total;
    }

    public static stateText$dtps_SimMachine(slot: SimMachine): string {
        return slot == null ? "" : RunDetailText.stateText$dtps_SimMachineState(slot.getCurrentState());
    }

    public static stateText(slot?: any): string {
        if (((slot != null && slot instanceof <any>SimMachine) || slot === null)) {
            return <any>RunDetailText.stateText$dtps_SimMachine(slot);
        } else if (((typeof slot === 'number') || slot === null)) {
            return <any>RunDetailText.stateText$dtps_SimMachineState(slot);
        } else throw new Error('invalid overload');
    }

    public static stateText$dtps_SimMachineState(state: SimMachineState): string {
        if (state == null){
            return "";
        }
        if (state === SimMachineState.INIT){
            return "INIT";
        }
        if (state === SimMachineState.ERROR){
            return "ERROR";
        }
        if (state === SimMachineState.FINALIZING){
            return "FINALIZING";
        }
        if (state === SimMachineState.DETECT_COLOR){
            return "DETECT_COLOR";
        }
        if (state === SimMachineState.SORT_ITEM){
            return "SORT_ITEM";
        }
        if (state === SimMachineState.ROTATE_ARM_LEFT){
            return "ROTATE_ARM_LEFT";
        }
        if (state === SimMachineState.GRAB_ITEM){
            return "GRAB_ITEM";
        }
        if (state === SimMachineState.ROTATE_ARM_RIGHT){
            return "ROTATE_ARM_RIGHT";
        }
        if (state === SimMachineState.RELEASE_ITEM){
            return "RELEASE_ITEM";
        }
        if (state === SimMachineState.TRANSPORT_ITEM){
            return "TRANSPORT_ITEM";
        }
        if (state === SimMachineState.LOAD_OVEN){
            return "LOAD_OVEN";
        }
        if (state === SimMachineState.BAKE){
            return "BAKE";
        }
        if (state === SimMachineState.UNLOAD_OVEN){
            return "UNLOAD_OVEN";
        }
        if (state === SimMachineState.TRANSFER_TO_TURNTABLE){
            return "TRANSFER_TO_TURNTABLE";
        }
        if (state === SimMachineState.SAW){
            return "SAW";
        }
        if (state === SimMachineState.TRANSFER_TO_CONVEYOR){
            return "TRANSFER_TO_CONVEYOR";
        }
        if (state === SimMachineState.TRANSPORT_OUT){
            return "TRANSPORT_OUT";
        }
        if (state === SimMachineState.RECEIVE_ITEM){
            return "RECEIVE_ITEM";
        }
        if (state === SimMachineState.MOVE_TO_CONVEYOR){
            return "MOVE_TO_CONVEYOR";
        }
        if (state === SimMachineState.PICK_ITEM){
            return "PICK_ITEM";
        }
        if (state === SimMachineState.MOVE_TO_SLOT){
            return "MOVE_TO_SLOT";
        }
        if (state === SimMachineState.STORE_ITEM){
            return "STORE_ITEM";
        }
        return state === SimMachineState.RETURN_HOME ? "RETURN_HOME" : "";
    }

    /**
     * The log as the view renders it: at most {@link UiConstants#MAX_LOG_LINES} lines including
     * a first line {@code <n> lines skipped}. A log within the limit is returned as it is; a
     * longer one keeps its newest lines and counts the dropped ones into that first line.
     * @param {string} log
     * @return {string}
     */
    public static logText(log: string): string {
        if (log == null || log.length === 0){
            return "";
        }
        const lines: string[] = StringHelper.split(log, "\n");
        if (lines.length <= UiConstants.MAX_LOG_LINES){
            return log;
        }
        let skipped: number = 0;
        let first: number = 0;
        if (/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(lines[0], RunDetailText.SKIPPED_SUFFIX)){
            const counted: number = SimulationForm.parseWhole(lines[0].substring(0, lines[0].length - RunDetailText.SKIPPED_SUFFIX.length));
            skipped = counted < 0 ? 0 : (<number>counted|0);
            first = 1;
        }
        const keep: number = UiConstants.MAX_LOG_LINES - 1;
        const from: number = lines.length - keep;
        skipped = skipped + (from - first);
        let text: string = skipped + RunDetailText.SKIPPED_SUFFIX;
        for(let i: number = from; i < lines.length; i++) {{
            text = text + "\n" + lines[i];
        };}
        return text;
    }

    /**
     * The number of lines of a text.
     * @param {string} text
     * @return {number}
     */
    public static lineCount(text: string): number {
        return text == null || text.length === 0 ? 0 : StringHelper.split(text, "\n").length;
    }
}
RunDetailText["__class"] = "gui.logic.RunDetailText";




import { UiConstants } from './UiConstants';


import { SimulationForm } from './SimulationForm';


import { SimulationList } from './SimulationList';

