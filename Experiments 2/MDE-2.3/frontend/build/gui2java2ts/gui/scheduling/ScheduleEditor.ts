/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { MonthView } from '../logic/MonthView';
import { ScheduleInput } from '../logic/ScheduleInput';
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

    /**
     * The identifier of the schedule whose stored values the fields have been given.
     */
    /*private*/ filledFrom: number;

    /**
     * Whether a suggested slot has been picked, which confirms the schedule when it is saved.
     */
    /*private*/ timePicked: boolean;

    /**
     * Gives the fields the stored values when the schedule arrives. That can be after {@code init}: in a
     * dialog the component may be created before the value of its parameter is there. A later hand-over of the
     * same schedule leaves the fields alone, so that what the user has typed stays.
     * @param {Schedule} schedule
     */
    public setSchedule(schedule: Schedule) {
        super.setSchedule(schedule);
        if (schedule != null && schedule.getGemId() !== this.filledFrom){
            this.filledFrom = schedule.getGemId();
            this.timePicked = false;
            this.fill(ScheduleInput.of(schedule));
        }
    }

    /*private*/ fill(stored: ScheduleInput) {
        this.setDescription(stored.description);
        this.setMachine(stored.machine);
        this.setStartDate(stored.startDate);
        this.setStartTime(stored.startTime);
        this.setDuration(stored.duration);
        this.setDurationUnit(stored.durationUnit);
        this.setInterval(stored.interval);
        this.setIntervalUnit(stored.intervalUnit);
        this.setApplyToMonitoring(stored.applyToMonitoring);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        {
            let array = (await GemListUtil.toArraySync(await ScheduleInput.machineKeys()));
            for(let index = 0; index < array.length; index++) {
                let key = array[index];
                {
                    /* add */(options.push(new Option(key, await MonthView.machineName(key)))>0);
                }
            }
        }
        return options;
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.unitOptions((await GemListUtil.toArraySync((await ScheduleInput.durationUnits()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async getIntervalUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return (await GemListUtil.toArraySync(await this.unitOptions((await GemListUtil.toArraySync((await ScheduleInput.repeatUnits()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {string} formMessage
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasMessage(formMessage: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return formMessage != null && !/* isEmpty */(formMessage.length === 0);
    }

    /**
     * Saves the fields and closes, or says why they cannot be saved.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async submit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const input: ScheduleInput = this.values(__regObsToDomainObj, __regObsToStateVar);
            const problem: string = await input.editProblem();
            this.setFormMessage(problem);
            if (/* isEmpty */(problem.length === 0)){
                await CommandManager.executeCommand<any>(input.saveCommand(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getGemId(), this.timePicked));
                (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getClosed(), "_closed"));
            }
        };
    }

    /**
     * Takes the time of day of a suggested slot; the date stays as entered.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pickTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return (time) => {
            const date: string = ScheduleInput.dateOf(__regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate"));
            this.setStartTime((date.length === 10 ? date : "1970-01-01") + "T" + time);
            this.timePicked = true;
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public cancel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getClosed(), "_closed"));
    }

    /*private*/ values(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): ScheduleInput {
        const input: ScheduleInput = new ScheduleInput();
        input.description = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
        input.machine = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        input.startDate = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        input.startTime = __regObsToStateVar(this.getStartTime(__regObsToDomainObj, __regObsToStateVar), "_startTime");
        input.duration = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        input.durationUnit = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        input.interval = __regObsToStateVar(this.getInterval(__regObsToDomainObj, __regObsToStateVar), "_interval");
        input.intervalUnit = __regObsToStateVar(this.getIntervalUnit(__regObsToDomainObj, __regObsToStateVar), "_intervalUnit");
        input.applyToMonitoring = __regObsToStateVar(this.isApplyToMonitoring(__regObsToDomainObj, __regObsToStateVar), "_applyToMonitoring") != null && __regObsToStateVar(this.isApplyToMonitoring(__regObsToDomainObj, __regObsToStateVar), "_applyToMonitoring");
        return input;
    }

    /*private*/ async unitOptions(units: Array<string>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        const options: Array<Option> = <any>([]);
        for(let index = 0; index < units.length; index++) {
            let unit = units[index];
            {
                /* add */(options.push(new Option(unit, unit.toLowerCase()))>0);
            }
        }
        return options;
    }

    constructor() {
        super();
        if (this.filledFrom === undefined) { this.filledFrom = 0; }
        if (this.timePicked === undefined) { this.timePicked = false; }
    }
}
ScheduleEditor["__class"] = "gui.scheduling.ScheduleEditor";



