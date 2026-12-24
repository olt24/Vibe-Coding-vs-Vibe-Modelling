/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Simulation } from 'dtps/Simulation';
import { SimulationAllObserver } from 'dtps/SimulationAllObserver';
import { RunComparison } from '../logic/RunComparison';
import { SimulationList } from '../logic/SimulationList';
import { Option } from '@umlp/input';
import { SimulationComparisonTOP } from './SimulationComparisonTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationComparisonComponent, config } from 'gui/simulation/SimulationComparisonComponent';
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
 * The comparison of two runs: a run is chosen for each side by its identifier, the rows line up
 * and each side can open the results of its machines. The aggregates and texts are in
 * {@code gui.logic.RunComparison}.
 * @class
 * @extends SimulationComparisonTOP
 */
export class SimulationComparison extends SimulationComparisonComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.SimulationComparison" + this.uniqueIdentifier);
    }

    /*private*/ options: Array<Option>;

    /*private*/ optionsOf: string;

    /*private*/ rowLabels: Array<string>;

    /*private*/ watched: Array<Simulation>;

    /*private*/ leftSelection: Array<Simulation>;

    /*private*/ rightSelection: Array<Simulation>;

    /*private*/ leftOpen: Array<Simulation>;

    /*private*/ rightOpen: Array<Simulation>;

    /*private*/ none: Array<Simulation>;

    /**
     * 
     */
    public async init() {
        this.rowLabels = (await GemListUtil.toArraySync(await RunComparison.labels()));
        this.setLeftIdInternal("");
        this.setRightIdInternal("");
        this.setLeftExpandedInternal(false);
        this.setRightExpandedInternal(false);
        await super.init();
    }

    /**
     * The runs are set this way when they are loaded, and through the public setter when a run is added.
     * @param {Simulation[]} val
     */
    async setSimulationsInternal(val: Array<Simulation>) {
        await super.setSimulationsInternal(val);
        await this.watchNewRuns();
    }

    /**
     * 
     * @param {Simulation[]} val
     */
    public async setSimulations(val: Array<Simulation>) {
        await super.setSimulations(val);
        await this.watchNewRuns();
    }

    /**
     * A run was added: the page redraws only when a parameter notifies, so the list is handed on as
     * a new instance. It is copied from the manager, as a copy of the page's own copy would miss runs.
     * @param {Simulation} simulation
     */
    public async notifySimulationAdded(simulation: Simulation) {
        await this.setSimulations((await GemListUtil.toArraySync((await this.currentRuns()))));
    }

    /*private*/ async currentRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return <any>((await GemListUtil.toArraySync(await DtpsManager.getSimulationList())).slice(0));
    }

    /**
     * The offers carry a run's name, which arrives after the run: a change of it hands the list on again.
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
                        await run.addObserver(new SimulationAllObserver(async (event) => await this.optionsMayHaveChanged()));
                    }
                }
            }
        }
    }

    /*private*/ async optionsMayHaveChanged() {
        if (!((await this.optionsKey()) === this.optionsOf)){
            await this.setSimulations((await GemListUtil.toArraySync((await this.currentRuns()))));
        }
    }

    /**
     * One empty offer and every run, the newest first: the same list for both sides while nothing changes.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getLeftOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.currentOptions(__regObsToDomainObj, __regObsToStateVar)));
    }

    public async getRightOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.currentOptions(__regObsToDomainObj, __regObsToStateVar)));
    }

    /*private*/ async currentOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const key: string = await this.optionsKey(__regObsToDomainObj, __regObsToStateVar);
        if (!(key === this.optionsOf)){
            this.optionsOf = key;
            this.options = <any>([]);
            /* add */(this.options.push(new Option("", ""))>0);
            const newestFirst: Array<Simulation> = (await GemListUtil.toArraySync(await SimulationList.select((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), SimulationList.ALL, SimulationList.BY_START_TIME, false)));
            for (let run of newestFirst) {
                __regObsToDomainObj(run);
                {
                    /* add */(this.options.push(new Option(run.getSimulationId(), run.getSimulationId() + " - " + run.getName()))>0);
                }
            }
        }
        return this.options;
    }

    /*private*/ async optionsKey(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        let key: string = "";
        if ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))) != null){
            for (let run of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))))) {
                __regObsToDomainObj(run);
                {
                    key = key + run.getSimulationId() + "=" + run.getName() + ";";
                }
            }
        }
        return key;
    }

    /*private*/ async runsWithId(id: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const chosen: Array<Simulation> = <any>([]);
        if (id != null && id.length > 0 && (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))) != null){
            for (let run of ((await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimulations(__regObsToDomainObj, __regObsToStateVar), "_simulations"))))) {
                __regObsToDomainObj(run);
                {
                    if (id === run.getSimulationId()){
                        /* add */(chosen.push(run)>0);
                    }
                }
            }
        }
        return chosen;
    }

    /*private*/ async runWithId(id: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Simulation> {
        const chosen: Array<Simulation> = (await GemListUtil.toArraySync(await this.runsWithId(id, __regObsToDomainObj, __regObsToStateVar)));
        return /* size */(<number>chosen.length) === 0 ? null : __regObsToDomainObj(/* get */chosen[0]);
    }

    public getRowLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.rowLabels;
    }

    public async getLeftValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await RunComparison.valueText(__regObsToDomainObj((await this.runWithId(__regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId"), __regObsToDomainObj, __regObsToStateVar))), label);
    }

    public async getRightValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await RunComparison.valueText(__regObsToDomainObj((await this.runWithId(__regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId"), __regObsToDomainObj, __regObsToStateVar))), label);
    }

    public leftToggleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.isLeftExpanded(__regObsToDomainObj, __regObsToStateVar), "_leftExpanded") ? "Hide left machines" : "Show left machines";
    }

    public rightToggleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.isRightExpanded(__regObsToDomainObj, __regObsToStateVar), "_rightExpanded") ? "Hide right machines" : "Show right machines";
    }

    public toggleLeft(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setLeftExpanded(!__regObsToStateVar(this.isLeftExpanded(__regObsToDomainObj, __regObsToStateVar), "_leftExpanded"));
    }

    public toggleRight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setRightExpanded(!__regObsToStateVar(this.isRightExpanded(__regObsToDomainObj, __regObsToStateVar), "_rightExpanded"));
    }

    /**
     * The left run while its side is expanded, none otherwise; the same list while the choice is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async getLeftExpandedRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const fresh: Array<Simulation> = __regObsToStateVar(this.isLeftExpanded(__regObsToDomainObj, __regObsToStateVar), "_leftExpanded") ? (await GemListUtil.toArraySync(await this.runsWithId(__regObsToStateVar(this.getLeftId(__regObsToDomainObj, __regObsToStateVar), "_leftId"), __regObsToDomainObj, __regObsToStateVar))) : this.none;
        if (!await SimulationList.sameRuns(fresh, this.leftOpen)){
            this.leftOpen = <any>(fresh.slice(0));
        }
        return this.leftOpen;
    }

    public async getRightExpandedRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const fresh: Array<Simulation> = __regObsToStateVar(this.isRightExpanded(__regObsToDomainObj, __regObsToStateVar), "_rightExpanded") ? (await GemListUtil.toArraySync(await this.runsWithId(__regObsToStateVar(this.getRightId(__regObsToDomainObj, __regObsToStateVar), "_rightId"), __regObsToDomainObj, __regObsToStateVar))) : this.none;
        if (!await SimulationList.sameRuns(fresh, this.rightOpen)){
            this.rightOpen = <any>(fresh.slice(0));
        }
        return this.rightOpen;
    }

    constructor() {
        super();
        this.options = <any>([]);
        this.optionsOf = "";
        this.rowLabels = <any>([]);
        this.watched = <any>([]);
        this.leftSelection = <any>([]);
        this.rightSelection = <any>([]);
        this.leftOpen = <any>([]);
        this.rightOpen = <any>([]);
        this.none = <any>([]);
    }
}
SimulationComparison["__class"] = "gui.simulation.SimulationComparison";
SimulationComparison["__interfaces"] = ["dtps.DtpsObserver"];




