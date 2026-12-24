/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { RunListing } from '../logic/RunListing';
import { Option } from '@umlp/input';
import { Component } from '@angular/core';
import { RunListTOP } from './RunListTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunListComponent, config } from 'gui/simulation/RunListComponent';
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
        ComponentObserverManager.removeObservers("gui.simulation.RunList" + this.uniqueIdentifier);
    }

    /*private*/ filters: Array<Option>;

    /*private*/ keys: Array<Option>;

    /*private*/ directions: Array<Option>;

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async filterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.filters == null){
            this.filters = <any>([]);
            /* add */(this.filters.push(new Option(RunListing.ALL, "all"))>0);
            /* add */(this.filters.push(new Option(RunListing.RUNNING, "running"))>0);
            /* add */(this.filters.push(new Option(RunListing.FINISHED, "finished"))>0);
            /* add */(this.filters.push(new Option(RunListing.FAILED, "failed"))>0);
        }
        return this.filters;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async sortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.keys == null){
            this.keys = <any>([]);
            /* add */(this.keys.push(new Option(RunListing.BY_START, "start time"))>0);
            /* add */(this.keys.push(new Option(RunListing.BY_STATUS, "status"))>0);
            /* add */(this.keys.push(new Option(RunListing.BY_NAME, "name"))>0);
        }
        return this.keys;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async directionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.directions == null){
            this.directions = <any>([]);
            /* add */(this.directions.push(new Option(RunListing.DESCENDING, "descending"))>0);
            /* add */(this.directions.push(new Option(RunListing.ASCENDING, "ascending"))>0);
        }
        return this.directions;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Simulation) => void {
        return (run) => {
            this.setSelectedId(run.getSimulationId());
            this.setDetailsOpen(true);
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    /**
     * The run with the identifier, as a list of one, or an empty list.
     * @param {Simulation[]} simulations
     * @param {string} simulationId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async chosenRuns(simulations: Array<Simulation>, simulationId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        const chosen: Array<Simulation> = <any>([]);
        if (simulations != null){
            for (let run of simulations) {
                __regObsToDomainObj(run);
                {
                    if (run.getSimulationId() === simulationId){
                        /* add */(chosen.push(run)>0);
                    }
                }
            }
        }
        return chosen;
    }

    /**
     * 
     * @param {string} sortKey
     * @param {string} direction
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async groups(sortKey: string, direction: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunListing.groups(sortKey, direction)));
    }

    /**
     * 
     * @param {Simulation[]} simulations
     * @param {string} sortKey
     * @param {string} direction
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async ordered(simulations: Array<Simulation>, sortKey: string, direction: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return (await GemListUtil.toArraySync(await RunListing.ordered(simulations, sortKey, direction)));
    }

    /**
     * 
     * @param {SimulationState} state
     * @param {string} statusFilter
     * @param {string} group
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isShown(state: SimulationState, statusFilter: string, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunListing.isShown(state, statusFilter, group);
    }

    constructor() {
        super();
        if (this.filters === undefined) { this.filters = null; }
        if (this.keys === undefined) { this.keys = null; }
        if (this.directions === undefined) { this.directions = null; }
    }
}
RunList["__class"] = "gui.simulation.RunList";



