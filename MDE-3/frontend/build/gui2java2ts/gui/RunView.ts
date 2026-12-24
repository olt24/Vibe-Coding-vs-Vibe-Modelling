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
import { GemBarChartDataBuilder } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartDataBuilder } from '@umlp/charts';
import { GemLineChartEntry } from '@umlp/charts';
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

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The results page of one run (SRS ANA-3). The generated initialisation of the run page
 * parameter would fail while the page starts if the id of the route does not exist; this class
 * replaces it, loads the run with the optional lookup and remembers whether it was found. The
 * parameter object and the six machine results are loaded once, asynchronously, into fields; the
 * figures are then read from these objects, so they stay current if the run is still running.
 * @class
 * @extends RunViewTOP
 */
export class RunView extends RunViewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunView" + this.uniqueIdentifier);
    }

    /*private*/ runFound: boolean;

    /*private*/ parameters: SimulationParameters;

    /*private*/ machineResults: Array<MachineResult>;

    /**
     * Replaces the generated initialisation of the run: an unknown id is not an error.
     */
    async initRun() {
        this.runFound = false;
        if (this._runSetExternally){
            await this.loadChildren(this.getRun());
            this.runFound = true;
            await this.initKeepG();
            return;
        }
        const id: number = this.gui_RunView_run_RoutingId;
        if (id != null){
            const found: (SimulationRun | null) = await FtdtManager.simulationRunOpt(id);
            if ((found != null)){
                const run: SimulationRun = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(found);
                this.setRunInternal(run);
                await this.loadChildren(run);
                this.runFound = true;
                await this.initKeepG();
                return;
            }
        }
        this.setRunInternal((await FtdtManager.simulationRunBuilder()));
        await this.initKeepG();
    }

    /**
     * Loads the parameters and the six machine results of a run, results in process order.
     * @param {SimulationRun} run
     * @private
     */
    /*private*/ async loadChildren(run: SimulationRun) {
        this.parameters = await run.getParams();
        const loaded: Array<MachineResult> = <any>([]);
        const results: Array<MachineResult> = (await GemListUtil.toArraySync(await run.getResultsList()));
        for(let i: number = 0; i < /* size */(<number>results.length); i++) {{
            const candidate: MachineResult = /* get */results[i];
            let at: number = 0;
            while((at < /* size */(<number>loaded.length) && RunFormat.machineIndex(/* get */loaded[at].getMachineName()) <= RunFormat.machineIndex(candidate.getMachineName()))) {{
                at++;
            }};
            /* add */loaded.splice(at, 0, candidate);
        };}
        this.machineResults = loaded;
        await this.buildCharts(run);
    }

    static BLUE: string = "#00549f";

    static GREEN: string = "#57ab27";

    static RED: string = "#cc071e";

    /*private*/ overheatingData: GemBarChartData;

    /*private*/ packagesPerHourData: GemBarChartData;

    /*private*/ throughputData: GemBarChartData;

    /*private*/ timePerPackageData: GemBarChartData;

    /*private*/ machineEnergyData: GemBarChartData;

    /*private*/ energyData: GemLineChartData;

    /*private*/ machineNames: Array<string>;

    /*private*/ tableRows: Array<Array<string>>;

    /*private*/ mostOverheatingText: string;

    /*private*/ energyTitle: string;

    /**
     * Builds the chart data and the table texts once from the loaded results; the getters return
     * the same objects afterwards, because the chart components redraw at every new data object.
     * @param {SimulationRun} run
     * @private
     */
    /*private*/ async buildCharts(run: SimulationRun) {
        const names: Array<string> = <any>([]);
        const energies: Array<number> = <any>([]);
        const counters: Array<number> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>this.machineResults.length); i++) {{
            const r: MachineResult = /* get */this.machineResults[i];
            /* add */(names.push(r.getMachineName())>0);
            /* add */(energies.push(r.getEnergy())>0);
            /* add */(counters.push(r.getOverheatingCounter())>0);
        };}
        this.machineNames = names;
        this.overheatingData = await RunChartData.barChart("Overheating events", names, (await GemListUtil.toArraySync((await RunChartData.doubles(counters)))), RunView.RED);
        this.machineEnergyData = await RunChartData.barChart("Energy (Wh)", names, energies, RunView.BLUE);
        const perHour: Array<number> = <any>([]);
        const storedPerHour: Array<number> = (await GemListUtil.toArraySync(await run.getPackagesPerHourList()));
        for(let i: number = 0; i < /* size */(<number>storedPerHour.length); i++) {{
            /* add */(perHour.push(/* get */storedPerHour[i])>0);
        };}
        this.packagesPerHourData = await RunChartData.barChart("Packages", (await GemListUtil.toArraySync((await RunCharts.hourLabels(/* size */(<number>perHour.length))))), (await GemListUtil.toArraySync((await RunChartData.doubles(perHour)))), RunView.GREEN);
        const pair: Array<string> = <any>([]);
        /* add */(pair.push("Estimated")>0);
        /* add */(pair.push("Real")>0);
        const throughput: Array<number> = <any>([]);
        /* add */(throughput.push(<number>run.getEstimatedThroughput())>0);
        /* add */(throughput.push(run.getRealThroughput())>0);
        this.throughputData = await RunChartData.barChart("Packages per hour", pair, throughput, RunView.BLUE);
        const time: Array<number> = <any>([]);
        /* add */(time.push(<number>run.getEstimatedTimePerPackage())>0);
        /* add */(time.push(run.getRealTimePerPackage())>0);
        this.timePerPackageData = await RunChartData.barChart("Minutes per package", pair, time, RunView.BLUE);
        let minutes: number = 0;
        if (this.parameters != null){
            minutes = (n => n<0?Math.ceil(n):Math.floor(n))(<number>this.parameters.getSimulationDays()) * 1440 + (n => n<0?Math.ceil(n):Math.floor(n))(<number>this.parameters.getSimulationHours()) * 60 + this.parameters.getSimulationMinutes();
        }
        const series: Array<number> = <any>([]);
        const storedSeries: Array<number> = (await GemListUtil.toArraySync(await run.getEnergySeriesList()));
        for(let i: number = 0; i < /* size */(<number>storedSeries.length); i++) {{
            /* add */(series.push(/* get */storedSeries[i])>0);
        };}
        const line: GemLineChartEntryBuilder = new GemLineChartEntryBuilder().label("Energy (Wh)").data(series).borderColor(RunView.BLUE).backgroundColor(RunView.BLUE).pointBackgroundColor(RunView.BLUE);
        const lines: Array<GemLineChartEntry> = <any>([]);
        /* add */(lines.push(line)>0);
        this.energyData = new GemLineChartDataBuilder().entries(lines).labels((await GemListUtil.toArraySync((await RunCharts.energyLabels(/* size */(<number>series.length))))));
        this.energyTitle = RunCharts.energyTitle(minutes);
        const shares: Array<number> = (await GemListUtil.toArraySync(await RunCharts.shares(energies)));
        const rows: Array<Array<string>> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>names.length); i++) {{
            /* add */(rows.push((await GemListUtil.toArraySync((await RunCharts.tableRow(/* get */names[i], /* get */energies[i], /* get */shares[i], RunCharts.energyPerPackage(/* get */energies[i], run.getGeneratedPackages()), /* get */counters[i])))))>0);
        };}
        this.tableRows = rows;
        this.mostOverheatingText = await RunCharts.mostOverheatingText(names, counters);
    }

    public computeOverheatingData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.overheatingData;
    }

    public computePackagesPerHourData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.packagesPerHourData;
    }

    public computeThroughputData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.throughputData;
    }

    public computeTimePerPackageData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.timePerPackageData;
    }

    public computeMachineEnergyData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.machineEnergyData;
    }

    public computeEnergyData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemLineChartData {
        return this.energyData;
    }

    public getEnergyChartTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.energyTitle;
    }

    public async getTableHeaderCells(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunCharts.tableHeader()));
    }

    /**
     * The machine names in process order, one table row each.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public getTableMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.machineNames;
    }

    /**
     * The text of one cell: column 0 machine, 1 energy, 2 share, 3 energy per package, 4 events.
     * @param {string} machine
     * @param {number} column
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getTableCell(machine: string, column: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        for(let i: number = 0; i < /* size */(<number>this.machineNames.length); i++) {{
            if (/* get */this.machineNames[i] === machine){
                return /* get */(await GemListUtil.toArraySync(/* get */this.tableRows[i]))[column];
            }
        };}
        return "";
    }

    public getMostOverheatingText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.mostOverheatingText;
    }

    /**
     * The request of this page (0 if none), the flags it was made with and its suggestions.
     */
    /*private*/ requestId: number;

    /*private*/ requested: boolean;

    /*private*/ requestFailed: boolean;

    /*private*/ handedOver: boolean;

    /*private*/ shownFixG: boolean;

    /*private*/ shownFixM: boolean[];

    /*private*/ suggestions: Array<Suggestion>;

    /*private*/ goalIndex: number;

    /*private*/ suggestionRows: Array<Array<string>>;

    /*private*/ lastRoute: string;

    /*private*/ stateCounter: number;

    /**
     * Click handler of "Suggest parameters".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async requestSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            await this.runRequest();
        };
    }

    /**
     * Replaces the request of this page by a new one: the old request is discarded, the command is
     * sent with the checked flags and the new request of this run is read with its suggestions.
     */
    public async runRequest() {
        if (!this.runFound){
            return;
        }
        await this.discardCurrent();
        const fixG: boolean = SuggestionRules.isTrue(this.isKeepG());
        const fixM: boolean[] = [SuggestionRules.isTrue(this.isKeepSortingLine01()), SuggestionRules.isTrue(this.isKeepVacuumGripper02()), SuggestionRules.isTrue(this.isKeepConveyorBelt01()), SuggestionRules.isTrue(this.isKeepVacuumGripper01()), SuggestionRules.isTrue(this.isKeepMultiProcessing01()), SuggestionRules.isTrue(this.isKeepHighBay01())];
        const runId: number = this.getRun().getGemId();
        this.requested = true;
        this.requestFailed = false;
        this.touchSuggestions();
        const service: OptimizationService = this.getOptimizationService();
        const before: number = service == null ? 0 : service.getLastRequestId();
        await OptimizationService.executeRequestSuggestions(runId, fixG, fixM[0], fixM[1], fixM[2], fixM[3], fixM[4], fixM[5]);
        await this.loadRequest(runId, fixG, fixM, before);
    }

    /**
     * Waits a moment: a request created by the command can reach the list of the client a little
     * after the command has answered. Native TypeScript in the browser, nothing on the JVM, where
     * everything has happened when the command returns.
     * @param {number} millis
     */
    public async pause(millis: number) {
        await new Promise<void>(resolve => setTimeout(resolve, millis));
    }

    /**
     * Finds the request that the command created and loads its three suggestions in goal order.
     * The singleton names the newest request; a list of requests that the client loaded before
     * would not show it, so no list is used. The value changes a moment after the command has
     * answered, so the page waits for it to differ from the value before the command.
     * @param {number} runId
     * @param {boolean} fixG
     * @param {boolean[]} fixM
     * @param {number} before
     * @private
     */
    /*private*/ async loadRequest(runId: number, fixG: boolean, fixM: boolean[], before: number) {
        let found: OptimizationRequest = null;
        const service: OptimizationService = this.getOptimizationService();
        for(let attempt: number = 0; attempt < 20 && found == null && service != null; attempt++) {{
            if (attempt > 0){
                await this.pause(250);
            }
            const id: number = service.getLastRequestId();
            if (id !== before && id !== 0){
                const candidate: (OptimizationRequest | null) = await FtdtManager.optimizationRequestOpt(id);
                if ((candidate != null) && ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(candidate).getRunId() === runId){
                    found = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(candidate);
                }
            }
        };}
        if (found == null){
            this.requestFailed = true;
            this.touchSuggestions();
            return;
        }
        const own: Array<Suggestion> = <any>([]);
        const stored: Array<Suggestion> = (await GemListUtil.toArraySync(await found.getSuggestionsList()));
        for(let i: number = 0; i < /* size */(<number>stored.length); i++) {{
            /* add */(own.push(/* get */stored[i])>0);
        };}
        const order: Goal[] = [Goal.MAX_PACKAGES_PER_HOUR, Goal.MIN_ENERGY_PER_HOUR, Goal.MIN_ENERGY_PER_PACKAGE];
        const ordered: Array<Suggestion> = <any>([]);
        for(let g: number = 0; g < order.length; g++) {{
            for(let i: number = 0; i < /* size */(<number>own.length); i++) {{
                if (/* get */own[i].getGoal() === order[g]){
                    /* add */(ordered.push(/* get */own[i])>0);
                }
            };}
        };}
        this.requestId = found.getGemId();
        if (/* size */(<number>ordered.length) !== SuggestionRules.goalCount()){
            this.requestFailed = true;
            this.touchSuggestions();
            return;
        }
        this.shownFixG = fixG;
        this.shownFixM = fixM;
        this.goalIndex = 0;
        this.suggestions = ordered;
        await this.rebuildSuggestionRows();
    }

    /**
     * Deletes the request of this page, if any, and forgets its suggestions.
     * @private
     */
    /*private*/ async discardCurrent() {
        const id: number = this.requestId;
        this.requestId = 0;
        this.suggestions = <any>([]);
        this.suggestionRows = <any>([]);
        this.goalIndex = 0;
        this.touchSuggestions();
        if (id !== 0){
            await OptimizationService.executeDiscardRequest(id);
        }
    }

    /**
     * The page deletes its request when it is left, unless the values were handed over.
     */
    public async destroy() {
        if (this.requestId !== 0 && !this.handedOver){
            await this.discardCurrent();
        }
        await super.destroy();
    }

    /**
     * The rows of the shown goal, from the values loaded with the suggestion.
     * @private
     */
    /*private*/ async rebuildSuggestionRows() {
        if (/* size */(<number>this.suggestions.length) === 0 || this.parameters == null){
            this.suggestionRows = <any>([]);
            this.touchSuggestions();
            return;
        }
        const s: Suggestion = /* get */this.suggestions[this.goalIndex];
        this.suggestionRows = (await GemListUtil.toArraySync(await SuggestionRules.rows(this.shownFixG, this.shownFixM, this.parameters.getPackageGenerationInterval(), (await GemListUtil.toArraySync((await this.parameters.getMachinePowerMultipliersList()))), s.getPackageGenerationInterval(), (await GemListUtil.toArraySync((await s.getMachinePowerMultipliersList()))))));
        this.touchSuggestions();
    }

    /**
     * Tells the page that the state of the suggestions changed. The fields of this class are not
     * observed by the generated page, but the page parameter suggestionState is: the getters below
     * read it, and a new value makes the page ask them again.
     * @private
     */
    /*private*/ touchSuggestions() {
        this.stateCounter = this.stateCounter + 1;
        this.setSuggestionState(/* valueOf */String(this.stateCounter).toString());
    }

    /**
     * Switches the shown suggestion; nothing is computed or stored.
     * @param {number} index
     * @private
     */
    /*private*/ async showGoal(index: number) {
        if (index >= 0 && index < /* size */(<number>this.suggestions.length)){
            this.goalIndex = index;
            await this.rebuildSuggestionRows();
        }
    }

    public async chooseGoal0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            await this.showGoal(0);
        };
    }

    public async chooseGoal1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            await this.showGoal(1);
        };
    }

    public async chooseGoal2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            await this.showGoal(2);
        };
    }

    public hasSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
        return /* size */(<number>this.suggestions.length) === SuggestionRules.goalCount();
    }

    public getSuggestStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
        if (this.requestFailed){
            return "The suggestions could not be created.";
        }
        if (this.hasSuggestions(__regObsToDomainObj, __regObsToStateVar)){
            return "Suggestions for this run:";
        }
        return this.requested ? "Waiting for the suggestions ..." : "No suggestions yet.";
    }

    public getGoalText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
        return "Goal: " + SuggestionRules.goalLabel(this.goalIndex);
    }

    public getSelectedGoal(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.goalIndex;
    }

    public async getSuggestionHeadCells(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await SuggestionRules.header()));
    }

    /**
     * The names of the parameters in the table, one row each.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getSuggestionParameters(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
        const names: Array<string> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>this.suggestionRows.length); i++) {{
            /* add */(names.push(/* get */(await GemListUtil.toArraySync(/* get */this.suggestionRows[i]))[0])>0);
        };}
        return names;
    }

    /**
     * The text of one cell: column 0 name, 1 current value, 2 suggested value.
     * @param {string} name
     * @param {number} column
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSuggestionCell(name: string, column: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
        for(let i: number = 0; i < /* size */(<number>this.suggestionRows.length); i++) {{
            if (/* get */(await GemListUtil.toArraySync(/* get */this.suggestionRows[i]))[0] === name){
                return /* get */(await GemListUtil.toArraySync(/* get */this.suggestionRows[i]))[column];
            }
        };}
        return "";
    }

    /**
     * The suggestion that is shown, or null.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Suggestion}
     */
    public async findShownSuggestion(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Suggestion> {
        return /* size */(<number>this.suggestions.length) === 0 ? null : __regObsToDomainObj(/* get */this.suggestions[this.goalIndex]);
    }

    /**
     * Click handler of "Use these values": opens the Simulation page with the shown suggestion.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async useValues(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            const s: Suggestion = __regObsToDomainObj(await this.findShownSuggestion(__regObsToDomainObj, __regObsToStateVar));
            if (s != null){
                this.handedOver = true;
                this.navigateTo("/gui/SimulationFromSuggestion/" + s.getGemId());
            }
        };
    }

    /**
     * Navigates to a route of the app. The generated page has an Angular router that Java code
     * cannot reach, so the browser version is native TypeScript; on the JVM the route is only kept.
     * @param {string} route
     */
    public navigateTo(route: string) {
        this._router.navigate([route]);
    }

    /**
     * The route navigated to last (for the JVM tests).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLastRoute(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.lastRoute;
    }

    /**
     * The ID of the request of this page, 0 if none (for the JVM tests).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     */
    public getRequestId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.requestId;
    }

    public isRunFound(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.runFound;
    }

    public isStillRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const running: boolean = this.runFound ? __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).isRunning() : null;
        return running != null && running;
    }

    public getTitleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.runFound ? __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getName() : "Run";
    }

    public getStartText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Started: " + RunFormat.startText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getTimeCreated());
    }

    public getDurationText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const ms: number = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getDuration();
        return "Real duration: " + RunFormat.durationText(ms == null ? 0 : ms);
    }

    public async getParameterLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (!this.runFound || this.parameters == null){
            return <any>([]);
        }
        const minutes: number = (n => n<0?Math.ceil(n):Math.floor(n))(<number>this.parameters.getSimulationDays()) * 1440 + (n => n<0?Math.ceil(n):Math.floor(n))(<number>this.parameters.getSimulationHours()) * 60 + this.parameters.getSimulationMinutes();
        return (await GemListUtil.toArraySync(await RunFormat.parameterLines(minutes, this.parameters.getSpeedMultiplier(), this.parameters.getPackageGenerationInterval(), (await GemListUtil.toArraySync((await this.parameters.getMachinePowerMultipliersList()))))));
    }

    public async getResultLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (!this.runFound){
            return <any>([]);
        }
        const run: SimulationRun = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
        return (await GemListUtil.toArraySync(await RunFormat.resultLines(run.getExpectedPackages(), run.getGeneratedPackages(), run.getEstimatedThroughput(), run.getRealThroughput(), run.getEstimatedTimePerPackage(), run.getRealTimePerPackage(), (await GemListUtil.toArraySync((await run.getPackagesPerHourList()))), run.getTotalEnergy())));
    }

    /**
     * One line per machine in process order: energy, overheating counter, processed steps.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getMachineLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const lines: Array<string> = <any>([]);
        for(let i: number = 0; i < /* size */(<number>this.machineResults.length); i++) {{
            const r: MachineResult = __regObsToDomainObj(/* get */this.machineResults[i]);
            /* add */(lines.push(RunFormat.machineLine(r.getMachineName(), r.getEnergy(), r.getOverheatingCounter(), r.getProcessedSteps()))>0);
        };}
        return lines;
    }

    public getNoteText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunFormat.unavailableNote();
    }

    constructor() {
        super();
        if (this.runFound === undefined) { this.runFound = false; }
        if (this.parameters === undefined) { this.parameters = null; }
        this.machineResults = <any>([]);
        this.overheatingData = new GemBarChartDataBuilder();
        this.packagesPerHourData = new GemBarChartDataBuilder();
        this.throughputData = new GemBarChartDataBuilder();
        this.timePerPackageData = new GemBarChartDataBuilder();
        this.machineEnergyData = new GemBarChartDataBuilder();
        this.energyData = new GemLineChartDataBuilder();
        this.machineNames = <any>([]);
        this.tableRows = <any>([]);
        this.mostOverheatingText = "";
        this.energyTitle = "";
        this.requestId = 0;
        this.requested = false;
        this.requestFailed = false;
        this.handedOver = false;
        this.shownFixG = false;
        this.shownFixM = [false, false, false, false, false, false];
        this.suggestions = <any>([]);
        this.goalIndex = 0;
        this.suggestionRows = <any>([]);
        this.lastRoute = "";
        this.stateCounter = 0;
    }
}
RunView["__class"] = "gui.RunView";




import { SuggestionRules } from './SuggestionRules';


import { RunCharts } from './RunCharts';


import { RunChartData } from './RunChartData';


import { RunFormat } from './RunFormat';

