/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { MonthView } from '../logic/MonthView';
import { Component } from '@angular/core';
import { CalendarEntryTOP } from './CalendarEntryTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { CalendarEntryComponent, config } from 'gui/scheduling/CalendarEntryComponent';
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
export class CalendarEntry extends CalendarEntryComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public select(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getSelected(), "_selected"));
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {string} day
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getTimes(schedule: Schedule, day: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(schedule);
        return (await GemListUtil.toArraySync(await MonthView.times(schedule, day)));
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {string} time
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getLabel(schedule: Schedule, time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await MonthView.label(schedule, time);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isSortingLine(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "sortingLine" === schedule.getMachine();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isFirstGripper(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "vacuumGripper1" === schedule.getMachine();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isConveyorBelt(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "conveyorBelt" === schedule.getMachine();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isSecondGripper(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "vacuumGripper2" === schedule.getMachine();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isMultiProcessing(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "multiProcessing" === schedule.getMachine();
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isHighBay(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(schedule);
        return "highBay" === schedule.getMachine();
    }
}
CalendarEntry["__class"] = "gui.scheduling.CalendarEntry";



