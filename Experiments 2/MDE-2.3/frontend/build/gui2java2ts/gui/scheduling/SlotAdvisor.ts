/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SlotSuggestions } from '../logic/SlotSuggestions';
import { GemLineChartData } from '@umlp/charts';
import { GemLineChartEntry } from '@umlp/charts';
import { Component } from '@angular/core';
import { SlotAdvisorTOP } from './SlotAdvisorTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SlotAdvisorComponent, config } from 'gui/scheduling/SlotAdvisorComponent';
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
export class SlotAdvisor extends SlotAdvisorComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.SlotAdvisor" + this.uniqueIdentifier);
    }

    /**
     * The window the chart data was built for.
     */
    /*private*/ chartWindow: string;

    /*private*/ chartData: GemLineChartData;

    /**
     * 
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasWindow(peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return SlotSuggestions.isWindow(peakStart, peakEnd);
    }

    /**
     * 
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public lacksWindow(peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !SlotSuggestions.isWindow(peakStart, peakEnd);
    }

    /**
     * The profile of a day and the peak window; the same object as long as the window stays.
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemLineChartData}
     */
    public async getProfileData(peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        const start: number = SlotSuggestions.minuteOfDay(peakStart);
        const end: number = SlotSuggestions.minuteOfDay(peakEnd);
        const window: string = start + " " + end;
        if (start >= 0 && end >= 0 && !(window === this.chartWindow)){
            const entries: Array<GemLineChartEntry> = <any>([]);
            /* add */(entries.push(this.series("Throughput %", (await GemListUtil.toArraySync((await SlotSuggestions.profile(start, end)))), "#2f6fdf", __regObsToDomainObj, __regObsToStateVar))>0);
            /* add */(entries.push(this.series("Peak window", (await GemListUtil.toArraySync((await SlotSuggestions.windowProfile(start, end)))), "#d9822b", __regObsToDomainObj, __regObsToStateVar))>0);
            const data: GemLineChartData = new GemLineChartData(entries, (await GemListUtil.toArraySync(await SlotSuggestions.profileTimes())));
            if (!(window === this.chartWindow)){
                this.chartData = data;
                this.chartWindow = window;
            }
        }
        return this.chartData;
    }

    /**
     * 
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getBestText(duration: string, durationUnit: string, peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const slots: SlotSuggestions = await SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
        return slots == null ? "" : slots.bestText();
    }

    /**
     * 
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasAlternative(duration: string, durationUnit: string, peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        const slots: SlotSuggestions = await SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
        return slots != null && slots.hasAlternative();
    }

    /**
     * 
     * @param {string} duration
     * @param {string} durationUnit
     * @param {string} peakStart
     * @param {string} peakEnd
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getAlternativeText(duration: string, durationUnit: string, peakStart: string, peakEnd: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const slots: SlotSuggestions = await SlotSuggestions.of(peakStart, peakEnd, duration, durationUnit);
        return slots == null ? "" : slots.alternativeText();
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async pickBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const slots: SlotSuggestions = await this.current(__regObsToDomainObj, __regObsToStateVar);
            if (slots != null){
                (target => (typeof target === 'function') ? target(slots.bestTime()) : (<any>target).accept(slots.bestTime()))(__regObsToStateVar(this.getPicked(), "_picked"));
            }
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async pickAlternative(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (event) => {
            const slots: SlotSuggestions = await this.current(__regObsToDomainObj, __regObsToStateVar);
            if (slots != null){
                (target => (typeof target === 'function') ? target(slots.alternativeTime()) : (<any>target).accept(slots.alternativeTime()))(__regObsToStateVar(this.getPicked(), "_picked"));
            }
        };
    }

    /*private*/ async current(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SlotSuggestions> {
        return await SlotSuggestions.of(__regObsToStateVar(this.getPeakStart(__regObsToDomainObj, __regObsToStateVar), "_peakStart"), __regObsToStateVar(this.getPeakEnd(__regObsToDomainObj, __regObsToStateVar), "_peakEnd"), __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration"), __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit"));
    }

    /*private*/ series(label: string, values: Array<number>, colour: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemLineChartEntry {
        return new GemLineChartEntry(label, values, colour, colour, colour);
    }

    constructor() {
        super();
        if (this.chartWindow === undefined) { this.chartWindow = null; }
        if (this.chartData === undefined) { this.chartData = null; }
    }
}
SlotAdvisor["__class"] = "gui.scheduling.SlotAdvisor";



