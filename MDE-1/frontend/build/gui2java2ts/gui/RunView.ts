/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineResult } from 'ftdt/MachineResult';
import { OptimizationRequest } from 'ftdt/OptimizationRequest';
import { SimulationParameters } from 'ftdt/SimulationParameters';
import { SimulationRun } from 'ftdt/SimulationRun';
import { Suggestion } from 'ftdt/Suggestion';
import { DiscardRequest } from 'ftdt/commands/DiscardRequest';
import { RequestSuggestions } from 'ftdt/commands/RequestSuggestions';
import { CommandManager } from '@umlp/commonj2ts';
import { GemBarChartData } from '@umlp/charts';
import { GemBarChartDataBuilder } from '@umlp/charts';
import { GemBarChartEntryBuilder } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartDataBuilder } from '@umlp/charts';
import { GemLineChartEntryBuilder } from '@umlp/charts';
import { Component } from '@angular/core';
import { RunViewTOP } from './RunViewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunViewComponent, config } from 'gui/RunViewComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { Goal } from 'ftdt/Goal';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The view of one run (SRS ANA-3): its parameters and the stored results of Table 4.3. Completed
 * packages, packages per colour and the lead time are not stored for finished runs and are not
 * shown. For an unknown run it shows "Run not found".
 * @class
 * @extends RunViewTOP
 */
export class RunView extends RunViewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunView" + this.uniqueIdentifier);
    }

    /**
     * Machines in process order (SRS Table 1.2).
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (RunView.PROCESS_ORDER == null) { RunView.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return RunView.PROCESS_ORDER; }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunPresent(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return run != null;
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunMissing(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return run == null;
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public viewTitleInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run == null ? "Run" : run.getName();
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public runningInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (run != null && run.isRunning()){
            return "This run is still running; the results are not complete yet.";
        }
        return "";
    }

    /**
     * T, s, g and the six multipliers by machine name.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async parameterRows(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const rows: Array<string> = <any>([]);
        if (run == null){
            return rows;
        }
        const p: SimulationParameters = __regObsToDomainObj(await run.getParams());
        if (p != null){
            const total: number = RunListLogic.totalMinutes(p.getSimulationDays(), p.getSimulationHours(), p.getSimulationMinutes());
            /* add */(rows.push("Simulated duration T: " + total + " min (" + p.getSimulationDays() + " d " + p.getSimulationHours() + " h " + p.getSimulationMinutes() + " min)")>0);
            /* add */(rows.push("Speed multiplier s: " + p.getSpeedMultiplier())>0);
        }
        /* add */(rows.push("Package generation interval g: " + RunListLogic.decimals(run.getVectorG(), 1))>0);
        const multipliers: number[] = [run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(), run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(), run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()];
        for(let i: number = 0; i < RunView.PROCESS_ORDER_$LI$().length; i++) {{
            /* add */(rows.push("Power multiplier m of " + RunView.PROCESS_ORDER_$LI$()[i] + ": " + RunListLogic.decimals(multipliers[i], 1))>0);
        };}
        return rows;
    }

    /**
     * The stored results of Table 4.3 and the energy per package.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async resultRows(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const rows: Array<string> = <any>([]);
        if (run == null){
            return rows;
        }
        /* add */(rows.push("Expected packages: " + run.getExpectedPackages())>0);
        /* add */(rows.push("Generated packages: " + run.getGeneratedPackages())>0);
        /* add */(rows.push("Estimated throughput: " + run.getEstimatedThroughput() + " packages per hour")>0);
        /* add */(rows.push("Real throughput: " + RunListLogic.decimals(run.getRealThroughput(), 1) + " packages per hour")>0);
        /* add */(rows.push("Estimated time per package: " + run.getEstimatedTimePerPackage() + " min")>0);
        /* add */(rows.push("Real time per package: " + RunListLogic.decimals(run.getRealTimePerPackage(), 1) + " min")>0);
        /* add */(rows.push("Packages per hour: " + await this.hourly(run, __regObsToDomainObj, __regObsToStateVar))>0);
        /* add */(rows.push("Total energy: " + RunListLogic.decimals(run.getTotalEnergy(), 2) + " Wh")>0);
        /* add */(rows.push("Energy per package: " + RunListLogic.decimals(RunListLogic.energyPerPackage(run.getTotalEnergy(), run.getGeneratedPackages()), 2) + " Wh")>0);
        return rows;
    }

    /*private*/ async hourly(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const values: Array<number> = (await GemListUtil.toArraySync(await run.getPackagesPerHourList()));
        if (values == null || /* isEmpty */(values.length == 0)){
            return "-";
        }
        let text: string = "";
        for(let i: number = 0; i < /* size */(<number>values.length); i++) {{
            text = text + (i === 0 ? "" : ", ") + /* get */values[i];
        };}
        return text;
    }

    /**
     * The stored result of every machine in process order.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async machineRows(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const rows: Array<string> = <any>([]);
        if (run == null){
            return rows;
        }
        const results: Array<MachineResult> = (await GemListUtil.toArraySync(await run.getResultsList()));
        for(let i: number = 0; i < RunView.PROCESS_ORDER_$LI$().length; i++) {{
            let found: MachineResult = null;
            for(let j: number = 0; results != null && j < /* size */(<number>results.length); j++) {{
                if (RunView.PROCESS_ORDER_$LI$()[i] === __regObsToDomainObj(/* get */results[j]).getMachineName()){
                    found = __regObsToDomainObj(/* get */results[j]);
                }
            };}
            if (found != null){
                /* add */(rows.push(RunView.PROCESS_ORDER_$LI$()[i] + ": energy " + RunListLogic.decimals(found.getEnergy(), 2) + " Wh, overheating counter " + found.getOverheatingCounter() + ", processed steps " + found.getProcessedSteps())>0);
            }
        };}
        return rows;
    }

    /**
     * Chart data is built once per run and kept until the numbers of the run change.
     */
    /*private*/ barCharts: Map<string, GemBarChartData>;

    /*private*/ barKeys: Map<string, string>;

    /*private*/ lineChart: GemLineChartData;

    /*private*/ lineKey: string;

    static COLOUR: string = "#00549F";

    static COLOUR_REAL: string = "#57AB27";

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async machineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const names: Array<string> = <any>([]);
        for(let i: number = 0; i < RunView.PROCESS_ORDER_$LI$().length; i++) {{
            /* add */(names.push(RunView.PROCESS_ORDER_$LI$()[i])>0);
        };}
        return names;
    }

    /**
     * The stored result of the machine, or null.
     * @param {SimulationRun} run
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineResult}
     * @private
     */
    /*private*/ async resultOf(run: SimulationRun, machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<MachineResult> {
        __regObsToDomainObj(run);
        const results: Array<MachineResult> = run == null ? null : (await GemListUtil.toArraySync(await run.getResultsList()));
        for(let i: number = 0; results != null && i < /* size */(<number>results.length); i++) {{
            if (machine === __regObsToDomainObj(/* get */results[i]).getMachineName()){
                return __regObsToDomainObj(/* get */results[i]);
            }
        };}
        return null;
    }

    /**
     * The energies of the machines in process order, in Wh.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {double[]}
     */
    async energies(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number[]> {
        __regObsToDomainObj(run);
        const values: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(RunView.PROCESS_ORDER_$LI$().length);
        for(let i: number = 0; i < values.length; i++) {{
            const result: MachineResult = __regObsToDomainObj(await this.resultOf(run, RunView.PROCESS_ORDER_$LI$()[i], __regObsToDomainObj, __regObsToStateVar));
            values[i] = result == null ? 0.0 : result.getEnergy();
        };}
        return values;
    }

    /**
     * The overheating events of the machines in process order.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {int[]}
     */
    async counters(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number[]> {
        __regObsToDomainObj(run);
        const values: number[] = (s => { let a=[]; while(s-->0) a.push(0); return a; })(RunView.PROCESS_ORDER_$LI$().length);
        for(let i: number = 0; i < values.length; i++) {{
            const result: MachineResult = __regObsToDomainObj(await this.resultOf(run, RunView.PROCESS_ORDER_$LI$()[i], __regObsToDomainObj, __regObsToStateVar));
            values[i] = result == null ? 0 : result.getOverheatingCounter();
        };}
        return values;
    }

    /*private*/ indexOf(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        for(let i: number = 0; i < RunView.PROCESS_ORDER_$LI$().length; i++) {{
            if (RunView.PROCESS_ORDER_$LI$()[i] === machine){
                return i;
            }
        };}
        return -1;
    }

    /**
     * 
     * @param {string} machine
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async tableEnergy(machine: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const i: number = this.indexOf(machine, __regObsToDomainObj, __regObsToStateVar);
        const values: number[] = await this.energies(run, __regObsToDomainObj, __regObsToStateVar);
        return i < 0 ? "-" : RunListLogic.decimals(values[i], 2);
    }

    /**
     * 
     * @param {string} machine
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async tableShare(machine: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const i: number = this.indexOf(machine, __regObsToDomainObj, __regObsToStateVar);
        const values: number[] = await this.energies(run, __regObsToDomainObj, __regObsToStateVar);
        const shares: number[] = RunChartLogic.shares(values);
        return i < 0 ? "-" : RunListLogic.decimals(shares[i], 1);
    }

    /**
     * 
     * @param {string} machine
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async tablePerPackage(machine: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const i: number = this.indexOf(machine, __regObsToDomainObj, __regObsToStateVar);
        if (i < 0 || run == null){
            return "-";
        }
        const values: number[] = await this.energies(run, __regObsToDomainObj, __regObsToStateVar);
        return RunListLogic.decimals(RunChartLogic.energyPerPackage(values[i], run.getGeneratedPackages()), 2);
    }

    /**
     * 
     * @param {string} machine
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async tableEvents(machine: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const i: number = this.indexOf(machine, __regObsToDomainObj, __regObsToStateVar);
        const values: number[] = await this.counters(run, __regObsToDomainObj, __regObsToStateVar);
        return i < 0 ? "-" : "" + values[i];
    }

    /**
     * The machine or machines with the most overheating events.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async mostOverheatingInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const values: number[] = await this.counters(run, __regObsToDomainObj, __regObsToStateVar);
        return await RunChartLogic.mostOverheatingText(RunView.PROCESS_ORDER_$LI$(), values);
    }

    /*private*/ fingerprint(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run.getGemId() + ":" + run.getGeneratedPackages() + ":" + run.getTotalEnergy() + ":" + run.isRunning();
    }

    /*private*/ async bars(name: string, run: SimulationRun, labels: Array<string>, series: string, values: Array<number>, colour: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const key: string = this.fingerprint(run, __regObsToDomainObj, __regObsToStateVar);
        if ((key === /* get */this.barKeys.get(name)) && /* get */this.barCharts.get(name) != null){
            return /* get */this.barCharts.get(name);
        }
        const entry: GemBarChartEntryBuilder = new GemBarChartEntryBuilder().label(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(series)).backgroundColor(((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(colour));
        for(let i: number = 0; i < /* size */(<number>values.length); i++) {{
            entry.addData(/* get */values[i]);
        };}
        const data: GemBarChartDataBuilder = new GemBarChartDataBuilder();
        data.addEntries(entry);
        for(let i: number = 0; i < /* size */(<number>labels.length); i++) {{
            data.addLabels(/* get */labels[i]);
        };}
        /* put */this.barKeys.set(name, key);
        /* put */this.barCharts.set(name, data);
        return data;
    }

    /*private*/ emptyBars(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return new GemBarChartDataBuilder();
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async overheatingChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return this.emptyBars(__regObsToDomainObj, __regObsToStateVar);
        }
        const counts: number[] = await this.counters(run, __regObsToDomainObj, __regObsToStateVar);
        const values: Array<number> = <any>([]);
        for(let i: number = 0; i < counts.length; i++) {{
            /* add */(values.push(counts[i])>0);
        };}
        return await this.bars("overheating", run, (await GemListUtil.toArraySync((await this.machineNames(__regObsToDomainObj, __regObsToStateVar)))), "Overheating events", values, RunView.COLOUR, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async hourlyChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return this.emptyBars(__regObsToDomainObj, __regObsToStateVar);
        }
        const values: Array<number> = <any>([]);
        const stored: Array<number> = (await GemListUtil.toArraySync(await run.getPackagesPerHourList()));
        for(let i: number = 0; stored != null && i < /* size */(<number>stored.length); i++) {{
            /* add */(values.push(/* get */stored[i])>0);
        };}
        return await this.bars("hourly", run, (await GemListUtil.toArraySync((await RunChartLogic.hourLabels(/* size */(<number>values.length))))), "Packages", values, RunView.COLOUR, __regObsToDomainObj, __regObsToStateVar);
    }

    /*private*/ async estimatedAndReal(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("Estimated")>0);
        /* add */(labels.push("Real")>0);
        return labels;
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async throughputChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return this.emptyBars(__regObsToDomainObj, __regObsToStateVar);
        }
        const values: Array<number> = <any>([]);
        /* add */(values.push(run.getEstimatedThroughput())>0);
        /* add */(values.push(RunChartLogic.whole(run.getRealThroughput()))>0);
        return await this.bars("throughput", run, (await GemListUtil.toArraySync((await this.estimatedAndReal(__regObsToDomainObj, __regObsToStateVar)))), "Packages per hour", values, RunView.COLOUR, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async timeChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return this.emptyBars(__regObsToDomainObj, __regObsToStateVar);
        }
        const values: Array<number> = <any>([]);
        /* add */(values.push(RunChartLogic.seconds(run.getEstimatedTimePerPackage()))>0);
        /* add */(values.push(RunChartLogic.seconds(run.getRealTimePerPackage()))>0);
        return await this.bars("time", run, (await GemListUtil.toArraySync((await this.estimatedAndReal(__regObsToDomainObj, __regObsToStateVar)))), "Seconds per package", values, RunView.COLOUR_REAL, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async machineEnergyChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return this.emptyBars(__regObsToDomainObj, __regObsToStateVar);
        }
        const energy: number[] = await this.energies(run, __regObsToDomainObj, __regObsToStateVar);
        const values: Array<number> = <any>([]);
        for(let i: number = 0; i < energy.length; i++) {{
            /* add */(values.push(RunChartLogic.milliWattHours(energy[i]))>0);
        };}
        return await this.bars("machineEnergy", run, (await GemListUtil.toArraySync((await this.machineNames(__regObsToDomainObj, __regObsToStateVar)))), "Energy (mWh)", values, RunView.COLOUR_REAL, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * Total energy per simulated minute (T up to 300 minutes) or hour, as a line.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemLineChartData}
     */
    public async energyChartData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        __regObsToDomainObj(run);
        if (run == null){
            return new GemLineChartDataBuilder();
        }
        const key: string = this.fingerprint(run, __regObsToDomainObj, __regObsToStateVar);
        if ((key === this.lineKey) && this.lineChart != null){
            return this.lineChart;
        }
        const entry: GemLineChartEntryBuilder = new GemLineChartEntryBuilder().label("Energy (Wh)").borderColor(RunView.COLOUR);
        const series: Array<number> = (await GemListUtil.toArraySync(await run.getEnergySeriesList()));
        const count: number = series == null ? 0 : /* size */(<number>series.length);
        for(let i: number = 0; i < count; i++) {{
            entry.addData(/* get */series[i]);
        };}
        const data: GemLineChartDataBuilder = new GemLineChartDataBuilder();
        data.addEntries(entry);
        const labels: Array<string> = (await GemListUtil.toArraySync(await RunChartLogic.seriesLabels(count, (await this.totalMinutesOf(run, __regObsToDomainObj, __regObsToStateVar)))));
        for(let i: number = 0; i < /* size */(<number>labels.length); i++) {{
            data.addLabels(/* get */labels[i]);
        };}
        this.lineKey = key;
        this.lineChart = data;
        return data;
    }

    /*private*/ async totalMinutesOf(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number> {
        __regObsToDomainObj(run);
        const p: SimulationParameters = __regObsToDomainObj(await run.getParams());
        if (p == null){
            return 0;
        }
        return RunListLogic.totalMinutes(p.getSimulationDays(), p.getSimulationHours(), p.getSimulationMinutes());
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async energyTitleInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const unit: string = run == null ? "minutes" : RunChartLogic.seriesUnit((await this.totalMinutesOf(run, __regObsToDomainObj, __regObsToStateVar)));
        return "Total energy over simulated time (Wh per " + (unit === ("hours") ? "hour" : "minute") + ")";
    }

    /**
     * True once the suggestions were handed over to the Simulation page, which still needs them.
     */
    /*private*/ handedOver: boolean;

    /**
     * The request of this run with the highest id, or null.
     * @param {OptimizationRequest[]} requests
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {OptimizationRequest}
     * @private
     */
    /*private*/ async currentRequest(requests: Array<OptimizationRequest>, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<OptimizationRequest> {
        __regObsToDomainObj(run);
        let found: OptimizationRequest = null;
        for(let i: number = 0; requests != null && run != null && i < /* size */(<number>requests.length); i++) {{
            const candidate: OptimizationRequest = __regObsToDomainObj(/* get */requests[i]);
            if (candidate.getRunId() === run.getGemId() && (found == null || candidate.getGemId() > found.getGemId())){
                found = candidate;
            }
        };}
        return found;
    }

    /**
     * The suggestion of the request for the goal, or null.
     * @param {OptimizationRequest} request
     * @param {string} goal
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Suggestion}
     * @private
     */
    /*private*/ async suggestionOf(request: OptimizationRequest, goal: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Suggestion> {
        __regObsToDomainObj(request);
        if (request == null || goal == null){
            return null;
        }
        const suggestions: Array<Suggestion> = (await GemListUtil.toArraySync(await request.getSuggestionsList()));
        for(let i: number = 0; suggestions != null && i < /* size */(<number>suggestions.length); i++) {{
            if (goal === /* Enum.name */Goal[__regObsToDomainObj(/* get */suggestions[i]).getGoal()]){
                return __regObsToDomainObj(/* get */suggestions[i]);
            }
        };}
        return null;
    }

    /**
     * 
     * @param {OptimizationRequest[]} requests
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasSuggestions(requests: Array<OptimizationRequest>, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(run);
        const request: OptimizationRequest = __regObsToDomainObj(await this.currentRequest(requests, run, __regObsToDomainObj, __regObsToStateVar));
        return request != null && __regObsToDomainObj(await this.suggestionOf(request, SuggestionLogic.MAX_PACKAGES, __regObsToDomainObj, __regObsToStateVar)) != null;
    }

    /**
     * The button asks for suggestions; the previous request of the page is discarded first.
     * @param {SimulationRun} run
     * @param {boolean} fixG
     * @param {boolean} fixSortingLine
     * @param {boolean} fixGripper2
     * @param {boolean} fixBelt
     * @param {boolean} fixGripper1
     * @param {boolean} fixMulti
     * @param {boolean} fixHighBay
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async requestSuggestions(run: SimulationRun, fixG: boolean, fixSortingLine: boolean, fixGripper2: boolean, fixBelt: boolean, fixGripper1: boolean, fixMulti: boolean, fixHighBay: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(run);
        return async (v) => {
            await this.discardCurrent();
            await CommandManager.executeCommand<any>(new RequestSuggestions(run.getGemId(), this.flag(fixG, __regObsToDomainObj, __regObsToStateVar), this.flag(fixSortingLine, __regObsToDomainObj, __regObsToStateVar), this.flag(fixGripper2, __regObsToDomainObj, __regObsToStateVar), this.flag(fixBelt, __regObsToDomainObj, __regObsToStateVar), this.flag(fixGripper1, __regObsToDomainObj, __regObsToStateVar), this.flag(fixMulti, __regObsToDomainObj, __regObsToStateVar), this.flag(fixHighBay, __regObsToDomainObj, __regObsToStateVar)));
        };
    }

    /*private*/ flag(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return value != null && value;
    }

    /*private*/ async discardCurrent() {
        const current: OptimizationRequest = await this.currentRequest((await GemListUtil.toArraySync((await this.getOptimizationRequests()))), this.getRun());
        if (current != null){
            await CommandManager.executeCommand<any>(new DiscardRequest(current.getGemId()));
        }
    }

    /**
     * Leaving the page discards its request, unless it was handed over.
     */
    public async destroy() {
        if (!this.handedOver){
            await this.discardCurrent();
        }
        await super.destroy();
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public selectMostPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => this.setSelectedGoal(SuggestionLogic.MAX_PACKAGES);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public selectLeastEnergyHour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => this.setSelectedGoal(SuggestionLogic.MIN_ENERGY_HOUR);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public selectLeastEnergyPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => this.setSelectedGoal(SuggestionLogic.MIN_ENERGY_PACKAGE);
    }

    /**
     * 
     * @param {string} goal
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public goalInfoText(goal: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SuggestionLogic.goalInfo(goal);
    }

    /**
     * The parameters that are not fixed in the request: g and the machines, in this order.
     * @param {OptimizationRequest[]} requests
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async suggestionParameters(requests: Array<OptimizationRequest>, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const names: Array<string> = <any>([]);
        const request: OptimizationRequest = __regObsToDomainObj(await this.currentRequest(requests, run, __regObsToDomainObj, __regObsToStateVar));
        if (request == null){
            return names;
        }
        const fixed: boolean[] = [this.flag(request.isFixG(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMSortingLine01(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMVacuumGripper02(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMConveyorBelt01(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMVacuumGripper01(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMMultiProcessing01(), __regObsToDomainObj, __regObsToStateVar), this.flag(request.isFixMHighBay01(), __regObsToDomainObj, __regObsToStateVar)];
        for(let i: number = 0; i < fixed.length; i++) {{
            if (!fixed[i]){
                /* add */(names.push(SuggestionLogic.parameterName(i))>0);
            }
        };}
        return names;
    }

    /**
     * The value of the run.
     * @param {string} name
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public currentValueOf(name: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        const position: number = SuggestionLogic.positionOf(name);
        if (run == null || position < 0){
            return "-";
        }
        const values: number[] = [run.getVectorG(), run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(), run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(), run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()];
        return RunListLogic.decimals(values[position], 1);
    }

    /**
     * The value of the suggestion of the selected goal.
     * @param {string} name
     * @param {OptimizationRequest[]} requests
     * @param {SimulationRun} run
     * @param {string} goal
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async suggestedValueOf(name: string, requests: Array<OptimizationRequest>, run: SimulationRun, goal: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const position: number = SuggestionLogic.positionOf(name);
        const suggestion: Suggestion = __regObsToDomainObj(await this.suggestionOf(__regObsToDomainObj((await this.currentRequest(requests, run, __regObsToDomainObj, __regObsToStateVar))), goal, __regObsToDomainObj, __regObsToStateVar));
        if (suggestion == null || position < 0){
            return "-";
        }
        if (position === 0){
            return RunListLogic.decimals(suggestion.getPackageGenerationInterval(), 1);
        }
        const multipliers: Array<number> = (await GemListUtil.toArraySync(await suggestion.getMachinePowerMultipliersList()));
        return RunListLogic.decimals(/* get */multipliers[position - 1], 1);
    }

    /**
     * Opens the Simulation page with the form prefilled from the selected suggestion.
     * @param {OptimizationRequest[]} requests
     * @param {SimulationRun} run
     * @param {string} goal
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async useValues(requests: Array<OptimizationRequest>, run: SimulationRun, goal: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(run);
        return async (v) => {
            const suggestion: Suggestion = __regObsToDomainObj(await this.suggestionOf(__regObsToDomainObj((await this.currentRequest(requests, run, __regObsToDomainObj, __regObsToStateVar))), goal, __regObsToDomainObj, __regObsToStateVar));
            if (suggestion != null){
                this.handedOver = true;
                this._router.navigate(["gui", "SimulationFromSuggestion", "" + suggestion.getGemId()]);
            }
        };
    }

    /**
     * The browser holds a copy of the list, so a new request replaces it with a fresh list.
     * @param {OptimizationRequest} added
     */
    public async notifyOptimizationRequestAdded(added: OptimizationRequest) {
        const fresh: Array<OptimizationRequest> = <any>([]);
        const current: Array<OptimizationRequest> = (await GemListUtil.toArraySync(await this.getOptimizationRequests()));
        let known: boolean = false;
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            /* add */(fresh.push(/* get */current[i])>0);
            if (/* get */current[i].getGemId() === added.getGemId()){
                known = true;
            }
        };}
        if (!known){
            /* add */(fresh.push(added)>0);
        }
        this.setOptimizationRequests(fresh);
    }

    /**
     * 
     * @param {number} gemId
     */
    public async notifyOptimizationRequestDeleted(gemId: number) {
        const fresh: Array<OptimizationRequest> = <any>([]);
        const current: Array<OptimizationRequest> = (await GemListUtil.toArraySync(await this.getOptimizationRequests()));
        for(let i: number = 0; current != null && i < /* size */(<number>current.length); i++) {{
            if (/* get */current[i].getGemId() !== gemId){
                /* add */(fresh.push(/* get */current[i])>0);
            }
        };}
        this.setOptimizationRequests(fresh);
    }

    constructor() {
        super();
        this.barCharts = <any>(new Map());
        this.barKeys = <any>(new Map());
        if (this.lineChart === undefined) { this.lineChart = null; }
        this.lineKey = "";
        if (this.handedOver === undefined) { this.handedOver = false; }
    }
}
RunView["__class"] = "gui.RunView";
RunView["__interfaces"] = ["ftdt.FtdtObserver"];





import { SuggestionLogic } from './SuggestionLogic';


import { RunChartLogic } from './RunChartLogic';


import { RunListLogic } from './RunListLogic';

