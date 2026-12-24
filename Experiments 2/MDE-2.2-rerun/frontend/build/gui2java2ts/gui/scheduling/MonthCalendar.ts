/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { CalendarDates } from '../logic/CalendarDates';
import { RunForm } from '../logic/RunForm';
import { ScheduleCalendar } from '../logic/ScheduleCalendar';
import { Component } from '@angular/core';
import { MonthCalendarTOP } from './MonthCalendarTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MonthCalendarComponent, config } from 'gui/scheduling/MonthCalendarComponent';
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
export class MonthCalendar extends MonthCalendarComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
    }

    /**
     * 
     */
    public async init() {
        await super.init();
        this.showMonthOfToday();
    }

    /**
     * Today in the local time of the browser (I-7), {@code yyyy-MM-dd}; replaced in tests.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public today(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const now: Date = ((() => { 
  const now = new Date(); 
  return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds(), now.getMilliseconds())); 
})())
;
        return CalendarDates.date(/* getYear */now
.getUTCFullYear()
, /* getMonthValue */(
now
.getUTCMonth() + 1)
, /* getDayOfMonth */now
.getUTCDate()
);
    }

    /*private*/ showMonthOfToday() {
        const today: string = this.today();
        this.setYear(RunForm.wholeNumber(today.substring(0, 4)));
        this.setMonth(RunForm.wholeNumber(today.substring(5, 7)));
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public previousMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            if (__regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month") > 1){
                this.setMonth(__regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month") - 1);
            } else if (__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year") > 1){
                this.setYear(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year") - 1);
                this.setMonth(12);
            }
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public nextMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            if (__regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month") < 12){
                this.setMonth(__regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month") + 1);
            } else {
                this.setYear(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year") + 1);
                this.setMonth(1);
            }
        };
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
        return (event) => this.showMonthOfToday();
    }

    /**
     * 
     * @param {number} year
     * @param {number} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public title(year: number, month: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleCalendar.title(year, month);
    }

    /**
     * 
     * @param {number} year
     * @param {number} month
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async weeks(year: number, month: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleCalendar.weeks(year, month)));
    }

    /**
     * 
     * @param {number} year
     * @param {number} month
     * @param {string} week
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async cells(year: number, month: number, week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await ScheduleCalendar.cells(year, month, week)));
    }
}
MonthCalendar["__class"] = "gui.scheduling.MonthCalendar";



