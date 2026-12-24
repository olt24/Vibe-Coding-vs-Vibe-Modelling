/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { RunCompareTOP } from './RunCompareTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunCompareComponent, config } from 'gui/RunCompareComponent';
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
export class RunCompare extends RunCompareComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunCompare" + this.uniqueIdentifier);
    }

    /**
     * How many runs are compared (ANA-2).
     */
    static COMPARED_RUNS: number = 3;

    /**
     * What stands for a result that a run does not have.
     */
    static NONE: string = "-";

    /**
     * The runs of the latest load, the highest ID first.
     */
    /*private*/ loadedRuns: Array<SimulationRun>;

    /**
     * Which runs were active and had last ended when the runs were loaded.
     */
    /*private*/ loadedFor: string;

    /**
     * 
     */
    public async init() {
        await super.init();
        this.loadedFor = this.runsOf((await SimulationServiceAccess.service()));
        await this.loadRuns();
    }

    /**
     * Loads the newest runs by their IDs, and no others (PER-5).
     */
    public async loadRuns() {
        const compared: Array<SimulationRun> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await (await SimulationService.executeNewestRunIds(RunCompare.COMPARED_RUNS)).get()));
            for(let index = 0; index < array.length; index++) {
                let id = array[index];
                {
                    const run: (SimulationRun | null) = await FtdtManager.simulationRunOpt(id);
                    if ((run != null)){
                        /* add */(compared.push(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(run))>0);
                    }
                }
            }
        }
        this.loadedRuns = compared;
        this.setLoads(this.getLoads() + 1);
    }

    /**
     * What is compared. Loads the runs again when a run has started or ended since.
     * @param {number} loads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getHintText(loads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const runs: string = this.runsOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
        if (!(this.loadedFor === ("")) && !(this.loadedFor === runs)){
            this.loadedFor = runs;
            await this.loadRuns();
        }
        return /* isEmpty */(this.loadedRuns.length == 0) ? "No stored runs to compare." : "The most recent runs, newest first.";
    }

    public runsOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return service.getActiveRunId() + "/" + service.getLastEndedRunId();
    }

    /**
     * 
     * @param {number} loads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public getComparedRuns(loads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this.loadedRuns;
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRunName(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return compared.getName();
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStartText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Start date: " + RunTexts.dateTime(compared.getTimeCreated());
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Real duration: " + (compared.isRunning() ? "running" : RunTexts.duration(compared.getDuration()));
    }

    /**
     * Packages per hour are the real throughput of SRS Table 4.3 (interpretation 7).
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getThroughputText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Packages per hour: " + (compared.isRunning() ? RunCompare.NONE : RunTexts.twoDecimals(compared.getRealThroughput()));
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEnergyText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Total energy: " + (compared.isRunning() ? RunCompare.NONE : RunTexts.twoDecimals(compared.getTotalEnergy()) + " Wh");
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getExpectedText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Expected packages: " + (compared.isRunning() ? RunCompare.NONE : "" + compared.getExpectedPackages());
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getGeneratedText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Generated packages: " + (compared.isRunning() ? RunCompare.NONE : "" + compared.getGeneratedPackages());
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDifferenceText(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return "Difference: " + (compared.isRunning() || compared.getExpectedPackages() === 0 ? RunCompare.NONE : RunTexts.differenceInPercent(compared.getExpectedPackages(), compared.getGeneratedPackages()));
    }

    /**
     * 
     * @param {SimulationRun} compared
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRun(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(compared);
        return (unused) => {
            RunNavigation.lastOpened = compared.getGemId();
            this._router.navigate(["gui", "RunView", /* valueOf */String(compared.getGemId()).toString()]);
        };
    }

    constructor() {
        super();
        this.loadedRuns = <any>([]);
        this.loadedFor = "";
    }
}
RunCompare["__class"] = "gui.RunCompare";




import { RunNavigation } from './RunNavigation';


import { RunTexts } from './RunTexts';


import { SimulationServiceAccess } from './SimulationServiceAccess';

