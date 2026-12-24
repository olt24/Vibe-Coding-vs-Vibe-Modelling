/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { RunComparison } from '../logic/RunComparison';
import { RunDetailText } from '../logic/RunDetailText';
import { ComparisonMachinesTOP } from './ComparisonMachinesTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ComparisonMachinesComponent, config } from 'gui/simulation/ComparisonMachinesComponent';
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
 * The results of every machine of one run that has one. A nested component is drawn once before
 * its run has arrived: everything accepts null.
 * @class
 * @extends ComparisonMachinesTOP
 */
export class ComparisonMachines extends ComparisonMachinesComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.ComparisonMachines" + this.uniqueIdentifier);
    }

    /*private*/ slots: Array<SimMachine>;

    /**
     * The machines with a result in line order; the same list while they are the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimMachine[]}
     */
    public async getSlots(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        const started: Array<SimMachine> = (await GemListUtil.toArraySync(await RunComparison.slotsWithResult(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")))));
        if (!await RunDetailText.sameSlots(started, this.slots)){
            this.slots = started;
        }
        return this.slots;
    }

    /**
     * Names the run whose machines are listed, so that two open sides can be told apart.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const id: string = RunDetailText.idText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")));
        return id.length === 0 ? "" : "Machines of run " + id + " - " + __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getName();
    }

    public async keyOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.machineKey(slot);
    }

    public async processedOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.processedOf(slot);
    }

    public async errorsOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.errorsOf(slot);
    }

    public async downtimeOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.downtimeMsOf(slot);
    }

    public async plantOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.plantMsOf(slot);
    }

    public async realMsOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.realMsOf(slot);
    }

    public async realSecondsOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.realSecondsOf(slot);
    }

    public async consumptionOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.consumptionOf(slot);
    }

    public async throughputOf(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunComparison.throughputOf(slot);
    }

    constructor() {
        super();
        this.slots = <any>([]);
    }
}
ComparisonMachines["__class"] = "gui.simulation.ComparisonMachines";



