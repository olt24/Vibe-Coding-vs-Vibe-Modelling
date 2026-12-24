/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { RunDetailsFormat } from '../logic/RunDetailsFormat';
import { Component } from '@angular/core';
import { SlotDetailsTOP } from './SlotDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SlotDetailsComponent, config } from 'gui/simulation/SlotDetailsComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { SlotState } from 'dtps/SlotState';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class SlotDetails extends SlotDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.simulation.SlotDetails" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSlotKey(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await RunDetailsFormat.slotKey(__regObsToDomainObj((await slot.getConfig())).getProcessName());
    }

    /**
     * A slot that has not started has no result and has processed nothing.
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getProcessedText(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        const total: number = __regObsToDomainObj((await slot.getConfig())).getRedPackagesCount() + __regObsToDomainObj((await slot.getConfig())).getBluePackagesCount();
        let processed: number = 0;
        if (await slot.getResultGem().isPresent()){
            processed = this.processedOf(__regObsToDomainObj((await slot.getResult())), __regObsToDomainObj, __regObsToStateVar);
        }
        return processed + " of " + total + " workpieces";
    }

    /**
     * 
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStateText(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return /* Enum.name */SlotState[slot.getCurrentState()];
    }

    /**
     * 
     * @param {boolean} logOpen
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isLogShown(logOpen: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return logOpen != null && logOpen;
    }

    /**
     * 
     * @param {boolean} logOpen
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLogToggleLabel(logOpen: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.isLogShown(logOpen, __regObsToDomainObj, __regObsToStateVar) ? "Hide log" : "Show log";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public toggleLog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setLogOpen(!this.isLogShown(__regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen"), __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {SimMachine} slot
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLogText(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        const log: string = RunDetailsFormat.visibleLog(slot.getActionLog());
        return /* isEmpty */(log.length === 0) ? "No log lines yet" : log;
    }

    /**
     * A method of its own with the result as parameter, so that the view follows changes of the result.
     * @param {SimMachineResult} result
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {number}
     * @private
     */
    /*private*/ processedOf(result: SimMachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(result);
        return result.getProcessedPackagesCount();
    }
}
SlotDetails["__class"] = "gui.simulation.SlotDetails";



