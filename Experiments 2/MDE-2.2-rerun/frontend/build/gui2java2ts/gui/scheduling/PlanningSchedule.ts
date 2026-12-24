/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { ScheduleMachines } from '../logic/ScheduleMachines';
import { ScheduleText } from '../logic/ScheduleText';
import { Component } from '@angular/core';
import { PlanningScheduleTOP } from './PlanningScheduleTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { PlanningScheduleComponent, config } from 'gui/scheduling/PlanningScheduleComponent';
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
export class PlanningSchedule extends PlanningScheduleComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.PlanningSchedule" + this.uniqueIdentifier);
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
     * @param {string} startTime
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public start(startTime: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleText.start(startTime);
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
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public interval(every: number, unit: RepeatUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleText.interval(every, unit);
    }

    /**
     * 
     * @param {boolean} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public yesNo(value: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return value ? "yes" : "no";
    }
}
PlanningSchedule["__class"] = "gui.scheduling.PlanningSchedule";



