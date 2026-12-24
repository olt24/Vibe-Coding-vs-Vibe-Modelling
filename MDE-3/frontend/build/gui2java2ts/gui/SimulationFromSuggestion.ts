/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { OptimizationService } from 'ftdt/OptimizationService';
import { SimulationService } from 'ftdt/SimulationService';
import { Suggestion } from 'ftdt/Suggestion';
import { Component } from '@angular/core';
import { SimulationFromSuggestionTOP } from './SimulationFromSuggestionTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SimulationFromSuggestionComponent, config } from 'gui/SimulationFromSuggestionComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { Goal } from 'ftdt/Goal';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The Simulation page with the form prefilled from a suggestion (SRS OPT-5). The start and stop
 * code is the one of {@link Simulation}, which cannot be shared because both are page classes.
 * The suggestion is loaded with the optional lookup, so an unknown id is not an error; the values
 * are copied into the eleven form entries and the request the suggestion belongs to is deleted,
 * because the page of the results hands the request over instead of deleting it.
 * @class
 * @extends SimulationFromSuggestionTOP
 */
export class SimulationFromSuggestion extends SimulationFromSuggestionComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.SimulationFromSuggestion" + this.uniqueIdentifier);
    }

    /*private*/ found: boolean;

    /*private*/ goalText: string;

    /**
     * Replaces the generated initialisation of the suggestion: an unknown id is not an error.
     */
    async initSuggestion() {
        this.found = false;
        if (this._suggestionSetExternally){
            this.found = true;
            await this.takeValues(this.getSuggestion());
            this.initDaysEntry();
            return;
        }
        const id: number = this.gui_SimulationFromSuggestion_suggestion_RoutingId;
        if (id != null){
            const opt: (Suggestion | null) = await FtdtManager.suggestionOpt(id);
            if ((opt != null)){
                const s: Suggestion = ((v) => { if (v == null) throw new Error('NoSuchElementException'); return v; })(opt);
                this.setSuggestionInternal(s);
                this.found = true;
                await this.takeValues(s);
                this.initDaysEntry();
                await this.deleteOwner(s);
                return;
            }
        }
        this.setSuggestionInternal((await FtdtManager.suggestionBuilder()));
        this.initDaysEntry();
    }

    /**
     * Copies the values of the suggestion into the entries of the form.
     * @param {Suggestion} s
     * @private
     */
    /*private*/ async takeValues(s: Suggestion) {
        this.goalText = "Values of the suggestion for the goal: " + this.goalName(s);
        this.setDaysEntry(SuggestionRules.wholeEntry(s.getSimulationDays()));
        this.setHoursEntry(SuggestionRules.wholeEntry(s.getSimulationHours()));
        this.setMinutesEntry(SuggestionRules.wholeEntry(s.getSimulationMinutes()));
        this.setSpeedEntry(SuggestionRules.wholeEntry(s.getSpeedMultiplier()));
        this.setIntervalEntry(SuggestionRules.decimalEntry(s.getPackageGenerationInterval()));
        const m: Array<number> = (await GemListUtil.toArraySync(await s.getMachinePowerMultipliersList()));
        this.setSortingLine01Entry(SuggestionRules.decimalEntry(/* get */m[0]));
        this.setVacuumGripper02Entry(SuggestionRules.decimalEntry(/* get */m[1]));
        this.setConveyorBelt01Entry(SuggestionRules.decimalEntry(/* get */m[2]));
        this.setVacuumGripper01Entry(SuggestionRules.decimalEntry(/* get */m[3]));
        this.setMultiProcessing01Entry(SuggestionRules.decimalEntry(/* get */m[4]));
        this.setHighBay01Entry(SuggestionRules.decimalEntry(/* get */m[5]));
    }

    /*private*/ goalName(s: Suggestion, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(s);
        if (s.getGoal() === Goal.MAX_PACKAGES_PER_HOUR){
            return SuggestionRules.goalLabel(0);
        }
        if (s.getGoal() === Goal.MIN_ENERGY_PER_HOUR){
            return SuggestionRules.goalLabel(1);
        }
        return SuggestionRules.goalLabel(2);
    }

    /**
     * Deletes the request the suggestion belongs to; the suggestion carries its ID.
     * @param {Suggestion} s
     * @private
     */
    /*private*/ async deleteOwner(s: Suggestion) {
        const owner: number = s.getRequestId();
        if (owner !== 0){
            await OptimizationService.executeDiscardRequest(owner);
        }
    }

    public getSuggestionText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToStateVar(this.getHighBay01Entry(__regObsToDomainObj, __regObsToStateVar), "_highBay01Entry");
        return this.found ? this.goalText : "Suggestion not found";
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

    constructor() {
        super();
        this.found = false;
        this.goalText = "";
    }
}
SimulationFromSuggestion["__class"] = "gui.SimulationFromSuggestion";




import { SimulationFormRules } from './SimulationFormRules';


import { SuggestionRules } from './SuggestionRules';

