/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { DeleteSchedule } from 'dtps/commands/DeleteSchedule';
import { ScheduleMachines } from '../logic/ScheduleMachines';
import { ScheduleText } from '../logic/ScheduleText';
import { CommandManager } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
import { ScheduleDetailsTOP } from './ScheduleDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleDetailsComponent, config } from 'gui/scheduling/ScheduleDetailsComponent';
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
export class ScheduleDetails extends ScheduleDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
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

    /**
     * 
     * @param {boolean} exactTimeSpecified
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isUnconfirmed(exactTimeSpecified: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return exactTimeSpecified != null && !exactTimeSpecified;
    }

    /**
     * Closes first, so that nothing shows a schedule that is gone.
     * @param {Schedule} schedule
     * @param {*} done
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async removeSchedule(schedule: Schedule, done: (p1: void) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(schedule);
        return async (event) => {
            const id: number = schedule.getGemId();
            (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(done);
            await CommandManager.executeCommand<any>(new DeleteSchedule(id));
        };
    }
}
ScheduleDetails["__class"] = "gui.scheduling.ScheduleDetails";



