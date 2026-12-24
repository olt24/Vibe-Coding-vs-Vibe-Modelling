/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The list of runs on the simulation overview (SRS SIM-4, Interpretation I-25): texts, filter
 * and sort. The state is mapped to text explicitly, as the browser would print an enum's
 * ordinal. Plain Java that also runs in the browser.
 * @class
 */
export class SimulationList {
    public static ALL: string = "All";

    public static RUNNING: string = "Running";

    public static FINISHED: string = "Finished";

    public static FAILED: string = "Failed";

    public static BY_START_TIME: string = "Start time";

    public static BY_STATUS: string = "Status";

    public static BY_NAME: string = "Name";

    public static ASCENDING: string = "Ascending";

    public static DESCENDING: string = "Descending";

    /**
     * The status filters, the first being the default.
     * @return {string[]}
     */
    public static async filterTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        /* add */(texts.push(SimulationList.ALL)>0);
        /* add */(texts.push(SimulationList.RUNNING)>0);
        /* add */(texts.push(SimulationList.FINISHED)>0);
        /* add */(texts.push(SimulationList.FAILED)>0);
        return texts;
    }

    public static async sortKeyTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        /* add */(texts.push(SimulationList.BY_START_TIME)>0);
        /* add */(texts.push(SimulationList.BY_STATUS)>0);
        /* add */(texts.push(SimulationList.BY_NAME)>0);
        return texts;
    }

    public static async directionTexts(): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        /* add */(texts.push(SimulationList.DESCENDING)>0);
        /* add */(texts.push(SimulationList.ASCENDING)>0);
        return texts;
    }

    public static statusText$dtps_Simulation(run: Simulation): string {
        return SimulationList.statusText$dtps_SimulationState(run.getState());
    }

    /**
     * The status of a run as text: Running, Finished or Failed.
     * @param {Simulation} run
     * @return {string}
     */
    public static statusText(run?: any): string {
        if (((run != null && run instanceof <any>Simulation) || run === null)) {
            return <any>SimulationList.statusText$dtps_Simulation(run);
        } else if (((typeof run === 'number') || run === null)) {
            return <any>SimulationList.statusText$dtps_SimulationState(run);
        } else throw new Error('invalid overload');
    }

    public static statusText$dtps_SimulationState(state: SimulationState): string {
        if (state == null){
            return "";
        }
        if (state === SimulationState.RUNNING){
            return SimulationList.RUNNING;
        }
        return state === SimulationState.FINISHED ? SimulationList.FINISHED : SimulationList.FAILED;
    }

    /**
     * Full or Partial.
     * @param {Simulation} run
     * @return {string}
     */
    public static modeText(run: Simulation): string {
        return run.isFullSimulation() ? "Full" : "Partial";
    }

    /**
     * The runs that pass the status filter, in the order asked for. A new list; the given one is
     * not changed. Runs with an equal sort value are ordered newest first, whatever the
     * direction (I-25): by start time, then by identifier.
     * @param {Simulation[]} runs
     * @param {string} filter
     * @param {string} sortKey
     * @param {boolean} ascending
     * @return {Simulation[]}
     */
    public static async select(runs: Array<Simulation>, filter: string, sortKey: string, ascending: boolean): Promise<Array<Simulation>> {
        const sorted: Array<Simulation> = <any>([]);
        if (runs == null){
            return sorted;
        }
        for(let index = 0; index < runs.length; index++) {
            let run = runs[index];
            {
                if (!SimulationList.passes(run, filter)){
                    continue;
                }
                let position: number = 0;
                while((position < /* size */(<number>sorted.length) && !SimulationList.comesBefore(run, /* get */sorted[position], sortKey, ascending))) {{
                    position++;
                }};
                /* add */sorted.splice(position, 0, run);
            }
        }
        return sorted;
    }

    /**
     * Whether two lists hold the same runs in the same order.
     * @param {Simulation[]} a
     * @param {Simulation[]} b
     * @return {boolean}
     */
    public static async sameRuns(a: Array<Simulation>, b: Array<Simulation>): Promise<boolean> {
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

    /*private*/ static passes(run: Simulation, filter: string): boolean {
        return filter == null || (SimulationList.ALL === filter) || (SimulationList.statusText$dtps_Simulation(run) === filter);
    }

    /**
     * Whether a belongs before b; an equal run goes after the ones already placed.
     * @param {Simulation} a
     * @param {Simulation} b
     * @param {string} sortKey
     * @param {boolean} ascending
     * @return {boolean}
     * @private
     */
    /*private*/ static comesBefore(a: Simulation, b: Simulation, sortKey: string, ascending: boolean): boolean {
        const order: number = SimulationList.compareBy(a, b, sortKey);
        if (order !== 0){
            return ascending ? order < 0 : order > 0;
        }
        return SimulationList.newerThan(a, b);
    }

    /*private*/ static compareBy(a: Simulation, b: Simulation, sortKey: string): number {
        if (SimulationList.BY_STATUS === sortKey){
            return SimulationList.rank(a) - SimulationList.rank(b);
        }
        if (SimulationList.BY_NAME === sortKey){
            return SimulationList.compareText(SimulationList.safe(a.getName()).toLowerCase(), SimulationList.safe(b.getName()).toLowerCase());
        }
        return SimulationList.compareText(SimulationList.safe(a.getStartTime()), SimulationList.safe(b.getStartTime()));
    }

    /*private*/ static rank(run: Simulation): number {
        const state: SimulationState = run.getState();
        if (state === SimulationState.RUNNING){
            return 0;
        }
        return state === SimulationState.FINISHED ? 1 : 2;
    }

    /**
     * A run that was just added may not have its values yet: they count as empty.
     * @param {string} text
     * @return {string}
     * @private
     */
    /*private*/ static safe(text: string): string {
        return text == null ? "" : text;
    }

    /*private*/ static compareText(a: string, b: string): number {
        const order: number = /* compareTo */a.localeCompare(b);
        return order < 0 ? -1 : order > 0 ? 1 : 0;
    }

    /*private*/ static newerThan(a: Simulation, b: Simulation): boolean {
        const byTime: number = SimulationList.compareText(SimulationList.safe(a.getStartTime()), SimulationList.safe(b.getStartTime()));
        return byTime !== 0 ? byTime > 0 : a.getGemId() > b.getGemId();
    }
}
SimulationList["__class"] = "gui.logic.SimulationList";



