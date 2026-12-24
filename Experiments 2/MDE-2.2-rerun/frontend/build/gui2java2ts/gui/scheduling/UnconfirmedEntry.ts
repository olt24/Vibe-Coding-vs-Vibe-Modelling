/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { Schedule } from 'dtps/Schedule';
import { ScheduleMachines } from '../logic/ScheduleMachines';
import { ScheduleText } from '../logic/ScheduleText';
import { Component } from '@angular/core';
import { UnconfirmedEntryTOP } from './UnconfirmedEntryTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { UnconfirmedEntryComponent, config } from 'gui/scheduling/UnconfirmedEntryComponent';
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
export class UnconfirmedEntry extends UnconfirmedEntryComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.UnconfirmedEntry" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} key
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public machineName(key: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleMachines.displayName(key);
    }

    /**
     * 
     * @param {number} duration
     * @param {DurationUnit} unit
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public duration(duration: number, unit: DurationUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleText.duration(duration, unit);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {*} edit
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public requestEdit(schedule: Schedule, edit: (p1: Schedule) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(schedule);
        return (event) => (target => (typeof target === 'function') ? target(schedule) : (<any>target).accept(schedule))(edit);
    }
}
UnconfirmedEntry["__class"] = "gui.scheduling.UnconfirmedEntry";



