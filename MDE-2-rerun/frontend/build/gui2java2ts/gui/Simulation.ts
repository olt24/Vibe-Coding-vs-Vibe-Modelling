/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { SimulationTOP } from './SimulationTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationComponent, config } from 'gui/SimulationComponent';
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
export class Simulation extends SimulationComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Simulation" + this.uniqueIdentifier);
    }

    /**
     * Takes over suggested parameters, if the page was opened to use them (OPT-5).
     */
    public async init() {
        await super.init();
        if (SuggestionPrefill.isOffered()){
            const entries: Array<string> = (await GemListUtil.toArraySync(await SuggestionPrefill.take()));
            this.setSimulationDays(/* get */entries[0]);
            this.setSimulationHours(/* get */entries[1]);
            this.setSimulationMinutes(/* get */entries[2]);
            this.setSpeedMultiplier(/* get */entries[3]);
            this.setPackageGenerationInterval(/* get */entries[4]);
            this.setMSortingLine01(/* get */entries[5]);
            this.setMVacuumGripper02(/* get */entries[6]);
            this.setMConveyorBelt01(/* get */entries[7]);
            this.setMVacuumGripper01(/* get */entries[8]);
            this.setMMultiProcessing01(/* get */entries[9]);
            this.setMHighBay01(/* get */entries[10]);
        }
    }

    /**
     * 
     * @param {string} days
     * @param {string} hours
     * @param {string} minutes
     * @param {string} speed
     * @param {string} interval
     * @param {string} sortingLine01
     * @param {string} vacuumGripper02
     * @param {string} conveyorBelt01
     * @param {string} vacuumGripper01
     * @param {string} multiProcessing01
     * @param {string} highBay01
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isStartDisabled(days: string, hours: string, minutes: string, speed: string, interval: string, sortingLine01: string, vacuumGripper02: string, conveyorBelt01: string, vacuumGripper01: string, multiProcessing01: string, highBay01: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        const active: boolean = this.isActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
        const allowed: boolean = this.areAllowed(days, hours, minutes, speed, interval, sortingLine01, vacuumGripper02, conveyorBelt01, vacuumGripper01, multiProcessing01, highBay01, __regObsToDomainObj, __regObsToStateVar);
        return active || !allowed;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isStopDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return !this.isActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isProgressShown(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return this.isActive(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * Why the last request was rejected.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.statusOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    public isActive(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service.isRunActive();
    }

    public statusOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return service.getStatusMessage();
    }

    /**
     * Sets all eleven parameters to the defaults of SRS Table 3.2 (SIM-2).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => {
            this.setSimulationDays(RunInput.DEFAULT_DAYS);
            this.setSimulationHours(RunInput.DEFAULT_HOURS);
            this.setSimulationMinutes(RunInput.DEFAULT_MINUTES);
            this.setSpeedMultiplier(RunInput.DEFAULT_SPEED);
            this.setPackageGenerationInterval(RunInput.DEFAULT_INTERVAL);
            this.setMSortingLine01(RunInput.DEFAULT_MULTIPLIER);
            this.setMVacuumGripper02(RunInput.DEFAULT_MULTIPLIER);
            this.setMConveyorBelt01(RunInput.DEFAULT_MULTIPLIER);
            this.setMVacuumGripper01(RunInput.DEFAULT_MULTIPLIER);
            this.setMMultiProcessing01(RunInput.DEFAULT_MULTIPLIER);
            this.setMHighBay01(RunInput.DEFAULT_MULTIPLIER);
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async startSimulation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => {
            if (this.areAllowed(__regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays"), __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours"), __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval"), __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01"), __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02"), __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01"), __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01"), __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01"), __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01"), __regObsToDomainObj, __regObsToStateVar)){
                await SimulationService.executeStartRun(RunInput.whole(__regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays")), RunInput.whole(__regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours")), RunInput.whole(__regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes")), RunInput.whole(__regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier")), RunInput.decimal(__regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval")), RunInput.decimal(__regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01")), RunInput.decimal(__regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02")), RunInput.decimal(__regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01")), RunInput.decimal(__regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01")), RunInput.decimal(__regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01")), RunInput.decimal(__regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01")));
            }
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async stopSimulation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => await SimulationService.executeStopRun();
    }

    /*private*/ areAllowed(days: string, hours: string, minutes: string, speed: string, interval: string, sortingLine01: string, vacuumGripper02: string, conveyorBelt01: string, vacuumGripper01: string, multiProcessing01: string, highBay01: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunInput.isDurationValid(days, hours, minutes) && RunInput.isValid(RunInput.SPEED, speed) && RunInput.isValid(RunInput.INTERVAL, interval) && RunInput.isValid(RunInput.MULTIPLIER, sortingLine01) && RunInput.isValid(RunInput.MULTIPLIER, vacuumGripper02) && RunInput.isValid(RunInput.MULTIPLIER, conveyorBelt01) && RunInput.isValid(RunInput.MULTIPLIER, vacuumGripper01) && RunInput.isValid(RunInput.MULTIPLIER, multiProcessing01) && RunInput.isValid(RunInput.MULTIPLIER, highBay01);
    }
}
Simulation["__class"] = "gui.Simulation";




import { RunInput } from './RunInput';


import { SimulationServiceAccess } from './SimulationServiceAccess';


import { SuggestionPrefill } from './SuggestionPrefill';

