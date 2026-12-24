/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachineResult } from 'dtps/SimMachineResult';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * What the comparison of two runs reads out (SIM-10, Table 4.3), as lines of label and value. Plain Java
 * that JSweet can transpile, testable on the JVM.
 * @class
 */
export class RunComparison {
    static STATUS: string = "Status";

    static MODE: string = "Mode";

    static DURATION: string = "Duration";

    static TOTAL_CONSUMPTION: string = "Total consumption";

    static AVERAGE_CONSUMPTION: string = "Average consumption per machine";

    static AVERAGE_THROUGHPUT: string = "Average throughput";

    static TOTAL_DOWNTIME: string = "Total downtime";

    static PROCESSED: string = "Processed workpieces";

    static ERRORS: string = "Errors";

    static MACHINES: string = "Simulated machines";

    static DOWNTIME: string = "Downtime";

    static PLANT_DURATION: string = "Plant duration";

    static REAL_DURATION_MS: string = "Real duration (ms)";

    static REAL_DURATION_S: string = "Real duration (s)";

    static CONSUMPTION: string = "Consumption";

    static THROUGHPUT: string = "Throughput";

    /**
     * The runs as they are offered for a side: newest first.
     * @param {Simulation[]} runs
     * @return {Simulation[]}
     */
    public static async choices(runs: Array<Simulation>): Promise<Array<Simulation>> {
        return (await GemListUtil.toArraySync(await RunList.shown(runs, RunList.ALL, RunList.BY_START_TIME, RunList.DESCENDING)));
    }

    /**
     * The value by which a choice names a run.
     * @param {Simulation} run
     * @return {string}
     */
    public static key(run: Simulation): string {
        return "" + run.getGemId();
    }

    public static choiceText(run: Simulation): string {
        return run.getName() + " (ID " + run.getGemId() + ")";
    }

    /**
     * The run with the key, as a list of none or one, to iterate over in a view.
     * @param {Simulation[]} runs
     * @param {string} key
     * @return {Simulation[]}
     */
    public static async chosen(runs: Array<Simulation>, key: string): Promise<Array<Simulation>> {
        const found: Array<Simulation> = <any>([]);
        if (runs == null || key == null){
            return found;
        }
        for(let index = 0; index < runs.length; index++) {
            let run = runs[index];
            {
                if (RunComparison.key(run) === key){
                    /* add */(found.push(run)>0);
                }
            }
        }
        return found;
    }

    /**
     * The labels of the lines that describe a run.
     * @return {string[]}
     */
    public static async totalLabels(): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push(RunComparison.STATUS)>0);
        /* add */(labels.push(RunComparison.MODE)>0);
        /* add */(labels.push(RunComparison.DURATION)>0);
        /* add */(labels.push(RunComparison.TOTAL_CONSUMPTION)>0);
        /* add */(labels.push(RunComparison.AVERAGE_CONSUMPTION)>0);
        /* add */(labels.push(RunComparison.AVERAGE_THROUGHPUT)>0);
        /* add */(labels.push(RunComparison.TOTAL_DOWNTIME)>0);
        /* add */(labels.push(RunComparison.PROCESSED)>0);
        /* add */(labels.push(RunComparison.ERRORS)>0);
        /* add */(labels.push(RunComparison.MACHINES)>0);
        return labels;
    }

    /**
     * @param {SimMachineResult[]} results those of the run's machines that have one
     * @param {Simulation} run
     * @param {string} label
     * @return {string}
     */
    public static async total(run: Simulation, results: Array<SimMachineResult>, label: string): Promise<string> {
        if (RunComparison.STATUS === label){
            return RunList.statusText(run);
        }
        if (RunComparison.MODE === label){
            return RunList.modeText(run.isFullSimulation());
        }
        if (RunComparison.DURATION === label){
            return run.getDuration() + " s";
        }
        if (RunComparison.TOTAL_CONSUMPTION === label){
            return run.getTotalConsumption() + " Wh";
        }
        if (RunComparison.AVERAGE_CONSUMPTION === label){
            return run.getAvgConsumption() + " Wh";
        }
        if (RunComparison.AVERAGE_THROUGHPUT === label){
            return await RunComparison.averageThroughput(results);
        }
        if (RunComparison.TOTAL_DOWNTIME === label){
            return await RunComparison.downtimeSeconds(results) + " s";
        }
        if (RunComparison.PROCESSED === label){
            return "" + await RunComparison.processed(results);
        }
        if (RunComparison.ERRORS === label){
            return "" + await RunComparison.errors(results);
        }
        return "" + run.getCountMachines();
    }

    /**
     * The labels of the lines that describe the results of one machine.
     * @return {string[]}
     */
    public static async machineLabels(): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push(RunComparison.PROCESSED)>0);
        /* add */(labels.push(RunComparison.ERRORS)>0);
        /* add */(labels.push(RunComparison.DOWNTIME)>0);
        /* add */(labels.push(RunComparison.PLANT_DURATION)>0);
        /* add */(labels.push(RunComparison.REAL_DURATION_MS)>0);
        /* add */(labels.push(RunComparison.REAL_DURATION_S)>0);
        /* add */(labels.push(RunComparison.CONSUMPTION)>0);
        /* add */(labels.push(RunComparison.THROUGHPUT)>0);
        return labels;
    }

    public static machine(result: SimMachineResult, label: string): string {
        if (RunComparison.PROCESSED === label){
            return "" + result.getProcessedPackagesCount();
        }
        if (RunComparison.ERRORS === label){
            return "" + result.getErrorCount();
        }
        if (RunComparison.DOWNTIME === label){
            return result.getDowntimeMs() + " ms";
        }
        if (RunComparison.PLANT_DURATION === label){
            return result.getSimulatedDurationMs() + " ms";
        }
        if (RunComparison.REAL_DURATION_MS === label){
            return result.getRealDurationMs() + " ms";
        }
        if (RunComparison.REAL_DURATION_S === label){
            return result.getDuration() + " s";
        }
        if (RunComparison.CONSUMPTION === label){
            return result.getConsumption() + " Wh";
        }
        return RunComparison.throughputText(result.getThroughput());
    }

    /**
     * The mean of the unrounded throughputs of the machines that have a result, or "-" without any.
     * @param {SimMachineResult[]} results
     * @return {string}
     */
    public static async averageThroughput(results: Array<SimMachineResult>): Promise<string> {
        if (/* isEmpty */(results.length == 0)){
            return "-";
        }
        let sum: number = 0;
        for(let index = 0; index < results.length; index++) {
            let result = results[index];
            {
                sum += result.getThroughput();
            }
        }
        return RunComparison.throughputText(sum / /* size */(<number>results.length));
    }

    public static throughputText(packagesPerHour: number): string {
        return RunComparison.oneDecimal(packagesPerHour) + " pkg/h";
    }

    /**
     * A value that is not negative with one decimal, rounded half up.
     * @param {number} value
     * @return {string}
     */
    public static oneDecimal(value: number): string {
        const tenths: number = Math.floor(value * 10 + 0.5);
        const whole: number = Math.floor(tenths / 10);
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>whole) + "." + (n => n<0?Math.ceil(n):Math.floor(n))(<number>(tenths - whole * 10));
    }

    /**
     * The downtime of all machines in whole seconds.
     * @param {SimMachineResult[]} results
     * @return {number}
     * @private
     */
    /*private*/ static async downtimeSeconds(results: Array<SimMachineResult>): Promise<number> {
        let milliseconds: number = 0;
        for(let index = 0; index < results.length; index++) {
            let result = results[index];
            {
                milliseconds += result.getDowntimeMs();
            }
        }
        return (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(milliseconds / 1000));
    }

    /*private*/ static async processed(results: Array<SimMachineResult>): Promise<number> {
        let sum: number = 0;
        for(let index = 0; index < results.length; index++) {
            let result = results[index];
            {
                sum += result.getProcessedPackagesCount();
            }
        }
        return sum;
    }

    /*private*/ static async errors(results: Array<SimMachineResult>): Promise<number> {
        let sum: number = 0;
        for(let index = 0; index < results.length; index++) {
            let result = results[index];
            {
                sum += result.getErrorCount();
            }
        }
        return sum;
    }
}
RunComparison["__class"] = "gui.logic.RunComparison";




import { RunList } from './RunList';

