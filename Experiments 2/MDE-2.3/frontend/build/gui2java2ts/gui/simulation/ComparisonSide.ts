/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { Simulation } from 'dtps/Simulation';
import { RunComparison } from '../logic/RunComparison';
import { RunDetailsFormat } from '../logic/RunDetailsFormat';
import { Component } from '@angular/core';
import { ComparisonSideTOP } from './ComparisonSideTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ComparisonSideComponent, config } from 'gui/simulation/ComparisonSideComponent';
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
export class ComparisonSide extends ComparisonSideComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.ComparisonSide" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTitle(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return RunComparison.choiceText(run);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getTotalLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await RunComparison.totalLabels()));
    }

    /**
     * 
     * @param {Simulation} run
     * @param {string} label
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getTotalValue(run: Simulation, label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(run);
        return await RunComparison.total(run, (await GemListUtil.toArraySync((await this.resultsOf(run, __regObsToDomainObj, __regObsToStateVar)))), label);
    }

    /**
     * 
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachine[]}
     */
    public async getSlots(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        __regObsToDomainObj(run);
        return (await GemListUtil.toArraySync(await RunDetailsFormat.inLineOrder((await GemListUtil.toArraySync((await run.getSlotsList()))))));
    }

    /**
     * 
     * @param {boolean} expanded
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isShown(expanded: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return expanded != null && expanded;
    }

    /**
     * 
     * @param {boolean} expanded
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getExpandLabel(expanded: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.isShown(expanded, __regObsToDomainObj, __regObsToStateVar) ? "Hide machines" : "Show machines";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public toggleMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setExpanded(!this.isShown(__regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded"), __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * The results of the run's machines that have one. Slots and results are read here, in the component
     * class, so that a value built from them is read again when one of them changes.
     * @param {Simulation} run
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachineResult[]}
     * @private
     */
    /*private*/ async resultsOf(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachineResult>> {
        __regObsToDomainObj(run);
        const results: Array<SimMachineResult> = <any>([]);
        for (let slot of ((await GemListUtil.toArraySync(await run.getSlotsList())))) {
            __regObsToDomainObj(slot);
            {
                if (await slot.getResultGem().isPresent()){
                    /* add */(results.push(__regObsToDomainObj((await slot.getResult())))>0);
                }
            }
        }
        return results;
    }
}
ComparisonSide["__class"] = "gui.simulation.ComparisonSide";



