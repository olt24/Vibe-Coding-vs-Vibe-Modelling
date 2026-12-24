/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Filtering, sorting and wording of the run list (SIM-4, I-25). JSweet-safe.
 * @class
 */
export class RunListing {
    public static ALL: string = "all";

    public static RUNNING: string = "running";

    public static FINISHED: string = "finished";

    public static FAILED: string = "failed";

    public static BY_START: string = "startTime";

    public static BY_STATUS: string = "status";

    public static BY_NAME: string = "name";

    public static ASCENDING: string = "ascending";

    public static DESCENDING: string = "descending";

    /**
     * The runs as a new list. A page's list grows in place; a new one tells its parts to look again.
     * @param {Simulation[]} runs
     * @return {Simulation[]}
     */
    public static async copy(runs: Array<Simulation>): Promise<Array<Simulation>> {
        const copy: Array<Simulation> = <any>([]);
        if (runs != null){
            for(let index = 0; index < runs.length; index++) {
                let run = runs[index];
                {
                    /* add */(copy.push(run)>0);
                }
            }
        }
        return copy;
    }

    public static status(state: SimulationState): string {
        if (state === SimulationState.FINISHED){
            return RunListing.FINISHED;
        }
        if (state === SimulationState.FAILED){
            return RunListing.FAILED;
        }
        return RunListing.RUNNING;
    }

    public static mode(fullSimulation: boolean): string {
        return fullSimulation ? RunForm.FULL : RunForm.PARTIAL;
    }

    /**
     * The parts the list is made of: sorted by status one per status, in the order of the direction,
     * otherwise a single one with every status.
     * @param {string} sortKey
     * @param {string} direction
     * @return {string[]}
     */
    public static async groups(sortKey: string, direction: string): Promise<Array<string>> {
        const groups: Array<string> = <any>([]);
        if (!(RunListing.BY_STATUS === sortKey)){
            /* add */(groups.push(RunListing.ALL)>0);
            return groups;
        }
        const descending: boolean = RunListing.DESCENDING === direction;
        /* add */(groups.push(descending ? RunListing.FAILED : RunListing.RUNNING)>0);
        /* add */(groups.push(RunListing.FINISHED)>0);
        /* add */(groups.push(descending ? RunListing.RUNNING : RunListing.FAILED)>0);
        return groups;
    }

    /**
     * The runs in their order within a group, as a new list: by start time or name in the chosen
     * direction, equal ones newest first; newest first when sorted by status. None of these values
     * changes during a run.
     * @param {Simulation[]} runs
     * @param {string} sortKey
     * @param {string} direction
     * @return {Simulation[]}
     */
    public static async ordered(runs: Array<Simulation>, sortKey: string, direction: string): Promise<Array<Simulation>> {
        const ordered: Array<Simulation> = <any>([]);
        if (runs == null){
            return ordered;
        }
        for(let index = 0; index < runs.length; index++) {
            let run = runs[index];
            {
                let position: number = 0;
                while((position < /* size */(<number>ordered.length) && RunListing.compare(/* get */ordered[position], run, sortKey, direction) <= 0)) {{
                    position++;
                }};
                /* add */ordered.splice(position, 0, run);
            }
        }
        return ordered;
    }

    /**
     * Whether a run in this state shows in the group under the filter.
     * @param {SimulationState} state
     * @param {string} filter
     * @param {string} group
     * @return {boolean}
     */
    public static isShown(state: SimulationState, filter: string, group: string): boolean {
        const status: string = RunListing.status(state);
        return ((RunListing.ALL === filter) || (status === filter)) && ((RunListing.ALL === group) || (status === group));
    }

    /**
     * The runs the list shows, in their order.
     * @param {Simulation[]} runs
     * @param {string} filter
     * @param {string} sortKey
     * @param {string} direction
     * @return {Simulation[]}
     */
    public static async select(runs: Array<Simulation>, filter: string, sortKey: string, direction: string): Promise<Array<Simulation>> {
        const selected: Array<Simulation> = <any>([]);
        const ordered: Array<Simulation> = (await GemListUtil.toArraySync(await RunListing.ordered(runs, sortKey, direction)));
        {
            let array = (await GemListUtil.toArraySync(await RunListing.groups(sortKey, direction)));
            for(let index = 0; index < array.length; index++) {
                let group = array[index];
                {
                    for(let index1 = 0; index1 < ordered.length; index1++) {
                        let run = ordered[index1];
                        {
                            if (RunListing.isShown(run.getState(), filter, group)){
                                /* add */(selected.push(run)>0);
                            }
                        }
                    }
                }
            }
        }
        return selected;
    }

    /**
     * Negative if the first run is listed before the second.
     * @param {Simulation} first
     * @param {Simulation} second
     * @param {string} sortKey
     * @param {string} direction
     * @return {number}
     * @private
     */
    /*private*/ static compare(first: Simulation, second: Simulation, sortKey: string, direction: string): number {
        if (RunListing.BY_STATUS === sortKey){
            return RunListing.newestFirst(first, second);
        }
        let order: number = RunListing.BY_NAME === sortKey ? RunListing.compareText(first.getName().toLowerCase(), second.getName().toLowerCase()) : RunListing.compareText(first.getStartTime(), second.getStartTime());
        if (RunListing.DESCENDING === direction){
            order = -order;
        }
        return order !== 0 ? order : RunListing.newestFirst(first, second);
    }

    /*private*/ static newestFirst(first: Simulation, second: Simulation): number {
        const byStart: number = RunListing.compareText(second.getStartTime(), first.getStartTime());
        if (byStart !== 0){
            return byStart;
        }
        if (first.getGemId() === second.getGemId()){
            return 0;
        }
        return first.getGemId() > second.getGemId() ? -1 : 1;
    }

    /**
     * By character codes, the same on the JVM and in the browser.
     * @param {string} first
     * @param {string} second
     * @return {number}
     * @private
     */
    /*private*/ static compareText(first: string, second: string): number {
        for(let i: number = 0; i < first.length && i < second.length; i++) {{
            const a: string = first.charAt(i);
            const b: string = second.charAt(i);
            if ((c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(a) != (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(b)){
                return (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(a) < (c => c.charCodeAt==null?<any>c:c.charCodeAt(0))(b) ? -1 : 1;
            }
        };}
        return first.length - second.length;
    }
}
RunListing["__class"] = "gui.logic.RunListing";




import { RunForm } from './RunForm';

