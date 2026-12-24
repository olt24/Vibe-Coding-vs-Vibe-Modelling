/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { CalendarMath } from '../logic/CalendarMath';
import { MonthView } from '../logic/MonthView';
import { ScheduleCsv } from '../logic/ScheduleCsv';
import { ScheduleLists } from '../logic/ScheduleLists';
import { Component } from '@angular/core';
import { SchedulingOverviewTOP } from './SchedulingOverviewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SchedulingOverviewComponent, config } from 'gui/scheduling/SchedulingOverviewComponent';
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
export class SchedulingOverview extends SchedulingOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
    }

    /**
     * Shows the current month.
     */
    public async init() {
        await super.init();
        this.setShownMonth(MonthView.monthOf(this.today()));
    }

    /**
     * The local date and time as {@code yyyy-MM-ddTHH:mm} (interpretation I-7); tests replace it.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    now(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const time: Date = ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
;
        return CalendarMath.formatDate(/* getYear */new Date(time)
.getUTCFullYear()
, /* getMonthValue */(
new Date(time)
.getUTCMonth() + 1)
, /* getDayOfMonth */new Date(time)
.getUTCDate()
) + "T" + CalendarMath.formatTime(/* getHour */new Date(time)
.getUTCHours()
 * 60 + /* getMinute */new Date(time)
.getUTCMinutes()
);
    }

    /*private*/ today(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.now(__regObsToDomainObj, __regObsToStateVar).substring(0, 10);
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getUpcoming(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleLists.upcoming((await GemListUtil.toArraySync((await this.followed(schedules, __regObsToDomainObj, __regObsToStateVar)))), this.now(__regObsToDomainObj, __regObsToStateVar))));
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getUnconfirmed(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleLists.unconfirmed((await GemListUtil.toArraySync((await this.followed(schedules, __regObsToDomainObj, __regObsToStateVar)))))));
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getSideTitle(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await MonthView.machineName(schedule.getMachine()) + ": " + schedule.getDescription();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDurationText(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return ScheduleLists.durationText(schedule);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getNextText(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return ScheduleLists.nextText(schedule, this.now(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(schedule);
        return (event) => this.open(schedule, false);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openEditor(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(schedule);
        return (event) => this.open(schedule, true);
    }

    /**
     * The edit action of the details; an event handler can be bound in one place of a view only.
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public switchToEditor(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(schedule);
        return (event) => this.open(schedule, true);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    /**
     * 
     * @param {boolean} editing
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isEditorShown(editing: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return editing != null && editing;
    }

    /**
     * The schedule the dialog shows: none or one.
     * @param {Schedule[]} schedules
     * @param {number} selectedId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getChosen(schedules: Array<Schedule>, selectedId: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await ScheduleCsv.withId(schedules, selectedId)));
    }

    /*private*/ open(schedule: Schedule, edit: boolean) {
        this.setSelectedId(schedule.getGemId());
        this.setEditing(edit);
        this.setDetailsOpen(true);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showPrevious(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setShownMonth(MonthView.shifted(__regObsToStateVar(this.getShownMonth(__regObsToDomainObj, __regObsToStateVar), "_shownMonth"), -1));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showNext(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setShownMonth(MonthView.shifted(__regObsToStateVar(this.getShownMonth(__regObsToDomainObj, __regObsToStateVar), "_shownMonth"), 1));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public showToday(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setShownMonth(MonthView.monthOf(this.today(__regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * 
     * @param {string} shownMonth
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getMonthTitle(shownMonth: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return MonthView.title(shownMonth);
    }

    /**
     * 
     * @param {string} shownMonth
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDays(shownMonth: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await MonthView.days(shownMonth)));
    }

    /**
     * 
     * @param {string} day
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDayNumber(day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return MonthView.dayNumberText(day);
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {string} day
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     */
    public async getSchedulesOn(schedules: Array<Schedule>, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return (await GemListUtil.toArraySync(await MonthView.schedulesOn((await GemListUtil.toArraySync((await ScheduleCsv.inOrderOfCreation((await GemListUtil.toArraySync((await this.followed(schedules, __regObsToDomainObj, __regObsToStateVar)))))))), day)));
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getCsv(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await ScheduleCsv.text((await GemListUtil.toArraySync((await this.followed(schedules, __regObsToDomainObj, __regObsToStateVar)))));
    }

    /**
     * The schedules, each of them walked over here, so that what a view builds from them is built again when one
     * of them changes; the plain helpers register nothing. The method has to return a value: the transpiled
     * code does not let a method without one register anything.
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Schedule[]}
     * @private
     */
    /*private*/ async followed(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (schedules != null){
            for (let schedule of schedules) {
                __regObsToDomainObj(schedule);
                {
                    this.isConfirmed(schedule, __regObsToDomainObj, __regObsToStateVar);
                }
            }
        }
        return schedules;
    }

    /*private*/ isConfirmed(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return schedule.isExactTimeSpecified();
    }

    constructor() {
        super();
    }
}
SchedulingOverview["__class"] = "gui.scheduling.SchedulingOverview";
SchedulingOverview["__interfaces"] = ["dtps.DtpsObserver"];




