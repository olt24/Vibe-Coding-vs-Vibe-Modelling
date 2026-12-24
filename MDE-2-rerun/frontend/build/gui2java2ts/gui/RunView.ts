/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { Goal } from 'ftdt/Goal';
import { MachineResult } from 'ftdt/MachineResult';
import { OptimizationRequest } from 'ftdt/OptimizationRequest';
import { OptimizationService } from 'ftdt/OptimizationService';
import { SimulationParameters } from 'ftdt/SimulationParameters';
import { SimulationRun } from 'ftdt/SimulationRun';
import { Suggestion } from 'ftdt/Suggestion';
import { GemBarChartData } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { Component } from '@angular/core';
import { RunViewTOP } from './RunViewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunViewComponent, config } from 'gui/RunViewComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class RunView extends RunViewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunView" + this.uniqueIdentifier);
    }

    /**
     * Machine names in the process order of SRS Table 1.2.
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (RunView.PROCESS_ORDER == null) { RunView.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return RunView.PROCESS_ORDER; }

    static MINUTE_CHART_LIMIT: number = 300;

    /**
     * The request of the suggestions on screen, 0 if there is none.
     */
    /*private*/ requestId: number;

    /*private*/ suggestions: Array<Suggestion>;

    /**
     * What was not kept fixed in that request.
     */
    /*private*/ freeParameters: Array<string>;

    /**
     * Counts what makes an answer still on its way out of date.
     */
    /*private*/ askings: number;

    /*private*/ left: boolean;

    /*private*/ barData: Map<string, GemBarChartData>;

    /*private*/ barKeys: Map<string, string>;

    /*private*/ lineData: GemLineChartData;

    /*private*/ lineKey: string;

    /**
     * 
     */
    public async initRun() {
        await this.forgetSuggestions();
        this.setSearched(false);
        let found: SimulationRun = null;
        if (this.gui_RunView_run_RoutingId != null){
            const wanted: number = this.gui_RunView_run_RoutingId;
            const loaded: (SimulationRun | null) = await FtdtManager.simulationRunOpt(wanted);
            if ((loaded != null)){
                found = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(loaded);
            }
        }
        this.setRunInternal(found);
        this.setSearched(true);
        await this.initSearched();
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {boolean} searched
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isMissing(run: SimulationRun, searched: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return searched && run == null;
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isFound(run: SimulationRun, 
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
    public isStillRunning(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return this.runningOf(run, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isFinished(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return !this.runningOf(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public runningOf(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return run.isRunning();
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTitle(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run.getName();
    }

    /**
     * The run's parameters of SRS Table 3.2.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getParameterLines(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        if (run == null){
            return <any>([]);
        }
        return (await GemListUtil.toArraySync(await this.parameterLinesOf(__regObsToDomainObj((await run.getParams())), __regObsToDomainObj, __regObsToStateVar)));
    }

    public async parameterLinesOf(parameters: SimulationParameters, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(parameters);
        const minutes: number = this.durationMinutesOf(parameters, __regObsToDomainObj, __regObsToStateVar);
        const lines: Array<string> = <any>([]);
        /* add */(lines.push("Simulated duration T: " + minutes + " min")>0);
        /* add */(lines.push("speedMultiplier s: " + parameters.getSpeedMultiplier())>0);
        /* add */(lines.push("packageGenerationInterval g: " + RunTexts.oneDecimal(parameters.getPackageGenerationInterval()) + " min")>0);
        let machine: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await parameters.getMachinePowerMultipliersList()));
            for(let index = 0; index < array.length; index++) {
                let multiplier = array[index];
                {
                    /* add */(lines.push("m " + RunView.PROCESS_ORDER_$LI$()[machine] + ": " + RunTexts.oneDecimal(multiplier))>0);
                    machine++;
                }
            }
        }
        return lines;
    }

    /**
     * The stored results of SRS Table 4.3, and the energy per package computed from them.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getResultLines(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        const lines: Array<string> = <any>([]);
        if (run == null){
            return lines;
        }
        /* add */(lines.push("expectedPackages: " + run.getExpectedPackages())>0);
        /* add */(lines.push("generatedPackages: " + run.getGeneratedPackages())>0);
        /* add */(lines.push("estimatedThroughput: " + run.getEstimatedThroughput() + " packages/h")>0);
        /* add */(lines.push("realThroughput: " + RunTexts.twoDecimals(run.getRealThroughput()) + " packages/h")>0);
        /* add */(lines.push("estimatedTimePerPackage: " + run.getEstimatedTimePerPackage() + " min")>0);
        /* add */(lines.push("realTimePerPackage: " + RunTexts.twoDecimals(run.getRealTimePerPackage()) + " min")>0);
        let perHour: string = "";
        let hour: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await run.getPackagesPerHourList()));
            for(let index = 0; index < array.length; index++) {
                let packages = array[index];
                {
                    perHour = perHour + (hour === 0 ? "" : ", ") + "h" + hour + ": " + packages;
                    hour++;
                }
            }
        }
        /* add */(lines.push("packagesPerHour: " + (hour === 0 ? "-" : perHour))>0);
        /* add */(lines.push("totalEnergy: " + RunTexts.twoDecimals(run.getTotalEnergy()) + " Wh")>0);
        const perPackage: number = run.getGeneratedPackages() === 0 ? 0 : run.getTotalEnergy() / run.getGeneratedPackages();
        /* add */(lines.push("energyPerPackage: " + RunTexts.twoDecimals(perPackage) + " Wh")>0);
        return lines;
    }

    /**
     * The results of the machines in process order.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineResult[]}
     */
    public async getMachineRows(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineResult>> {
        __regObsToDomainObj(run);
        const rows: Array<MachineResult> = <any>([]);
        if (run == null){
            return rows;
        }
        for(let index = 0; index < RunView.PROCESS_ORDER_$LI$().length; index++) {
            let machineName = RunView.PROCESS_ORDER_$LI$()[index];
            {
                for (let candidate of ((await GemListUtil.toArraySync(await run.getResultsList())))) {
                    __regObsToDomainObj(candidate);
                    {
                        if (this.isResultOf(candidate, machineName, __regObsToDomainObj, __regObsToStateVar)){
                            /* add */(rows.push(candidate)>0);
                        }
                    }
                }
            }
        }
        return rows;
    }

    public isResultOf(candidate: MachineResult, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(candidate);
        return machineName === candidate.getMachineName();
    }

    /**
     * 
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getMachineName(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return machine.getMachineName();
    }

    /**
     * 
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEnergyText(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return RunTexts.twoDecimals(machine.getEnergy());
    }

    /**
     * The machine's share of the energy of all six, in percent (ANA-5).
     * @param {SimulationRun} run
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getShareText(run: SimulationRun, machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        __regObsToDomainObj(machine);
        let sum: number = 0;
        for (let result of ((await GemListUtil.toArraySync(await run.getResultsList())))) {
            __regObsToDomainObj(result);
            {
                sum += this.energyOf(result, __regObsToDomainObj, __regObsToStateVar);
            }
        }
        return RunTexts.twoDecimals(sum === 0 ? 0 : this.energyOf(machine, __regObsToDomainObj, __regObsToStateVar) / sum * 100);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getPerPackageText(run: SimulationRun, machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        __regObsToDomainObj(machine);
        const packages: number = this.generatedOf(run, __regObsToDomainObj, __regObsToStateVar);
        return RunTexts.twoDecimals(packages === 0 ? 0 : this.energyOf(machine, __regObsToDomainObj, __regObsToStateVar) / packages);
    }

    /**
     * The machine or machines with the most overheating events, none if there were none (ANA-5).
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getMostOverheatedText(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        let most: number = 0;
        let names: string = "";
        for (let result of ((await GemListUtil.toArraySync(await this.getMachineRows(run, __regObsToDomainObj, __regObsToStateVar))))) {
            __regObsToDomainObj(result);
            {
                const events: number = this.overheatingsOf(result, __regObsToDomainObj, __regObsToStateVar);
                if (events > most){
                    most = events;
                    names = result.getMachineName();
                } else if (events === most && most > 0){
                    names = names + ", " + result.getMachineName();
                }
            }
        }
        return most === 0 ? "No machine overheated." : "Most overheating events: " + names + " (" + most + ")";
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async getOverheatingData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const values: Array<number> = <any>([]);
        for (let result of ((await GemListUtil.toArraySync(await this.getMachineRows(run, __regObsToDomainObj, __regObsToStateVar))))) {
            __regObsToDomainObj(result);
            {
                /* add */(values.push(<number>this.overheatingsOf(result, __regObsToDomainObj, __regObsToStateVar))>0);
            }
        }
        return await this.barsOf("overheating", run, "overheating events", (await GemListUtil.toArraySync((await this.machineLabels(__regObsToDomainObj, __regObsToStateVar)))), values, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async getPerHourData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const labels: Array<string> = <any>([]);
        const values: Array<number> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await run.getPackagesPerHourList()));
            for(let index = 0; index < array.length; index++) {
                let packages = array[index];
                {
                    /* add */(labels.push("h" + /* size */(<number>values.length))>0);
                    /* add */(values.push(<number>packages)>0);
                }
            }
        }
        return await this.barsOf("perHour", run, "packages", labels, values, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async getThroughputData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const estimated: number = run.getEstimatedThroughput();
        const real: number = run.getRealThroughput();
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("estimated " + estimated)>0);
        /* add */(labels.push("real " + RunTexts.twoDecimals(real))>0);
        return await this.barsOf("throughput", run, "packages/h", labels, (await GemListUtil.toArraySync((await this.pair(estimated, real, __regObsToDomainObj, __regObsToStateVar)))), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async getPackageTimeData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const estimated: number = run.getEstimatedTimePerPackage();
        const real: number = run.getRealTimePerPackage();
        const labels: Array<string> = <any>([]);
        /* add */(labels.push("estimated " + estimated + " min")>0);
        /* add */(labels.push("real " + RunTexts.twoDecimals(real) + " min")>0);
        return await this.barsOf("packageTime", run, "min", labels, (await GemListUtil.toArraySync((await this.pair(estimated, real, __regObsToDomainObj, __regObsToStateVar)))), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemBarChartData}
     */
    public async getEnergyMachineData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        const values: Array<number> = <any>([]);
        for (let result of ((await GemListUtil.toArraySync(await this.getMachineRows(run, __regObsToDomainObj, __regObsToStateVar))))) {
            __regObsToDomainObj(result);
            {
                /* add */(values.push(this.energyOf(result, __regObsToDomainObj, __regObsToStateVar))>0);
            }
        }
        return await this.barsOf("energyMachine", run, "Wh", (await GemListUtil.toArraySync((await this.machineLabels(__regObsToDomainObj, __regObsToStateVar)))), values, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemLineChartData}
     */
    public async getEnergyTimeData(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        __regObsToDomainObj(run);
        const byMinute: boolean = this.durationMinutesOf(__regObsToDomainObj((await run.getParams())), __regObsToDomainObj, __regObsToStateVar) <= RunView.MINUTE_CHART_LIMIT;
        const size: number = byMinute ? /* size */(<number>(await GemListUtil.toArraySync((await run.getEnergySeriesMinutesList()))).length) : /* size */(<number>(await GemListUtil.toArraySync((await run.getEnergySeriesList()))).length);
        const key: string = run.getGemId() + ":" + byMinute + ":" + size;
        if (!(key === this.lineKey)){
            const labels: Array<string> = <any>([]);
            const values: Array<number> = <any>([]);
            {
                let array = byMinute ? (await GemListUtil.toArraySync(await run.getEnergySeriesMinutesList())) : (await GemListUtil.toArraySync(await run.getEnergySeriesList()));
                for(let index = 0; index < array.length; index++) {
                    let energy = array[index];
                    {
                        /* add */(labels.push(/* size */(<number>values.length) + (byMinute ? " min" : " h"))>0);
                        /* add */(values.push(energy)>0);
                    }
                }
            }
            this.lineData = await RunCharts.line(byMinute ? "total energy per minute (Wh)" : "total energy per hour (Wh)", labels, values);
            this.lineKey = key;
        }
        return this.lineData;
    }

    /**
     * Asks for suggestions with what is ticked to be kept fixed.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async requestSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => {
            const run: SimulationRun = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
            if (run == null){
                return;
            }
            await this.forgetSuggestions();
            const asked: number = this.askings;
            const free: Array<string> = <any>([]);
            if (!__regObsToStateVar(this.isFixG(__regObsToDomainObj, __regObsToStateVar), "_fixG")){
                /* add */(free.push("g")>0);
            }
            if (!__regObsToStateVar(this.isFixSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_fixSortingLine01")){
                /* add */(free.push("SortingLine01")>0);
            }
            if (!__regObsToStateVar(this.isFixVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper02")){
                /* add */(free.push("VacuumGripper02")>0);
            }
            if (!__regObsToStateVar(this.isFixConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_fixConveyorBelt01")){
                /* add */(free.push("ConveyorBelt01")>0);
            }
            if (!__regObsToStateVar(this.isFixVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper01")){
                /* add */(free.push("VacuumGripper01")>0);
            }
            if (!__regObsToStateVar(this.isFixMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_fixMultiProcessing01")){
                /* add */(free.push("MultiProcessing01")>0);
            }
            if (!__regObsToStateVar(this.isFixHighBay01(__regObsToDomainObj, __regObsToStateVar), "_fixHighBay01")){
                /* add */(free.push("HighBay01")>0);
            }
            const id: number = (await OptimizationService.executeRequestSuggestions(run.getGemId(), __regObsToStateVar(this.isFixG(__regObsToDomainObj, __regObsToStateVar), "_fixG"), __regObsToStateVar(this.isFixSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_fixSortingLine01"), __regObsToStateVar(this.isFixVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper02"), __regObsToStateVar(this.isFixConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_fixConveyorBelt01"), __regObsToStateVar(this.isFixVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper01"), __regObsToStateVar(this.isFixMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_fixMultiProcessing01"), __regObsToStateVar(this.isFixHighBay01(__regObsToDomainObj, __regObsToStateVar), "_fixHighBay01"))).get();
            if (id <= 0){
                return;
            }
            if (this.left || asked !== this.askings){
                await OptimizationService.executeDiscardRequest(id);
                return;
            }
            this.requestId = id;
            const loaded: Array<Suggestion> = <any>([]);
            const request: (OptimizationRequest | null) = await FtdtManager.optimizationRequestOpt(id);
            if ((request != null)){
                for (let suggestion of ((await GemListUtil.toArraySync(await ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(request).getSuggestionsList())))) {
                    __regObsToDomainObj(suggestion);
                    {
                        /* add */(loaded.push(suggestion)>0);
                    }
                }
            }
            this.suggestions = loaded;
            this.freeParameters = free;
            this.setSuggestionLoads(__regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads") + 1);
        };
    }

    /**
     * Discards the request of this view, and any that is still on its way.
     * @private
     */
    /*private*/ async forgetSuggestions() {
        this.askings++;
        if (this.requestId > 0){
            await OptimizationService.executeDiscardRequest(this.requestId);
            this.requestId = 0;
            this.suggestions = <any>([]);
            this.freeParameters = <any>([]);
            this.setSuggestionLoads(this.getSuggestionLoads() + 1);
        }
    }

    /**
     * 
     */
    public async destroy() {
        this.left = true;
        await this.forgetSuggestions();
        await super.destroy();
    }

    /**
     * 
     * @param {number} suggestionLoads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasSuggestions(suggestionLoads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return /* size */(<number>this.suggestions.length) > 0;
    }

    /**
     * 
     * @param {number} suggestionLoads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasFreeParameters(suggestionLoads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return /* size */(<number>this.freeParameters.length) > 0;
    }

    /**
     * 
     * @param {number} suggestionLoads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isEverythingFixed(suggestionLoads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return /* size */(<number>this.freeParameters.length) === 0;
    }

    /**
     * 
     * @param {number} suggestionLoads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public getFreeParameters(suggestionLoads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.freeParameters;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showMostPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => this.setShownGoal(0);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showLeastEnergy(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => this.setShownGoal(1);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showLeastEnergyPerPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => this.setShownGoal(2);
    }

    /**
     * 
     * @param {number} shownGoal
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getGoalText(shownGoal: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (shownGoal === 1){
            return "Suggestion for the least energy per hour";
        }
        return shownGoal === 2 ? "Suggestion for the least energy per package" : "Suggestion for the most packages per hour";
    }

    /**
     * The run's value of g or of a machine's multiplier.
     * @param {SimulationRun} run
     * @param {string} free
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getCurrentText(run: SimulationRun, free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunTexts.oneDecimal(this.currentOf(run, free, __regObsToDomainObj, __regObsToStateVar));
    }

    public currentOf(run: SimulationRun, parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(run);
        if (parameter === ("g")){
            return run.getVectorG();
        }
        if (parameter === ("SortingLine01")){
            return run.getVectorMSortingLine01();
        }
        if (parameter === ("VacuumGripper02")){
            return run.getVectorMVacuumGripper02();
        }
        if (parameter === ("ConveyorBelt01")){
            return run.getVectorMConveyorBelt01();
        }
        if (parameter === ("VacuumGripper01")){
            return run.getVectorMVacuumGripper01();
        }
        if (parameter === ("MultiProcessing01")){
            return run.getVectorMMultiProcessing01();
        }
        return run.getVectorMHighBay01();
    }

    /**
     * 
     * @param {number} shownGoal
     * @param {number} suggestionLoads
     * @param {string} free
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSuggestedText(shownGoal: number, suggestionLoads: number, free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const shown: Suggestion = __regObsToDomainObj(await this.suggestionFor(shownGoal, __regObsToDomainObj, __regObsToStateVar));
        return shown == null ? "" : RunTexts.oneDecimal((await this.suggestedOf(shown, free, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async suggestedOf(suggestion: Suggestion, parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number> {
        __regObsToDomainObj(suggestion);
        if (parameter === ("g")){
            return suggestion.getPackageGenerationInterval();
        }
        const multipliers: Array<number> = (await GemListUtil.toArraySync(await this.multipliersOf(suggestion, __regObsToDomainObj, __regObsToStateVar)));
        for(let machine: number = 0; machine < RunView.PROCESS_ORDER_$LI$().length; machine++) {{
            if (RunView.PROCESS_ORDER_$LI$()[machine] === parameter){
                return /* get */multipliers[machine];
            }
        };}
        return 0;
    }

    /*private*/ async multipliersOf(suggestion: Suggestion, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        __regObsToDomainObj(suggestion);
        const multipliers: Array<number> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await suggestion.getMachinePowerMultipliersList()));
            for(let index = 0; index < array.length; index++) {
                let multiplier = array[index];
                {
                    /* add */(multipliers.push(multiplier)>0);
                }
            }
        }
        return multipliers;
    }

    /*private*/ async suggestionFor(shownGoal: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Suggestion> {
        const goal: Goal = shownGoal === 1 ? Goal.MIN_ENERGY_PER_HOUR : shownGoal === 2 ? Goal.MIN_ENERGY_PER_PACKAGE : Goal.MAX_PACKAGES_PER_HOUR;
        for (let candidate of this.suggestions) {
            __regObsToDomainObj(candidate);
            {
                if (candidate.getGoal() === goal){
                    return candidate;
                }
            }
        }
        return null;
    }

    /**
     * Opens the simulation page with the shown suggestion filled in (OPT-5).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async useValues(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => {
            const shown: Suggestion = __regObsToDomainObj(await this.suggestionFor(__regObsToStateVar(this.getShownGoal(__regObsToDomainObj, __regObsToStateVar), "_shownGoal"), __regObsToDomainObj, __regObsToStateVar));
            if (shown == null){
                return;
            }
            const entries: Array<string> = <any>([]);
            /* add */(entries.push("" + shown.getSimulationDays())>0);
            /* add */(entries.push("" + shown.getSimulationHours())>0);
            /* add */(entries.push("" + shown.getSimulationMinutes())>0);
            /* add */(entries.push("" + shown.getSpeedMultiplier())>0);
            /* add */(entries.push(RunTexts.oneDecimal(shown.getPackageGenerationInterval()))>0);
            {
                let array = (await GemListUtil.toArraySync(await this.multipliersOf(shown, __regObsToDomainObj, __regObsToStateVar)));
                for(let index = 0; index < array.length; index++) {
                    let multiplier = array[index];
                    {
                        /* add */(entries.push(RunTexts.oneDecimal(multiplier))>0);
                    }
                }
            }
            SuggestionPrefill.offer(entries);
            this._router.navigate(["gui", "Simulation"]);
        };
    }

    /*private*/ async barsOf(chart: string, run: SimulationRun, series: string, labels: Array<string>, values: Array<number>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(run);
        let key: string = "" + run.getGemId();
        for(let i: number = 0; i < /* size */(<number>values.length); i++) {{
            key = key + ":" + /* get */labels[i] + "=" + /* get */values[i];
        };}
        if (!(key === /* get */this.barKeys.get(chart))){
            /* put */this.barKeys.set(chart, key);
            /* put */this.barData.set(chart, (await RunCharts.bars(series, labels, values)));
        }
        return /* get */this.barData.get(chart);
    }

    /*private*/ async machineLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const labels: Array<string> = <any>([]);
        for(let index = 0; index < RunView.PROCESS_ORDER_$LI$().length; index++) {
            let machineName = RunView.PROCESS_ORDER_$LI$()[index];
            {
                /* add */(labels.push(machineName)>0);
            }
        }
        return labels;
    }

    /*private*/ async pair(first: number, second: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        const values: Array<number> = <any>([]);
        /* add */(values.push(first)>0);
        /* add */(values.push(second)>0);
        return values;
    }

    public energyOf(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(machine);
        return machine.getEnergy();
    }

    public overheatingsOf(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(machine);
        return machine.getOverheatingCounter();
    }

    public generatedOf(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(run);
        return run.getGeneratedPackages();
    }

    public durationMinutesOf(parameters: SimulationParameters, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(parameters);
        return parameters.getSimulationDays() * 1440 + parameters.getSimulationHours() * 60 + parameters.getSimulationMinutes();
    }

    /**
     * 
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getOverheatingText(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return "" + machine.getOverheatingCounter();
    }

    /**
     * 
     * @param {MachineResult} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStepsText(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return "" + machine.getProcessedSteps();
    }

    constructor() {
        super();
        this.requestId = 0;
        this.suggestions = <any>([]);
        this.freeParameters = <any>([]);
        this.askings = 0;
        this.left = false;
        this.barData = <any>(new Map());
        this.barKeys = <any>(new Map());
        if (this.lineData === undefined) { this.lineData = null; }
        this.lineKey = "";
    }
}
RunView["__class"] = "gui.RunView";




import { SuggestionPrefill } from './SuggestionPrefill';


import { RunCharts } from './RunCharts';


import { RunTexts } from './RunTexts';

