/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What the comparison of two runs computes from the results of a run's machines (SIM-10). A machine
 * that has not started has no result and does not count. JSweet-safe.
 * @class
 */
export class RunComparison {
    public static NOT_AVAILABLE: string = "not available";

    /**
     * The mean of the unrounded throughputs of the machines with a result, or -1 if there is none.
     * @param {Simulation} run
     * @return {number}
     */
    public static async averageThroughput(run: Simulation): Promise<number> {
        let sum: number = 0;
        let count: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.results(run)));
            for(let index = 0; index < array.length; index++) {
                let result = array[index];
                {
                    sum += result.getThroughput();
                    count++;
                }
            }
        }
        return count === 0 ? -1 : sum / count;
    }

    public static async throughputText(run: Simulation): Promise<string> {
        const average: number = await RunComparison.averageThroughput(run);
        return average < 0 ? RunComparison.NOT_AVAILABLE : RunDetailsText.throughput(average);
    }

    public static async downtimeMs(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.results(run)));
            for(let index = 0; index < array.length; index++) {
                let result = array[index];
                {
                    sum += result.getDowntimeMs();
                }
            }
        }
        return sum;
    }

    public static async processed(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.results(run)));
            for(let index = 0; index < array.length; index++) {
                let result = array[index];
                {
                    sum += result.getProcessedPackagesCount();
                }
            }
        }
        return sum;
    }

    public static async errors(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.results(run)));
            for(let index = 0; index < array.length; index++) {
                let result = array[index];
                {
                    sum += result.getErrorCount();
                }
            }
        }
        return sum;
    }

    /**
     * A time in ms as seconds, with only as many decimals as it needs.
     * @param {number} time
     * @return {string}
     */
    public static inSeconds(time: number): string {
        let text: string = "" + ((n => n<0?Math.ceil(n):Math.floor(n))(time / 1000));
        const rest: number = (<number>(time % 1000)|0);
        if (rest !== 0){
            let decimals: string = ("" + (1000 + rest)).substring(1);
            while((/* endsWith */((str, searchString) => { let pos = str.length - searchString.length; let lastIndex = str.indexOf(searchString, pos); return lastIndex !== -1 && lastIndex === pos; })(decimals, "0"))) {{
                decimals = decimals.substring(0, decimals.length - 1);
            }};
            text = text + "." + decimals;
        }
        return text + " s";
    }

    /**
     * How a run is offered for choosing; nothing in it changes while it runs.
     * @param {Simulation} run
     * @return {string}
     */
    public static label(run: Simulation): string {
        return run.getName() + " (ID " + run.getSimulationId() + ")";
    }

    /**
     * The run with the identifier, as a list of one, or an empty list.
     * @param {Simulation[]} runs
     * @param {string} simulationId
     * @return {Simulation[]}
     */
    public static async chosen(runs: Array<Simulation>, simulationId: string): Promise<Array<Simulation>> {
        const chosen: Array<Simulation> = <any>([]);
        if (runs != null){
            for(let index = 0; index < runs.length; index++) {
                let run = runs[index];
                {
                    if (run.getSimulationId() === simulationId){
                        /* add */(chosen.push(run)>0);
                    }
                }
            }
        }
        return chosen;
    }

    /*private*/ static async results(run: Simulation): Promise<Array<SimMachineResult>> {
        const results: Array<SimMachineResult> = <any>([]);
        if (run != null){
            {
                let array = (await GemListUtil.toArraySync(run.getSlotsList()));
                for(let index = 0; index < array.length; index++) {
                    let slot = array[index];
                    {
                        if (slot.isPresentResult()){
                            /* add */(results.push((await slot.getResult()))>0);
                        }
                    }
                }
            }
        }
        return results;
    }
}
RunComparison["__class"] = "gui.logic.RunComparison";




import { RunDetailsText } from './RunDetailsText';

