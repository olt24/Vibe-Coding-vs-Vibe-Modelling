/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Component } from '@angular/core';
import { ScheduleWatchTOP } from './ScheduleWatchTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { ScheduleWatchComponent, config } from 'gui/scheduling/ScheduleWatchComponent';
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
export class ScheduleWatch extends ScheduleWatchComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleWatch" + this.uniqueIdentifier);
    }

    /**
     * The values seen last, or null before the first look.
     */
    /*private*/ seen: string;

    /**
     * 
     * @param {string} description
     * @param {string} machine
     * @param {string} startTime
     * @param {number} duration
     * @param {DurationUnit} durationUnit
     * @param {number} repeatEvery
     * @param {RepeatUnit} repeatUnit
     * @param {boolean} exactTimeSpecified
     * @param {boolean} applyToMonitoring
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public stamp(description: string, machine: string, startTime: string, duration: number, durationUnit: DurationUnit, repeatEvery: number, repeatUnit: RepeatUnit, exactTimeSpecified: boolean, applyToMonitoring: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const now: string = description + "\n" + machine + "\n" + startTime + "\n" + duration + "\n" + durationUnit + "\n" + repeatEvery + "\n" + repeatUnit + "\n" + exactTimeSpecified + "\n" + applyToMonitoring;
        const differs: boolean = this.seen != null && !(this.seen === now);
        this.seen = now;
        if (differs && __regObsToStateVar(this.getChanged(), "_changed") != null){
            (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(__regObsToStateVar(this.getChanged(), "_changed"));
        }
        return "";
    }

    constructor() {
        super();
        if (this.seen === undefined) { this.seen = null; }
    }
}
ScheduleWatch["__class"] = "gui.scheduling.ScheduleWatch";



