/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { ScheduleDetailText } from '../logic/ScheduleDetailText';
import { ScheduleDetailsTOP } from './ScheduleDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { Component } from '@angular/core';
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
/**
 * The details of one schedule. The texts are in {@code gui.logic.ScheduleDetailText}; this class reads
 * the schedule, so that the view redraws when it changes. A nested component is drawn once before its
 * schedule has arrived: everything accepts null and an empty placeholder.
 * @class
 * @extends ScheduleDetailsTOP
 */
export class ScheduleDetails extends ScheduleDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
    }

    public getDescriptionLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.descriptionLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getMachineLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.machineLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getStartLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.startLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getDurationLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.durationLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getIntervalLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.intervalLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getMonitoringLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.monitoringLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    public getHintLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return ScheduleDetailText.hintLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")));
    }

    /**
     * The hint is drawn only while the schedule's time is not confirmed.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasHint(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return ScheduleDetailText.hintLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule"))).length > 0;
    }
}
ScheduleDetails["__class"] = "gui.scheduling.ScheduleDetails";



