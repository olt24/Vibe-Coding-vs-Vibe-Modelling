/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Simulation } from 'dtps/Simulation';
import { RunComparison } from '../logic/RunComparison';
import { RunListing } from '../logic/RunListing';
import { Option } from '@umlp/input';
import { Component } from '@angular/core';
import { ComparisonBoardTOP } from './ComparisonBoardTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ComparisonBoardComponent, config } from 'gui/simulation/ComparisonBoardComponent';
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
export class ComparisonBoard extends ComparisonBoardComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.ComparisonBoard" + this.uniqueIdentifier);
    }

    /*private*/ __choices: Array<Option>;

    /*private*/ offered: string;

    /**
     * All runs, newest first. The same list is returned until the runs change.
     * @param {Simulation[]} simulations
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async choices(simulations: Array<Simulation>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const runs: Array<Simulation> = (await GemListUtil.toArraySync(await RunListing.ordered(simulations, RunListing.BY_START, RunListing.DESCENDING)));
        let now: string = "";
        for (let run of runs) {
            __regObsToDomainObj(run);
            {
                now = now + run.getSimulationId() + ":" + run.getName() + "\n";
            }
        }
        if (this.__choices == null || !(now === this.offered)){
            const list: Array<Option> = <any>([]);
            for (let run of runs) {
                __regObsToDomainObj(run);
                {
                    /* add */(list.push(new Option(run.getSimulationId(), RunComparison.label(run)))>0);
                }
            }
            this.__choices = list;
            this.offered = now;
        }
        return this.__choices;
    }

    /**
     * 
     * @param {Simulation[]} simulations
     * @param {string} simulationId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Simulation[]}
     */
    public async chosen(simulations: Array<Simulation>, simulationId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return (await GemListUtil.toArraySync(await RunComparison.chosen(simulations, simulationId)));
    }

    /**
     * 
     * @param {Simulation[]} simulations
     * @param {string} simulationId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isMissing(simulations: Array<Simulation>, simulationId: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* isEmpty */((await GemListUtil.toArraySync((await RunComparison.chosen(simulations, simulationId)))).length == 0);
    }

    constructor() {
        super();
        if (this.__choices === undefined) { this.__choices = null; }
        if (this.offered === undefined) { this.offered = null; }
    }
}
ComparisonBoard["__class"] = "gui.simulation.ComparisonBoard";



