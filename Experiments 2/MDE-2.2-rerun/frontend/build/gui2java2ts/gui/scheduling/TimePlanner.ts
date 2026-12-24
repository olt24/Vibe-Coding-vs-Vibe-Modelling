/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Schedule } from 'dtps/Schedule';
import { LocalNow } from '../logic/LocalNow';
import { ScheduleOptions } from '../logic/ScheduleOptions';
import { Timeline } from '../logic/Timeline';
import { TimelineChart } from '../logic/TimelineChart';
import { TimeSeriesData } from '@umlp/charts';
import { Option } from '@umlp/input';
import { Component } from '@angular/core';
import { TimePlannerTOP } from './TimePlannerTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { TimePlannerComponent, config } from 'gui/scheduling/TimePlannerComponent';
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
export class TimePlanner extends TimePlannerComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.TimePlanner" + this.uniqueIdentifier);
    }

    /*private*/ machines: Array<Option>;

    /**
     * Today in the local time of the browser (I-7), {@code yyyy-MM-dd}; replaced in tests.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public today(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return LocalNow.text().substring(0, 10);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {Option[]}
     */
    public async machineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (this.machines == null){
            this.machines = (await GemListUtil.toArraySync(await ScheduleOptions.machines()));
        }
        return this.machines;
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public headline(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return Timeline.title(machine, this.today(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {TimeSeriesData}
     */
    public timeline(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        return TimelineChart.data(machine, this.today(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public bestLine(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return Timeline.line(machine, this.today(__regObsToDomainObj, __regObsToStateVar), 0);
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public secondLine(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return Timeline.line(machine, this.today(__regObsToDomainObj, __regObsToStateVar), 1);
    }

    /**
     * Records a draft on this view; nothing is sent.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public applyBest(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDraft(Timeline.draft(machine, this.today(__regObsToDomainObj, __regObsToStateVar), 0));
    }

    /**
     * 
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public applySecond(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDraft(Timeline.draft(machine, this.today(__regObsToDomainObj, __regObsToStateVar), 1));
    }

    /**
     * 
     * @param {string} draft
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasDraft(draft: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return draft != null && draft.length > 0;
    }

    /**
     * 
     * @param {Schedule[]} schedules
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasNone(schedules: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return schedules == null || /* isEmpty */(schedules.length == 0);
    }

    constructor() {
        super();
        if (this.machines === undefined) { this.machines = null; }
    }
}
TimePlanner["__class"] = "gui.scheduling.TimePlanner";



