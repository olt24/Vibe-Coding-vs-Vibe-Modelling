/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { CreateSchedule } from 'dtps/commands/CreateSchedule';
import { RunForm } from '../logic/RunForm';
import { ScheduleForm } from '../logic/ScheduleForm';
import { ScheduleOptions } from '../logic/ScheduleOptions';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { NewScheduleFormTOP } from './NewScheduleFormTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { NewScheduleFormComponent, config } from 'gui/scheduling/NewScheduleFormComponent';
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
export class NewScheduleForm extends NewScheduleFormComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
    }

    /*private*/ machines: Array<Option>;

    /*private*/ durationUnits: Array<Option>;

    /*private*/ repeatUnits: Array<Option>;

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async machineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.machines == null){
            this.machines = (await GemListUtil.toArraySync(await ScheduleOptions.machines()));
        }
        return this.machines;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async durationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.durationUnits == null){
            this.durationUnits = (await GemListUtil.toArraySync(await ScheduleOptions.durationUnits()));
        }
        return this.durationUnits;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async repeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.repeatUnits == null){
            this.repeatUnits = (await GemListUtil.toArraySync(await ScheduleOptions.repeatUnits()));
        }
        return this.repeatUnits;
    }

    /**
     * 
     * @param {string} problem
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasProblem(problem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return problem != null && problem.length > 0;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async createSchedule(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.create();
    }

    /**
     * Creates the schedule and clears the form, or says what keeps it from being created.
     * @private
     */
    /*private*/ async create() {
        const found: string = ScheduleForm.problem(this.getDescription(), this.getMachine(), this.getStartDate(), this.getDuration(), this.getDurationUnit(), this.getRepeatEvery(), this.getRepeatUnit());
        this.setProblem(found);
        if (found.length > 0){
            return;
        }
        await CommandManager.executeCommand<any>(new CreateSchedule(this.getDescription(), this.getMachine(), ScheduleForm.dateOfEntry(this.getStartDate()), RunForm.wholeNumber(this.getDuration()), this.getDurationUnit(), RunForm.wholeNumber(this.getRepeatEvery()), this.getRepeatUnit()));
        this.clear();
    }

    /*private*/ clear() {
        this.setDescription("");
        this.setMachine("");
        this.setStartDate("");
        this.setDuration("");
        this.setDurationUnit("MINUTES");
        this.setRepeatEvery("");
        this.setRepeatUnit("WEEKS");
    }

    constructor() {
        super();
        if (this.machines === undefined) { this.machines = null; }
        if (this.durationUnits === undefined) { this.durationUnits = null; }
        if (this.repeatUnits === undefined) { this.repeatUnits = null; }
    }
}
NewScheduleForm["__class"] = "gui.scheduling.NewScheduleForm";



