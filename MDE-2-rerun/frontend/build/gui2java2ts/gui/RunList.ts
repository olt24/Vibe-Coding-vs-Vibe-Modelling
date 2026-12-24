/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationParameters } from 'ftdt/SimulationParameters';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { RunListTOP } from './RunListTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunListComponent, config } from 'gui/RunListComponent';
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
export class RunList extends RunListComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunList" + this.uniqueIdentifier);
    }

    /**
     * The runs of the latest load, the highest ID first.
     */
    /*private*/ loadedRuns: Array<SimulationRun>;

    /**
     * Which runs were active and had last ended when the list was loaded.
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
     * Loads the newest runs, one ID more than is shown telling whether older ones exist (PER-5).
     */
    public async loadRuns() {
        const wanted: number = this.getWantedRuns();
        const listed: Array<SimulationRun> = <any>([]);
        let found: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await (await SimulationService.executeNewestRunIds(wanted + 1)).get()));
            for(let index = 0; index < array.length; index++) {
                let id = array[index];
                {
                    if (found < wanted){
                        const run: (SimulationRun | null) = await FtdtManager.simulationRunOpt(id);
                        if ((run != null)){
                            /* add */(listed.push(((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(run))>0);
                        }
                    }
                    found++;
                }
            }
        }
        this.loadedRuns = listed;
        this.setOlderRuns(found > wanted);
        this.setLoads(this.getLoads() + 1);
    }

    /**
     * How many runs are listed. Loads the list again when a run has started or ended since.
     * @param {number} loads
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getCountText(loads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const runs: string = this.runsOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
        if (!(this.loadedFor === ("")) && !(this.loadedFor === runs)){
            this.loadedFor = runs;
            await this.loadRuns();
        }
        const count: number = /* size */(<number>this.loadedRuns.length);
        return count === 0 ? "No stored runs" : "Newest runs shown: " + count;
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
    public getShownRuns(loads: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this.loadedRuns;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async showMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => {
            this.setWantedRuns(__regObsToStateVar(this.getWantedRuns(__regObsToDomainObj, __regObsToStateVar), "_wantedRuns") + RunTexts.RUN_PAGE_SIZE);
            await this.loadRuns();
        };
    }

    /**
     * 
     * @param {SimulationRun} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRun(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(shown);
        return (unused) => {
            RunNavigation.lastOpened = shown.getGemId();
            this._router.navigate(["gui", "RunView", /* valueOf */String(shown.getGemId()).toString()]);
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public compareRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => {
            RunNavigation.comparisonOpened = true;
            this._router.navigate(["gui", "RunCompare"]);
        };
    }

    /**
     * 
     * @param {SimulationRun} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRunName(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return shown.getName();
    }

    /**
     * 
     * @param {SimulationRun} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStartText(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return RunTexts.dateTime(shown.getTimeCreated());
    }

    /**
     * 
     * @param {SimulationRun} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationText(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return shown.isRunning() ? "running" : RunTexts.duration(shown.getDuration());
    }

    /**
     * s, g and the number of machines with a multiplier other than 1.0 (ANA-1).
     * @param {SimulationRun} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSummaryText(shown: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(shown);
        return await this.summaryOf(__regObsToDomainObj((await shown.getParams())), __regObsToDomainObj, __regObsToStateVar);
    }

    public async summaryOf(parameters: SimulationParameters, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(parameters);
        let changed: number = 0;
        {
            let array = (await GemListUtil.toArraySync(await parameters.getMachinePowerMultipliersList()));
            for(let index = 0; index < array.length; index++) {
                let multiplier = array[index];
                {
                    if (Math.round(multiplier * 10) !== 10){
                        changed++;
                    }
                }
            }
        }
        return "s = " + parameters.getSpeedMultiplier() + ", g = " + RunTexts.oneDecimal(parameters.getPackageGenerationInterval()) + ", " + changed + " machines with m \u2260 1.0";
    }

    constructor() {
        super();
        this.loadedRuns = <any>([]);
        this.loadedFor = "";
    }
}
RunList["__class"] = "gui.RunList";




import { RunNavigation } from './RunNavigation';


import { RunTexts } from './RunTexts';


import { SimulationServiceAccess } from './SimulationServiceAccess';

