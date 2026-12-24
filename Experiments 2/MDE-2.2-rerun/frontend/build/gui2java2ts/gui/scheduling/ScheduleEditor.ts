/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { SaveSchedule } from 'dtps/commands/SaveSchedule';
import { RunForm } from '../logic/RunForm';
import { ScheduleForm } from '../logic/ScheduleForm';
import { ScheduleOptions } from '../logic/ScheduleOptions';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ScheduleEditorTOP } from './ScheduleEditorTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleEditorComponent, config } from 'gui/scheduling/ScheduleEditorComponent';
import { OnDestroy } from '@angular/core';
import { GemListUtil } from '@umlp/commonj2ts';
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { GemIdentifiable } from '@umlp/commonj2ts';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class ScheduleEditor extends ScheduleEditorComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
    }

    /*private*/ machines: Array<Option>;

    /*private*/ durationUnits: Array<Option>;

    /*private*/ repeatUnits: Array<Option>;

    /*private*/ ready: boolean;

    /*private*/ copied: boolean;

    /**
     * 
     */
    public async init() {
        await super.init();
        this.ready = true;
        this.copy();
    }

    /**
     * The schedule may arrive after the editor has been set up.
     * @param {Schedule} schedule
     */
    public setSchedule(schedule: Schedule) {
        super.setSchedule(schedule);
        this.copy();
    }

    /*private*/ copy() {
        const schedule: Schedule = this.getSchedule();
        if (!this.ready || this.copied || schedule == null){
            return;
        }
        this.copied = true;
        this.setDescription(schedule.getDescription());
        this.setMachine(schedule.getMachine());
        this.setStartDate(schedule.getStartTime().substring(0, 10));
        this.setStartTime(schedule.getStartTime().substring(11, 16));
        this.setDuration("" + schedule.getDuration());
        this.setDurationUnit(/* Enum.name */DurationUnit[schedule.getDurationUnit()]);
        this.setRepeatEvery("" + schedule.getRepeatEvery());
        this.setRepeatUnit(/* Enum.name */RepeatUnit[schedule.getRepeatUnit()]);
        this.setApplyToMonitoring(schedule.isApplyToMonitoring());
    }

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
     * Takes over the time of day of a suggested slot; saving then confirms the schedule.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pickSlot(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return (time) => {
            this.setStartTime(time);
            this.setTimeWasPicked(true);
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async saveChanges(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => await this.store();
    }

    /**
     * Saves the schedule and closes the editor, or says what keeps it from being saved.
     * @private
     */
    /*private*/ async store() {
        const found: string = ScheduleForm.editProblem(this.getDescription(), this.getMachine(), this.getStartDate(), this.getStartTime(), this.getDuration(), this.getDurationUnit(), this.getRepeatEvery(), this.getRepeatUnit());
        this.setProblem(found);
        if (found.length > 0){
            return;
        }
        await CommandManager.executeCommand<any>(new SaveSchedule(this.getSchedule().getGemId(), this.getDescription(), this.getMachine(), ScheduleForm.dateOfEntry(this.getStartDate()), ScheduleForm.timeOfEntry(this.getStartTime()), RunForm.wholeNumber(this.getDuration()), this.getDurationUnit(), RunForm.wholeNumber(this.getRepeatEvery()), this.getRepeatUnit(), this.isApplyToMonitoring(), this.isTimeWasPicked()));
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.getDone());
    }

    constructor() {
        super();
        if (this.machines === undefined) { this.machines = null; }
        if (this.durationUnits === undefined) { this.durationUnits = null; }
        if (this.repeatUnits === undefined) { this.repeatUnits = null; }
        if (this.ready === undefined) { this.ready = false; }
        if (this.copied === undefined) { this.copied = false; }
    }
}
ScheduleEditor["__class"] = "gui.scheduling.ScheduleEditor";



