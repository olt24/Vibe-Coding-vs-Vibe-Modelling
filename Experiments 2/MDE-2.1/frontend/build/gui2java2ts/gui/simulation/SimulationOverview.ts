/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { DtpsManager } from 'dtps/DtpsManager';
import { SimulationAllObserver } from 'dtps/SimulationAllObserver';
import { SimulationService } from 'dtps/SimulationService';
import { ImportedConfig } from '../logic/ImportedConfig';
import { JsonFlat } from '../logic/JsonFlat';
import { SimulationConfigFile } from '../logic/SimulationConfigFile';
import { RunEstimate } from '../logic/RunEstimate';
import { SimulationForm } from '../logic/SimulationForm';
import { SimulationList } from '../logic/SimulationList';
import { Option } from '@umlp/input';
import { SimulationOverviewTOP } from './SimulationOverviewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationOverviewComponent, config } from 'gui/simulation/SimulationOverviewComponent';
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
 * The new-run form and the list of runs. The form's state is page parameters; the checks, the
 * texts, the filter and the sort are in {@code gui.logic}.
 * @class
 * @extends SimulationOverviewTOP
 */
export class SimulationOverview extends SimulationOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.SimulationOverview" + this.uniqueIdentifier);
    }

    /*private*/ speedOptions: Array<Option>;

    /*private*/ orderOptions: Array<Option>;

    /*private*/ filterOptions: Array<Option>;

    /*private*/ sortOptions: Array<Option>;

    /*private*/ directionOptions: Array<Option>;

    /**
     * True once the user has typed in the name field; until then it follows the number of runs.
     */
    /*private*/ __nameEdited: boolean;

    /*private*/ shownRuns: Array<Simulation>;

    /*private*/ watched: Array<Simulation>;

    /*private*/ selection: Array<Simulation>;

    /*private*/ problemLines: Array<string>;

    /*private*/ problemLinesOf: string;

    /**
     * 
     */
    public async init() {
        this.speedOptions = (await GemListUtil.toArraySync(await SimulationOverview.options((await GemListUtil.toArraySync((await SimulationForm.speedTexts()))))));
        this.orderOptions = (await GemListUtil.toArraySync(await SimulationOverview.options((await GemListUtil.toArraySync((await SimulationOverview.texts(SimulationForm.COLOR_SORTED, SimulationForm.RANDOM)))))));
        this.filterOptions = (await GemListUtil.toArraySync(await SimulationOverview.options((await GemListUtil.toArraySync((await SimulationList.filterTexts()))))));
        this.sortOptions = (await GemListUtil.toArraySync(await SimulationOverview.options((await GemListUtil.toArraySync((await SimulationList.sortKeyTexts()))))));
        this.directionOptions = (await GemListUtil.toArraySync(await SimulationOverview.options((await GemListUtil.toArraySync((await SimulationList.directionTexts()))))));
        this.setNameEntryInternal(SimulationForm.defaultName((await this.runCount())));
        this.setSpeedEntryInternal(SimulationForm.DEFAULT_SPEED);
        this.setFullRunInternal(false);
        this.setUseSortingLineInternal(false);
        this.setUseVacuumGripper1Internal(false);
        this.setUseConveyorBeltInternal(false);
        this.setUseVacuumGripper2Internal(false);
        this.setUseMultiProcessingInternal(false);
        this.setUseHighBayInternal(false);
        this.setErrorChanceEntryInternal(SimulationForm.DEFAULT_ERROR_CHANCE);
        this.setNonRecoverableEntryInternal(SimulationForm.DEFAULT_NON_RECOVERABLE);
        this.setRetriesEntryInternal(SimulationForm.DEFAULT_RETRIES);
        this.setRecoveryEntryInternal(SimulationForm.DEFAULT_RECOVERY_SEC);
        this.setRedEntryInternal(SimulationForm.DEFAULT_RED);
        this.setBlueEntryInternal(SimulationForm.DEFAULT_BLUE);
        this.setOrderEntryInternal(SimulationForm.DEFAULT_ORDER_$LI$());
        this.setSeedEntryInternal(SimulationForm.DEFAULT_SEED);
        this.setVerboseLogInternal(false);
        this.setMessageTextInternal("");
        this.setFilterEntryInternal(SimulationList.ALL);
        this.setSortEntryInternal(SimulationList.BY_START_TIME);
        this.setDirectionEntryInternal(SimulationList.DESCENDING);
        this.setDetailsOpenInternal(false);
        this.setSelectedRunIdInternal("");
        await super.init();
    }

    /*private*/ async runCount(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<number> {
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))) == null ? 0 : /* size */(<number>(await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))).length);
    }

    /**
     * A run was added. The page redraws only when a parameter notifies, and a new element of the
     * loaded list does not: the list is handed on as a new instance. While the name is untouched
     * it counts on.
     * @param {Simulation} simulation
     */
    public async notifySimulationAdded(simulation: Simulation) {
        await this.setSimulations((await GemListUtil.toArraySync((await this.currentRuns()))));
    }

    /**
     * Whenever the runs are set, an untouched name follows their number.
     * @param {Simulation[]} val
     */
    public async setSimulations(val: Array<Simulation>) {
        await super.setSimulations(val);
        await this.runsChanged();
    }

    /**
     * The loaded runs are set this way, not through the public setter.
     * @param {Simulation[]} val
     */
    async setSimulationsInternal(val: Array<Simulation>) {
        await super.setSimulationsInternal(val);
        await this.runsChanged();
    }

    /*private*/ async runsChanged() {
        await this.watchNewRuns();
        await this.followRunCount();
    }

    /**
     * Sort and filter read the runs in plain Java, which the view does not observe: a run
     * is watched, and when a change moves it in the list the list is handed on again.
     * @private
     */
    /*private*/ async watchNewRuns() {
        if ((await GemListUtil.toArraySync(await this.getSimulations())) == null){
            return;
        }
        {
            let array = (await GemListUtil.toArraySync(await this.getSimulations()));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                    if (!/* contains */(this.watched.indexOf(<any>(run)) >= 0)){
                        /* add */(this.watched.push(run)>0);
                        await run.addObserver(new SimulationAllObserver(async (event) => await this.reorder()));
                    }
                }
            }
        }
    }

    /**
     * A new instance of all runs the client knows. The list handed to the page is a copy, so a
     * later copy of it would miss runs that were added since: always start from the manager.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     * @private
     */
    /*private*/ async currentRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return <any>((await GemListUtil.toArraySync(await DtpsManager.getSimulationList())).slice(0));
    }

    /*private*/ async reorder() {
        const selected: Array<Simulation> = (await GemListUtil.toArraySync(await SimulationList.select((await GemListUtil.toArraySync((await this.getSimulations()))), this.getFilterEntry(), this.getSortEntry(), SimulationList.ASCENDING === this.getDirectionEntry())));
        if (!await SimulationList.sameRuns(selected, this.shownRuns)){
            await this.setSimulations((await GemListUtil.toArraySync((await this.currentRuns()))));
        }
    }

    /*private*/ async followRunCount() {
        if (!this.__nameEdited){
            this.setNameEntry(SimulationForm.defaultName((await this.runCount())));
        }
    }

    public nameEdited(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: any) => void {
        return (event) => this.__nameEdited = true;
    }

    public getSpeedOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.speedOptions;
    }

    public getOrderOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.orderOptions;
    }

    public async startRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.start();
    }

    /*private*/ async start() {
        const chosen: boolean[] = [this.isUseSortingLine(), this.isUseVacuumGripper1(), this.isUseConveyorBelt(), this.isUseVacuumGripper2(), this.isUseMultiProcessing(), this.isUseHighBay()];
        const problems: Array<string> = (await GemListUtil.toArraySync(await SimulationForm.problems(this.getNameEntry(), this.isFullRun(), chosen, this.getSpeedEntry(), this.getErrorChanceEntry(), this.getNonRecoverableEntry(), this.getRetriesEntry(), this.getRecoveryEntry(), this.getRedEntry(), this.getBlueEntry(), this.getOrderEntry(), this.getSeedEntry())));
        if (/* size */(<number>problems.length) > 0){
            this.setMessageText((await SimulationOverview.join(problems)));
            return;
        }
        const started: boolean = await (await SimulationService.executeStartSimulation(this.getNameEntry().trim(), (<number>SimulationForm.parseWhole(this.getSpeedEntry())|0), this.isFullRun(), SimulationForm.machineKeys(chosen), (<number>SimulationForm.parseWhole(this.getErrorChanceEntry())|0), (<number>SimulationForm.parseWhole(this.getNonRecoverableEntry())|0), (<number>SimulationForm.parseWhole(this.getRetriesEntry())|0), (<number>SimulationForm.parseWhole(this.getRecoveryEntry())|0), (<number>SimulationForm.parseWhole(this.getRedEntry())|0), (<number>SimulationForm.parseWhole(this.getBlueEntry())|0), this.getOrderEntry().trim(), (<number>SimulationForm.parseWhole(this.getSeedEntry())|0), this.isVerboseLog())).wasSuccessful();
        if (started){
            this.setMessageText("");
            this.__nameEdited = false;
            await this.followRunCount();
        } else {
            this.setMessageText("The run could not be started.");
        }
    }

    /**
     * The lines of the message text; the same list while the text is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const text: string = __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText") == null ? "" : __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText");
        if (!(text === this.problemLinesOf)){
            this.problemLinesOf = text;
            this.problemLines = <any>([]);
            if (text.length > 0){
                const lines: string[] = StringHelper.split(text, "\n");
                for(let index = 0; index < lines.length; index++) {
                    let line = lines[index];
                    {
                        /* add */(this.problemLines.push(line)>0);
                    }
                }
            }
        }
        return this.problemLines;
    }

    /**
     * The estimate of the configuration in the form: {plant ms, real ms, long flag}, or empty. It reads
     * the form's parameters, so the view redraws when one of them changes.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {double[]}
     * @private
     */
    /*private*/ estimate(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number[] {
        const chosen: boolean[] = [__regObsToStateVar(this.isUseSortingLine(__regObsToDomainObj, __regObsToStateVar), "_useSortingLine"), __regObsToStateVar(this.isUseVacuumGripper1(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper1"), __regObsToStateVar(this.isUseConveyorBelt(__regObsToDomainObj, __regObsToStateVar), "_useConveyorBelt"), __regObsToStateVar(this.isUseVacuumGripper2(__regObsToDomainObj, __regObsToStateVar), "_useVacuumGripper2"), __regObsToStateVar(this.isUseMultiProcessing(__regObsToDomainObj, __regObsToStateVar), "_useMultiProcessing"), __regObsToStateVar(this.isUseHighBay(__regObsToDomainObj, __regObsToStateVar), "_useHighBay")];
        return RunEstimate.estimate(__regObsToStateVar(this.isFullRun(__regObsToDomainObj, __regObsToStateVar), "_fullRun"), chosen, __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry"), __regObsToStateVar(this.getErrorChanceEntry(__regObsToDomainObj, __regObsToStateVar), "_errorChanceEntry"), __regObsToStateVar(this.getRecoveryEntry(__regObsToDomainObj, __regObsToStateVar), "_recoveryEntry"), __regObsToStateVar(this.getRedEntry(__regObsToDomainObj, __regObsToStateVar), "_redEntry"), __regObsToStateVar(this.getBlueEntry(__regObsToDomainObj, __regObsToStateVar), "_blueEntry"), __regObsToStateVar(this.getOrderEntry(__regObsToDomainObj, __regObsToStateVar), "_orderEntry"));
    }

    /**
     * "Estimated plant time: 89 s"; empty while there is no estimate.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEstimatePlantText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const estimate: number[] = this.estimate(__regObsToDomainObj, __regObsToStateVar);
        return estimate.length === 0 ? "" : "Estimated plant time: " + RunEstimate.plantText(estimate);
    }

    public getEstimateRealText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const estimate: number[] = this.estimate(__regObsToDomainObj, __regObsToStateVar);
        return estimate.length === 0 ? "" : "Estimated real time: " + RunEstimate.realText(estimate);
    }

    /**
     * The warning for a real time above 10 minutes; empty otherwise.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEstimateFlagText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunEstimate.isLong(this.estimate(__regObsToDomainObj, __regObsToStateVar)) ? "The estimated real time is above 10 min." : "";
    }

    /**
     * What is shown instead of the times while there is no estimate.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEstimateNoteText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.estimate(__regObsToDomainObj, __regObsToStateVar).length === 0 ? "No estimate yet: choose a machine and at least one workpiece." : "";
    }

    /**
     * The event of the upload button: it hands over the text of the picked file.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async importFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<any> {
        return async (text) => await this.importText(<string>text);
    }

    /**
     * The parse of a file in the browser (JSON.parse); a test gives the page another one.
     * @param {string} text
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {java.lang.String[]}
     */
    flattenJson(text: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string[] {
        return JsonFlat.flatten(text);
    }

    /**
     * Starts a run from the text of a file, or shows why not and starts nothing.
     * @param {string} text
     * @private
     */
    /*private*/ async importText(text: string) {
        if (text == null || text.length > SimulationConfigFile.MAX_FILE_LENGTH){
            this.setMessageText("The file is too large to be a configuration.");
            return;
        }
        const config: ImportedConfig = await SimulationConfigFile.read(this.flattenJson(text));
        if (!config.isValid()){
            this.setMessageText((await SimulationOverview.join(config.messages)));
            return;
        }
        const started: boolean = await (await SimulationService.executeStartSimulation(config.simulationName.trim(), config.simulationSpeed, config.allMachines, config.machineKeys, config.errorChancePercent, config.nonRecoverableErrorChancePercent, config.maxRetriesPerPackage, config.errorRecoveryTimeSec, config.redPackagesCount, config.bluePackagesCount, config.packageOrder, config.randomSeed, config.verboseLog)).wasSuccessful();
        this.setMessageText(started ? "" : "The run could not be started.");
    }

    public getFilterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.filterOptions;
    }

    public getSortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.sortOptions;
    }

    public getDirectionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return this.directionOptions;
    }

    /**
     * The runs after the filter and the sort; the same list while neither the runs nor the order change.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async getShownRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const selected: Array<Simulation> = (await GemListUtil.toArraySync(await SimulationList.select((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getFilterEntry(__regObsToDomainObj, __regObsToStateVar), "_filterEntry"), __regObsToStateVar(this.getSortEntry(__regObsToDomainObj, __regObsToStateVar), "_sortEntry"), SimulationList.ASCENDING === __regObsToStateVar(this.getDirectionEntry(__regObsToDomainObj, __regObsToStateVar), "_directionEntry"))));
        if (!await SimulationList.sameRuns(selected, this.shownRuns)){
            this.shownRuns = selected;
        }
        return this.shownRuns;
    }

    public statusOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return SimulationList.statusText$dtps_Simulation(run);
    }

    public modeOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return SimulationList.modeText(run);
    }

    public durationOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getDuration();
    }

    public machinesOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getCountMachines();
    }

    public consumptionOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "" + run.getTotalConsumption();
    }

    /**
     * Selecting a run opens its details; they are found by the run's identifier, which survives a re-sort.
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRun(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(run);
        return (event) => {
            this.setSelectedRunId(run.getSimulationId());
            this.setDetailsOpen(true);
        };
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    /**
     * The run of the details, none or one; the same list while the choice is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const chosen: Array<Simulation> = <any>([]);
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))) != null){
            for (let run of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))))) {
                __regObsToDomainObj(run);
                {
                    if (run.getSimulationId() != null && (run.getSimulationId() === __regObsToStateVar(this.getSelectedRunId(__regObsToDomainObj, __regObsToStateVar), "_selectedRunId"))){
                        /* add */(chosen.push(run)>0);
                    }
                }
            }
        }
        if (!await SimulationList.sameRuns(chosen, this.selection)){
            this.selection = chosen;
        }
        return this.selection;
    }

    /*private*/ static async texts(first: string, second: string): Promise<Array<string>> {
        const texts: Array<string> = <any>([]);
        /* add */(texts.push(first)>0);
        /* add */(texts.push(second)>0);
        return texts;
    }

    /*private*/ static async options(texts: Array<string>): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        for(let index = 0; index < texts.length; index++) {
            let text = texts[index];
            {
                /* add */(options.push(new Option(text, text))>0);
            }
        }
        return options;
    }

    /*private*/ static async join(lines: Array<string>): Promise<string> {
        let text: string = "";
        for(let index = 0; index < lines.length; index++) {
            let line = lines[index];
            {
                text = text + (text.length === 0 ? "" : "\n") + line;
            }
        }
        return text;
    }

    constructor() {
        super();
        this.speedOptions = <any>([]);
        this.orderOptions = <any>([]);
        this.filterOptions = <any>([]);
        this.sortOptions = <any>([]);
        this.directionOptions = <any>([]);
        if (this.__nameEdited === undefined) { this.__nameEdited = false; }
        this.shownRuns = <any>([]);
        this.watched = <any>([]);
        this.selection = <any>([]);
        this.problemLines = <any>([]);
        this.problemLinesOf = "";
    }
}
SimulationOverview["__class"] = "gui.simulation.SimulationOverview";
SimulationOverview["__interfaces"] = ["dtps.DtpsObserver"];




