/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationParameters } from 'ftdt/SimulationParameters';
import { SimulationRun } from 'ftdt/SimulationRun';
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
/**
 * The list of stored runs (SRS ANA-1, PER-5): newest first, only the newest 50 are loaded and
 * "Show more" loads 50 more. The page asks for the filtered run list {@code newest:<N>}, which the
 * backend answers with the newest runs only; it never loads all runs.
 * @class
 * @extends RunListTOP
 */
export class RunList extends RunListComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunList" + this.uniqueIdentifier);
    }

    /**
     * Whether older runs exist than the window shows.
     */
    /*private*/ hasMore: boolean;

    /**
     * Loads the window before the generated initialisation, which would load every run.
     */
    public async init() {
        const wanted: number = this.getShown();
        await this.loadWindow(wanted == null ? RunListLogic.RUN_PAGE_SIZE : wanted);
        await super.init();
    }

    /**
     * Asks the manager for the filtered run list {@code newest:<count + 1>}: the backend answers with
     * the newest runs only, so older runs are never loaded; the one extra run tells whether more
     * exist. Another manager (the test mock) may answer with more runs, so the window is cut here.
     * @param {number} count
     * @private
     */
    /*private*/ async loadWindow(count: number) {
        const asked: Array<SimulationRun> = <any>((await GemListUtil.toArraySync(await FtdtManager.getFilteredSimulationRunList(RunListLogic.NEWEST_FILTER + (count + 1)))).slice(0));
        const window: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.newestFirst(asked)));
        this.hasMore = /* size */(<number>window.length) > count;
        while((/* size */(<number>window.length) > count)) {{
            /* remove */window.splice(/* size */(<number>window.length) - 1, 1)[0];
        }};
        this.setRuns(window);
    }

    /**
     * A run that was just stored is added to the window.
     * @param {SimulationRun} added
     */
    public async notifySimulationRunAdded(added: SimulationRun) {
        const fresh: Array<SimulationRun> = <any>([]);
        const current: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.getRuns()));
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
        this.setRuns(fresh);
    }

    /**
     * 
     * @param {number} count
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async showMoreRuns(count: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            const next: number = (count == null ? RunListLogic.RUN_PAGE_SIZE : count) + RunListLogic.RUN_PAGE_SIZE;
            await this.loadWindow(next);
            this.setShown(next);
        };
    }

    /**
     * The runs by descending id, newest first.
     * @param {SimulationRun[]} runs
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public async newestFirst(runs: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        const sorted: Array<SimulationRun> = <any>([]);
        for(let i: number = 0; runs != null && i < /* size */(<number>runs.length); i++) {{
            const run: SimulationRun = __regObsToDomainObj(/* get */runs[i]);
            let at: number = /* size */(<number>sorted.length);
            while((at > 0 && __regObsToDomainObj(/* get */sorted[at - 1]).getGemId() < run.getGemId())) {{
                at--;
            }};
            /* add */sorted.splice(at, 0, run);
        };}
        return sorted;
    }

    /**
     * 
     * @param {SimulationRun[]} runs
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isListEmpty(runs: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return runs == null || /* isEmpty */(runs.length == 0);
    }

    /**
     * Whether older runs exist that are not loaded yet.
     * @param {SimulationRun[]} runs
     * @param {number} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public canShowMore(runs: Array<SimulationRun>, shown: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.hasMore;
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public nameInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return run.getName();
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public startInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        const t: Date = run.getTimeCreated();
        if (t == null){
            return "-";
        }
        return RunListLogic.startText(/* getYear */new Date(t)
.getUTCFullYear()
, /* getMonthValue */(
new Date(t)
.getUTCMonth() + 1)
, /* getDayOfMonth */new Date(t)
.getUTCDate()
, /* getHour */new Date(t)
.getUTCHours()
, /* getMinute */new Date(t)
.getUTCMinutes()
, /* getSecond */new Date(t)
.getUTCSeconds()
);
    }

    /**
     * 
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public durationInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (run.isRunning()){
            return "running";
        }
        return RunListLogic.formatDuration(run.getDuration());
    }

    /**
     * {@code s = 2, g = 1.0, 1 machines with m ≠ 1.0}.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async summaryInfo(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        const params: SimulationParameters = __regObsToDomainObj(await run.getParams());
        const speed: number = params == null ? 0 : params.getSpeedMultiplier();
        const multipliers: number[] = [run.getVectorMSortingLine01(), run.getVectorMVacuumGripper02(), run.getVectorMConveyorBelt01(), run.getVectorMVacuumGripper01(), run.getVectorMMultiProcessing01(), run.getVectorMHighBay01()];
        return RunListLogic.summaryText(speed, run.getVectorG(), multipliers);
    }

    /**
     * Selecting a row opens the view of the run: {@code gui/RunView/<id>}.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRun(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(run);
        return (v) => this._router.navigate(["gui", "RunView", "" + run.getGemId()]);
    }

    /**
     * The link to the comparison of the three most recent runs.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openCompare(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => this._router.navigate(["gui", "RunCompare"]);
    }

    /**
     * The route of the run view.
     * @param {SimulationRun} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public routeOf(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return "/gui/RunView/" + run.getGemId();
    }

    constructor() {
        super();
        if (this.hasMore === undefined) { this.hasMore = false; }
    }
}
RunList["__class"] = "gui.RunList";
RunList["__interfaces"] = ["ftdt.FtdtObserver"];





import { RunListLogic } from './RunListLogic';

