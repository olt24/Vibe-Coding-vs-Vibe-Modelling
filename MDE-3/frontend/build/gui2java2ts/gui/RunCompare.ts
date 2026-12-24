/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationRun } from 'ftdt/SimulationRun';
import { GemList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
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
/**
 * The comparison of the three newest runs (SRS ANA-2, PER-5). Like the run list, it replaces the
 * generated initialisation of the list parameter, which would load every run: the IDs of all
 * runs are read without loading a run, the three highest are chosen and only those are loaded
 * with one batch call. The two loading methods are the same as in {@link RunList}, which cannot
 * be shared because they are page methods with native TypeScript bodies.
 * @class
 * @extends RunCompareTOP
 */
export class RunCompare extends RunCompareComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunCompare" + this.uniqueIdentifier);
    }

    /**
     * The route navigated to last (for the JVM tests).
     */
    /*private*/ lastRoute: string;

    /**
     * Replaces the generated initialisation of the list: only the newest runs are loaded.
     */
    async initShownRuns() {
        await this.loadNewest();
    }

    /**
     * The IDs of all stored runs, without loading any run. In the browser this is native
     * TypeScript, because the transpiler turns every GemList value that Java code touches into a
     * plain array and loads all its elements; the body below is for the JVM tests.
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
     * so the runs that are not loaded yet are requested as one comma-joined entry; the result is
     * then read with the real IDs from the runs the client now knows. The body below is for the
     * JVM tests, where no JSON is involved.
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
     * Loads the runs with the three highest IDs with one batch call, newest first.
     */
    public async loadNewest() {
        const window: Array<number> = (await GemListUtil.toArraySync(await RunCompareRules.newestIds((await GemListUtil.toArraySync((await this.fetchAllRunIds()))))));
        const loaded: Array<SimulationRun> = (await GemListUtil.toArraySync(await this.loadBatch(window)));
        this.setShownRuns((await GemListUtil.toArraySync((await RunWindow.orderLike(loaded, window)))));
    }

    /**
     * The columns: the loaded runs, highest ID first.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationRun[]}
     */
    public async getColumns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        const known: Array<SimulationRun> = <any>([]);
        const order: Array<number> = <any>([]);
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar), "_shownRuns"))) != null){
            for (let run of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar), "_shownRuns"))))) {
                __regObsToDomainObj(run);
                {
                    /* add */(known.push(run)>0);
                    /* add */(order.push(run.getGemId())>0);
                }
            }
        }
        return (await GemListUtil.toArraySync(await RunWindow.orderLike(known, (await GemListUtil.toArraySync((await RunWindow.sortDescending(order)))))));
    }

    public async hasColumns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* size */(<number>(await GemListUtil.toArraySync((await this.getColumns(__regObsToDomainObj, __regObsToStateVar)))).length) > 0;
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

    /**
     * The figure lines of one run: see {@link RunCompareRules#columnLines}.
     * @param {SimulationRun} r
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getLinesOf(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(r);
        const ms: number = r.getDuration();
        return (await GemListUtil.toArraySync(await RunCompareRules.columnLines(RunFormat.startText(r.getTimeCreated()), RunFormat.durationText(ms == null ? 0 : ms), r.getRealThroughput(), r.getTotalEnergy(), r.getExpectedPackages(), r.getGeneratedPackages())));
    }

    /**
     * Click handler of "Back to runs": opens the run list.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openRunList(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.navigateTo("/gui/RunList");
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

    public getLastRoute(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.lastRoute;
    }

    constructor() {
        super();
        this.lastRoute = "";
    }
}
RunCompare["__class"] = "gui.RunCompare";
RunCompare["__interfaces"] = ["ftdt.FtdtObserver"];





import { RunFormat } from './RunFormat';


import { RunWindow } from './RunWindow';


import { RunCompareRules } from './RunCompareRules';

