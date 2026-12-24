/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationParameters } from 'ftdt/SimulationParameters';
import { SimulationRun } from 'ftdt/SimulationRun';
import { GemList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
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
 * The run list (SRS ANA-1, PER-5): the stored runs newest first, {@link RunWindow#RUN_PAGE_SIZE}
 * at a time. The generated initialisation of the list parameter would load every run; this class
 * overrides it and loads only the window: the IDs are sorted once, the newest ones are loaded in
 * one batch, and the summary of each shown run is read from its parameters, because the
 * parameters of a run are loaded asynchronously and cannot be read in a synchronous getter. Runs
 * that the generated observers add to the list later are not shown until the next load, because
 * their summary has not been prepared.
 * @class
 * @extends RunListTOP
 */
export class RunList extends RunListComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunList" + this.uniqueIdentifier);
    }

    /**
     * How many runs the window shows now; "Show more" adds {@link RunWindow#RUN_PAGE_SIZE}.
     */
    /*private*/ visibleCount: number;

    /**
     * All stored runs, known from the ID list.
     */
    /*private*/ total: number;

    /**
     * The sorted IDs and the number of IDs they were sorted for.
     */
    /*private*/ sortedIds: Array<number>;

    /*private*/ sortedFor: number;

    /**
     * The route navigated to last.
     */
    /*private*/ lastRoute: string;

    /**
     * Summary text per run ID, prepared when the window is loaded.
     */
    /*private*/ summaries: Map<number, string>;

    /**
     * Replaces the generated initialisation of the list: only the window of runs is loaded.
     */
    async initShownRuns() {
        await this.loadWindow();
    }

    /**
     * The IDs of all stored runs, without loading any run. In the browser this is native
     * TypeScript, because the transpiler turns every GemList value that Java code touches into a
     * plain array and loads all its elements (all 20,000 runs); the body below is for the JVM tests.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number[]}
     */
    public async fetchAllRunIds(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<number>> {
        return (await FtdtManager.getSimulationRunList()).getIDs().toArray();
    }

    /**
     * Loads the given runs with one batch command. The generated client writes the IDs as separate
     * array entries, but the generated backend reads only the first entry and splits it at commas,
     * so a batch of several IDs would return one run. In the browser the runs that are not loaded
     * yet are therefore requested as one comma-joined entry; the client cannot match that entry to
     * the runs, so the result is then read with the real IDs from the runs it now knows. The body
     * below is for the JVM tests, where no JSON is involved.
     * @param {number[]} ids
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public async loadBatch(ids: Array<number>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        const missing: string[] = []; for (const id of ids) { if (!(await FtdtManager.isLoadedSimulationRun(id))) { missing.push(String(id)); } } if (missing.length > 0) { const joined: UMLPArrayList<any> = new UMLPArrayList<any>(); await joined.add(missing.join(',')); await FtdtManager.loadAllSimulationRunWithIDs(joined); } const real: UMLPArrayList<any> = new UMLPArrayList<any>(); for (const id of ids) { await real.add(id); } return await GemListUtil.toArraySync(await FtdtManager.loadAllSimulationRunWithIDs(real));
    }

    /**
     * Loads the newest {@link #visibleCount} runs with one batch call and prepares their rows.
     */
    public async loadWindow() {
        const ids: Array<number> = (await GemListUtil.toArraySync(await this.fetchAllRunIds()));
        this.total = /* size */(<number>ids.length);
        if (this.sortedFor !== /* size */(<number>ids.length)){
            this.sortedIds = (await GemListUtil.toArraySync(await RunWindow.sortDescending(ids)));
            this.sortedFor = /* size */(<number>ids.length);
        }
        const window: Array<number> = (await GemListUtil.toArraySync(await RunWindow.firstN(this.sortedIds, this.visibleCount)));
        const loaded: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.loadBatch(window)));
        const ordered: Array<SimulationRun> = (await GemListUtil.toArraySync(await RunWindow.orderLike(loaded, window)));
        for(let i: number = 0; i < /* size */(<number>ordered.length); i++) {{
            const run: SimulationRun = /* get */ordered[i];
            const id: number = run.getGemId();
            if (!/* containsKey */this.summaries.has(id)){
                const p: SimulationParameters = await run.getParams();
                /* put */this.summaries.set(id, (await RunFormat.summary(p.getSpeedMultiplier(), p.getPackageGenerationInterval(), (await GemListUtil.toArraySync((await p.getMachinePowerMultipliersList()))))));
            }
        };}
        this.setShownRuns(ordered);
    }

    /**
     * Click handler of "Show more": the window grows by one page and is loaded again.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async showMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            this.visibleCount = this.visibleCount + RunWindow.RUN_PAGE_SIZE;
            await this.loadWindow();
        };
    }

    /**
     * The rows: the loaded runs with a prepared summary, highest ID first.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public async getRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        const known: Array<SimulationRun> = <any>([]);
        const order: Array<number> = <any>([]);
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar), "_shownRuns"))) != null){
            for (let run of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar), "_shownRuns"))))) {
                __regObsToDomainObj(run);
                {
                    if (/* containsKey */this.summaries.has(run.getGemId())){
                        /* add */(known.push(run)>0);
                        /* add */(order.push(run.getGemId())>0);
                    }
                }
            }
        }
        return (await GemListUtil.toArraySync(await RunWindow.orderLike(known, (await GemListUtil.toArraySync((await RunWindow.sortDescending(order)))))));
    }

    public async hasRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* size */(<number>(await GemListUtil.toArraySync((await this.getRows(__regObsToDomainObj, __regObsToStateVar)))).length) > 0;
    }

    public async hasMore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return RunWindow.hasMore(this.total, /* size */(<number>(await GemListUtil.toArraySync((await this.getRows(__regObsToDomainObj, __regObsToStateVar)))).length));
    }

    /**
     * "Showing 50 of 120 runs".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getCountText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return "Showing " + /* size */(<number>(await GemListUtil.toArraySync((await this.getRows(__regObsToDomainObj, __regObsToStateVar)))).length) + " of " + this.total + " runs";
    }

    public getEmptyText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "No runs are stored yet.";
    }

    public getNameOf(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return r.getName();
    }

    public getStartOf(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return RunFormat.startText(r.getTimeCreated());
    }

    public getDurationOf(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        const ms: number = r.getDuration();
        return RunFormat.durationText(ms == null ? 0 : ms);
    }

    public getSummaryOf(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        const text: string = /* get */this.summaries.get(r.getGemId());
        return text == null ? "" : text;
    }

    /**
     * Click handler of a row: opens the results page of the run.
     * @param {SimulationRun} r
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRun(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(r);
        const route: string = this.getRunRoute(r, __regObsToDomainObj, __regObsToStateVar);
        return ((route) => {
            return (v) => {
                this.navigateTo(route);
            }
        })(route);
    }

    /**
     * Click handler of "Compare runs": opens the comparison of the newest runs.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openCompare(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.navigateTo("/gui/RunCompare");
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
     * The route of the results page of a run, e.g. "/gui/RunView/7".
     * @param {SimulationRun} r
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRunRoute(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return "/gui/RunView/" + r.getGemId();
    }

    constructor() {
        super();
        this.visibleCount = RunWindow.RUN_PAGE_SIZE;
        if (this.total === undefined) { this.total = 0; }
        this.sortedIds = <any>([]);
        this.sortedFor = -1;
        this.lastRoute = "";
        this.summaries = <any>(new Map());
    }
}
RunList["__class"] = "gui.RunList";
RunList["__interfaces"] = ["ftdt.FtdtObserver"];





import { RunFormat } from './RunFormat';


import { RunWindow } from './RunWindow';

