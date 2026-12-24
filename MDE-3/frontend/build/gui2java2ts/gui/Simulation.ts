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
/**
 * The Simulation page (SRS SIM-1 to SIM-4): the parameter form, Start and Stop and the status of
 * the run control. The form state lives in this page and is never stored; start and stop call the
 * commands of the SimulationService singleton, whose status attributes are synchronised.
 * @class
 * @extends SimulationTOP
 */
export class Simulation extends SimulationComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.Simulation" + this.uniqueIdentifier);
    }

    /**
     * The run control singleton, or null if it is not there.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimulationService}
     */
    public findService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
    }

    /*private*/ multiplierEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string[] {
        return [__regObsToStateVar(this.getSortingLine01Entry(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01Entry"), __regObsToStateVar(this.getVacuumGripper02Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02Entry"), __regObsToStateVar(this.getConveyorBelt01Entry(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01Entry"), __regObsToStateVar(this.getVacuumGripper01Entry(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01Entry"), __regObsToStateVar(this.getMultiProcessing01Entry(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01Entry"), __regObsToStateVar(this.getHighBay01Entry(__regObsToDomainObj, __regObsToStateVar), "_highBay01Entry")];
    }

    /**
     * The first problem of the input, or null if the input is valid.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public findError(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SimulationFormRules.firstError(__regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry"), __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry"), __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry"), __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry"), __regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry"), this.multiplierEntries(__regObsToDomainObj, __regObsToStateVar));
    }

    public isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        if (s == null){
            return false;
        }
        const active: boolean = s.isRunActive();
        return active != null && active;
    }

    /**
     * Start is off while a run is active or the input is invalid.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isStartDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.isRunActive(__regObsToDomainObj, __regObsToStateVar) || this.findError(__regObsToDomainObj, __regObsToStateVar) != null;
    }

    /**
     * Stop is only on while a run is active.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isStopDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !this.isRunActive(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        if (s == null){
            return "Run control is not available.";
        }
        if (this.isRunActive(__regObsToDomainObj, __regObsToStateVar)){
            return "A run is active (run " + s.getActiveRunId() + ").";
        }
        return "No run is active.";
    }

    /**
     * The status message of the run control, e.g. the reason a start was rejected (SIM-3).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        if (s == null || s.getStatusMessage() == null){
            return "";
        }
        return s.getStatusMessage();
    }

    /**
     * Click handler of "Start run": starts a run with the entered values.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async startRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            if (this.findError(__regObsToDomainObj, __regObsToStateVar) != null){
                return;
            }
            const m: string[] = this.multiplierEntries(__regObsToDomainObj, __regObsToStateVar);
            await SimulationService.executeStartRun(/* intValue */(SimulationFormRules.parseInteger(__regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry"))|0), /* intValue */(SimulationFormRules.parseInteger(__regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry"))|0), /* intValue */(SimulationFormRules.parseInteger(__regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry"))|0), /* intValue */(SimulationFormRules.parseInteger(__regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry"))|0), /* doubleValue */SimulationFormRules.parseOneDecimal(__regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry")), /* doubleValue */SimulationFormRules.parseOneDecimal(m[0]), /* doubleValue */SimulationFormRules.parseOneDecimal(m[1]), /* doubleValue */SimulationFormRules.parseOneDecimal(m[2]), /* doubleValue */SimulationFormRules.parseOneDecimal(m[3]), /* doubleValue */SimulationFormRules.parseOneDecimal(m[4]), /* doubleValue */SimulationFormRules.parseOneDecimal(m[5]));
        };
    }

    /**
     * Click handler of "Stop run".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async stopRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (v) => {
            await SimulationService.executeStopRun();
        };
    }
}
Simulation["__class"] = "gui.Simulation";




import { SimulationFormRules } from './SimulationFormRules';

