/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SlotAdvisor } from '../logic/SlotAdvisor';
import { SlotChart } from '../logic/SlotChart';
import { GemLineChartData } from '@umlp/charts';
import { Component } from '@angular/core';
import { SlotSuggestionsTOP } from './SlotSuggestionsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { SlotSuggestionsComponent, config } from 'gui/scheduling/SlotSuggestionsComponent';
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
export class SlotSuggestions extends SlotSuggestionsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.scheduling.SlotSuggestions" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isWindow(from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return SlotAdvisor.minute(from) >= 0 && SlotAdvisor.minute(to) >= 0;
    }

    /**
     * 
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {GemLineChartData}
     */
    public async profileData(from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return await SlotChart.data(from, to);
    }

    /**
     * 
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public bestLabel(duration: string, unit: string, from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SlotAdvisor.label("Best slot", 0, duration, unit, from, to);
    }

    /**
     * 
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasAlternative(duration: string, unit: string, from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return SlotAdvisor.suggested(duration, unit, from, to)[1] >= 0;
    }

    /**
     * 
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public alternativeLabel(duration: string, unit: string, from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return SlotAdvisor.label("Alternative", 1, duration, unit, from, to);
    }

    /**
     * 
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pickBest(duration: string, unit: string, from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const slot: number = SlotAdvisor.suggested(duration, unit, from, to)[0];
            if (slot >= 0){
                (target => (typeof target === 'function') ? target(SlotAdvisor.time(slot)) : (<any>target).accept(SlotAdvisor.time(slot)))(__regObsToStateVar(this.getPicked(), "_picked"));
            }
        };
    }

    /**
     * 
     * @param {string} duration
     * @param {string} unit
     * @param {string} from
     * @param {string} to
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public pickAlternative(duration: string, unit: string, from: string, to: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => {
            const slot: number = SlotAdvisor.suggested(duration, unit, from, to)[1];
            if (slot >= 0){
                (target => (typeof target === 'function') ? target(SlotAdvisor.time(slot)) : (<any>target).accept(SlotAdvisor.time(slot)))(__regObsToStateVar(this.getPicked(), "_picked"));
            }
        };
    }
}
SlotSuggestions["__class"] = "gui.scheduling.SlotSuggestions";



