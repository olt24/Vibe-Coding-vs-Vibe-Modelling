/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The comparison of two runs (SRS SIM-10, Table 4.3): the rows of a side, the aggregates over the
 * machines that have a result, and the texts of a machine's results. Plain Java that also runs in
 * the browser; everything accepts {@code null} and values that have not arrived yet.
 * @class
 */
export class RunComparison {
    public static STATUS: string = "Status";

    public static MODE: string = "Mode";

    public static DURATION: string = "Duration";

    public static TOTAL_CONSUMPTION: string = "Total consumption";

    public static AVERAGE_CONSUMPTION: string = "Average consumption per machine";

    public static AVERAGE_THROUGHPUT: string = "Average throughput";

    public static TOTAL_DOWNTIME: string = "Total downtime";

    public static PROCESSED: string = "Processed workpieces";

    public static ERRORS: string = "Errors";

    public static MACHINES: string = "Machines";

    /**
     * The rows of a side, in order.
     * @return {string[]}
     */
    public static async labels(): Promise<Array<string>> {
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
     * The text of a row for a run, with its unit; empty without a run.
     * @param {Simulation} run
     * @param {string} label
     * @return {string}
     */
    public static async valueText(run: Simulation, label: string): Promise<string> {
        if (run == null){
            return "";
        }
        if (RunComparison.STATUS === label){
            return SimulationList.statusText$dtps_Simulation(run);
        }
        if (RunComparison.MODE === label){
            return SimulationList.modeText(run);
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
            return RunComparison.oneDecimal((await RunComparison.averageThroughput(run))) + " pkg/h";
        }
        if (RunComparison.TOTAL_DOWNTIME === label){
            return RunComparison.secondsText((await RunComparison.totalDowntimeMs(run)));
        }
        if (RunComparison.PROCESSED === label){
            return "" + await RunComparison.processed(run);
        }
        if (RunComparison.ERRORS === label){
            return "" + await RunComparison.errors(run);
        }
        return RunComparison.MACHINES === label ? "" + run.getCountMachines() : "";
    }

    /**
     * The mean of the machines' unrounded throughput in pkg/h; 0 if no machine has a result.
     * @param {Simulation} run
     * @return {number}
     */
    public static async averageThroughput(run: Simulation): Promise<number> {
        const slots: Array<SimMachine> = (await GemListUtil.toArraySync(await RunComparison.slotsWithResult(run)));
        if (/* size */(<number>slots.length) === 0){
            return 0;
        }
        let sum: number = 0;
        for(let index = 0; index < slots.length; index++) {
            let slot = slots[index];
            {
                sum = sum + (await slot.getResult()).getThroughput();
            }
        }
        return sum / /* size */(<number>slots.length);
    }

    /**
     * The sum of the machines' downtime in ms.
     * @param {Simulation} run
     * @return {number}
     */
    public static async totalDowntimeMs(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.slotsWithResult(run)));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    sum = sum + (await slot.getResult()).getDowntimeMs();
                }
            }
        }
        return sum;
    }

    public static async processed(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.slotsWithResult(run)));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    sum = sum + (await slot.getResult()).getProcessedPackagesCount();
                }
            }
        }
        return sum;
    }

    public static async errors(run: Simulation): Promise<number> {
        let sum: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await RunComparison.slotsWithResult(run)));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    sum = sum + (await slot.getResult()).getErrorCount();
                }
            }
        }
        return sum;
    }

    /**
     * The slots of the run that have a result, in line order. A new list on every call; the
     * given run's slots are not changed.
     * @param {Simulation} run
     * @return {SimMachine[]}
     */
    public static async slotsWithResult(run: Simulation): Promise<Array<SimMachine>> {
        const started: Array<SimMachine> = <any>([]);
        if (run == null || (await GemListUtil.toArraySync(run.getSlotsList())) == null){
            return started;
        }
        {
            let array = (await GemListUtil.toArraySync(await RunDetailText.inLineOrder((await GemListUtil.toArraySync(run.getSlotsList())))));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    if (await slot.getResultGem().isPresent()){
                        /* add */(started.push(slot)>0);
                    }
                }
            }
        }
        return started;
    }

    /**
     * A number rounded half up to one decimal, written with a point: 548.58 gives 548.6.
     * @param {number} value
     * @return {string}
     */
    public static oneDecimal(value: number): string {
        const tenths: number = Math.round(value * 10);
        const whole: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(tenths / 10.0));
        return whole + "." + (tenths - whole * 10);
    }

    /**
     * Milliseconds as seconds: "30 s", or with one decimal when not whole, "1.5 s".
     * @param {number} ms
     * @return {string}
     */
    public static secondsText(ms: number): string {
        if (ms % 1000 === 0){
            return (n => n<0?Math.ceil(n):Math.floor(n))(<number>Math.floor(ms / 1000.0)) + " s";
        }
        return RunComparison.oneDecimal(ms / 1000.0) + " s";
    }

    public static async machineKey(slot: SimMachine): Promise<string> {
        return await RunDetailText.slotKey(slot);
    }

    public static async processedOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? "" + (await slot.getResult()).getProcessedPackagesCount() : "";
    }

    public static async errorsOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? "" + (await slot.getResult()).getErrorCount() : "";
    }

    public static async downtimeMsOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? (await slot.getResult()).getDowntimeMs() + " ms" : "";
    }

    public static async plantMsOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? (await slot.getResult()).getSimulatedDurationMs() + " ms" : "";
    }

    public static async realMsOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? (await slot.getResult()).getRealDurationMs() + " ms" : "";
    }

    public static async realSecondsOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? (await slot.getResult()).getDuration() + " s" : "";
    }

    public static async consumptionOf(slot: SimMachine): Promise<string> {
        return slot != null && await slot.getResultGem().isPresent() ? (await slot.getResult()).getConsumption() + " Wh" : "";
    }

    public static async throughputOf(slot: SimMachine): Promise<string> {
        if (slot == null || !await slot.getResultGem().isPresent()){
            return "";
        }
        const result: SimMachineResult = await slot.getResult();
        return RunComparison.oneDecimal(result.getThroughput()) + " pkg/h";
    }
}
RunComparison["__class"] = "gui.logic.RunComparison";




import { RunDetailText } from './RunDetailText';


import { SimulationList } from './SimulationList';

