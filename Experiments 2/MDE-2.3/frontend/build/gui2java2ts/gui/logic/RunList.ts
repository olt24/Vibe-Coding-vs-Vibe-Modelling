/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Which runs the overview lists, in which order, and how they are read out (SIM-4, interpretation I-25).
 * Plain Java that JSweet can transpile, testable on the JVM.
 * @class
 */
export class RunList {
    public static ALL: string = "all";

    public static RUNNING: string = "running";

    public static FINISHED: string = "finished";

    public static FAILED: string = "failed";

    public static BY_START_TIME: string = "startTime";

    public static BY_STATUS: string = "status";

    public static BY_NAME: string = "name";

    public static ASCENDING: string = "ascending";

    public static DESCENDING: string = "descending";

    public static statusText(run: Simulation): string {
        const state: SimulationState = run.getState();
        if (state === SimulationState.FINISHED){
            return RunList.FINISHED;
        }
        if (state === SimulationState.FAILED){
            return RunList.FAILED;
        }
        return RunList.RUNNING;
    }

    /**
     * The run with the identifier, as a list of none or one, to iterate over in a view.
     * @param {Simulation[]} runs
     * @param {number} gemId
     * @return {Simulation[]}
     */
    public static async withId(runs: Array<Simulation>, gemId: number): Promise<Array<Simulation>> {
        const found: Array<Simulation> = <any>([]);
        if (runs == null || gemId == null){
            return found;
        }
        const id: number = gemId;
        for(let index = 0; index < runs.length; index++) {
            let run = runs[index];
            {
                if (run.getGemId() === id){
                    /* add */(found.push(run)>0);
                }
            }
        }
        return found;
    }

    public static modeText(fullSimulation: boolean): string {
        return fullSimulation ? "full" : "partial";
    }

    /**
     * The runs of the status the filter names, or all of them, sorted by the key in the direction given.
     * Runs that are equal under the key are listed newest first in both directions.
     * @param {Simulation[]} runs
     * @param {string} filter
     * @param {string} sortBy
     * @param {string} direction
     * @return {Simulation[]}
     */
    public static async shown(runs: Array<Simulation>, filter: string, sortBy: string, direction: string): Promise<Array<Simulation>> {
        const ordered: Array<Simulation> = <any>([]);
        if (runs == null){
            return ordered;
        }
        for(let index = 0; index < runs.length; index++) {
            let run = runs[index];
            {
                if (filter == null || (RunList.ALL === filter) || (filter === RunList.statusText(run))){
                    let position: number = 0;
                    while((position < /* size */(<number>ordered.length) && !RunList.precedes(run, /* get */ordered[position], sortBy, direction))) {{
                        position++;
                    }};
                    /* add */ordered.splice(position, 0, run);
                }
            }
        }
        return ordered;
    }

    /*private*/ static precedes(first: Simulation, second: Simulation, sortBy: string, direction: string): boolean {
        const comparison: number = RunList.compare(first, second, sortBy);
        if (comparison !== 0){
            return RunList.ASCENDING === direction ? comparison < 0 : comparison > 0;
        }
        const age: number = /* compareTo */first.getStartTime().localeCompare(second.getStartTime());
        return age !== 0 ? age > 0 : first.getGemId() > second.getGemId();
    }

    /*private*/ static compare(first: Simulation, second: Simulation, sortBy: string): number {
        if (RunList.BY_STATUS === sortBy){
            return RunList.rank(first) - RunList.rank(second);
        }
        if (RunList.BY_NAME === sortBy){
            return /* compareTo */first.getName().toLowerCase().localeCompare(second.getName().toLowerCase());
        }
        return /* compareTo */first.getStartTime().localeCompare(second.getStartTime());
    }

    /*private*/ static rank(run: Simulation): number {
        const status: string = RunList.statusText(run);
        if (RunList.RUNNING === status){
            return 0;
        }
        return RunList.FINISHED === status ? 1 : 2;
    }
}
RunList["__class"] = "gui.logic.RunList";



