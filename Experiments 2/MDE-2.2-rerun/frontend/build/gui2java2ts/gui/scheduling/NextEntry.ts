/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { LocalNow } from '../logic/LocalNow';
import { ScheduleLists } from '../logic/ScheduleLists';
import { ScheduleMachines } from '../logic/ScheduleMachines';
import { ScheduleText } from '../logic/ScheduleText';
import { Component } from '@angular/core';
import { NextEntryTOP } from './NextEntryTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { NextEntryComponent, config } from 'gui/scheduling/NextEntryComponent';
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
export class NextEntry extends NextEntryComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.NextEntry" + this.uniqueIdentifier);
    }

    /**
     * {@code yyyy-MM-ddTHH:mm:ss}; replaced in tests.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public now(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return LocalNow.text();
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
     * @param {string} startTime
     * @param {number} every
     * @param {RepeatUnit} unit
     * @param {number} ticks
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public upcoming(startTime: string, every: number, unit: RepeatUnit, ticks: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleLists.nextText(startTime, every, unit, this.now(__regObsToDomainObj, __regObsToStateVar));
    }
}
NextEntry["__class"] = "gui.scheduling.NextEntry";



