/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Component } from '@angular/core';
import { SimulationParameterFormTOP } from './SimulationParameterFormTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationParameterFormComponent, config } from 'gui/SimulationParameterFormComponent';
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
 * The run parameter form (SRS Table 3.2, SIM-1, SIM-2): eleven text entries, the checks of their
 * ranges, the durations they imply and "Restore defaults". The entries are two-way bound to the
 * page that uses the form, so setting them here also sets them there. Parsing and checking is in
 * {@link SimulationFormRules}.
 * @class
 * @extends SimulationParameterFormTOP
 */
export class SimulationParameterForm extends SimulationParameterFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.SimulationParameterForm" + this.uniqueIdentifier);
    }

    /**
     * The six multiplier entries in process order (SRS Table 1.2).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {java.lang.String[]}
     */
    public getMultiplierEntries(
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
        return SimulationFormRules.firstError(__regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry"), __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry"), __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry"), __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry"), __regObsToStateVar(this.getIntervalEntry(__regObsToDomainObj, __regObsToStateVar), "_intervalEntry"), this.getMultiplierEntries(__regObsToDomainObj, __regObsToStateVar));
    }

    public hasError(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.findError(__regObsToDomainObj, __regObsToStateVar) != null;
    }

    public getErrorText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const error: string = this.findError(__regObsToDomainObj, __regObsToStateVar);
        return error == null ? "" : error;
    }

    /**
     * "Simulated duration T: 150 minutes" (SIM-2).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Simulated duration T: " + SimulationFormRules.durationText(__regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry"), __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry"), __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry"));
    }

    /**
     * "Real duration: 4500 seconds" = T x 60 / s (SIM-2).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getRealDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Real duration: " + SimulationFormRules.realDurationText(__regObsToStateVar(this.getDaysEntry(__regObsToDomainObj, __regObsToStateVar), "_daysEntry"), __regObsToStateVar(this.getHoursEntry(__regObsToDomainObj, __regObsToStateVar), "_hoursEntry"), __regObsToStateVar(this.getMinutesEntry(__regObsToDomainObj, __regObsToStateVar), "_minutesEntry"), __regObsToStateVar(this.getSpeedEntry(__regObsToDomainObj, __regObsToStateVar), "_speedEntry"));
    }

    /**
     * Click handler of "Restore defaults": sets all eleven entries in one action.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v: void) => {
            this.setDaysEntry(SimulationFormRules.DEFAULT_DAYS);
            this.setHoursEntry(SimulationFormRules.DEFAULT_HOURS);
            this.setMinutesEntry(SimulationFormRules.DEFAULT_MINUTES);
            this.setSpeedEntry(SimulationFormRules.DEFAULT_SPEED);
            this.setIntervalEntry(SimulationFormRules.DEFAULT_INTERVAL);
            this.setSortingLine01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
            this.setVacuumGripper02Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
            this.setConveyorBelt01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
            this.setVacuumGripper01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
            this.setMultiProcessing01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
            this.setHighBay01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        };
    }
}
SimulationParameterForm["__class"] = "gui.SimulationParameterForm";




import { SimulationFormRules } from './SimulationFormRules';

