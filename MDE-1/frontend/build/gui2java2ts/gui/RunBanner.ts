/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { RunBannerTOP } from './RunBannerTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { RunBannerComponent, config } from 'gui/RunBannerComponent';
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
 * The run banner on every page (SRS SIM-7): "run active" with the progress, or after a run ended a
 * message with a button to its results and, once per run, an offer to open them.
 * @class
 * @extends RunBannerTOP
 */
export class RunBanner extends RunBannerComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunBanner" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isBannerActive(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service != null && service.isRunActive();
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isBannerEnded(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service != null && !service.isRunActive() && service.getLastEndedRunId() !== 0;
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public activeInfo(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null){
            return "";
        }
        return "Run " + service.getActiveRunId() + " is active";
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public endedInfo(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        if (service == null){
            return "";
        }
        let text: string = "Run " + service.getLastEndedRunId() + " ended";
        const message: string = service.getStatusMessage();
        if (message != null && message.length > 0){
            text = text + ": " + message;
        }
        return text;
    }

    /**
     * Whether this banner has seen a run active; a run that ended earlier is not offered.
     */
    /*private*/ seenActive: boolean;

    /**
     * The offer to open the results when a run that was seen active has ended (SIM-10), once per
     * run: closing or using the dialog remembers the run.
     * @param {SimulationService} service
     * @param {number} dismissed
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public offerOpen(service: SimulationService, dismissed: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        if (service == null){
            return false;
        }
        if (service.isRunActive()){
            this.seenActive = true;
            return false;
        }
        const ended: number = service.getLastEndedRunId();
        const dismissedId: number = dismissed == null ? 0 : dismissed;
        return this.seenActive && ended !== 0 && ended !== dismissedId;
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public dismissOffer(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(service);
        return (v) => this.setDismissedRunId(service.getLastEndedRunId());
    }

    /**
     * The route of the run view of the last ended run.
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public resultsRoute(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return "/gui/RunView/" + (service == null ? 0 : service.getLastEndedRunId());
    }

    /**
     * The button of the banner opens the results of the ended run.
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openEndedResults(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(service);
        return (v) => this._router.navigate(["gui", "RunView", "" + service.getLastEndedRunId()]);
    }

    /**
     * The button of the offer opens the results and counts the offer as used.
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openOfferedResults(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(service);
        return (v) => {
            this.setDismissedRunId(service.getLastEndedRunId());
            this._router.navigate(["gui", "RunView", "" + service.getLastEndedRunId()]);
        };
    }

    constructor() {
        super();
        if (this.seenActive === undefined) { this.seenActive = false; }
    }
}
RunBanner["__class"] = "gui.RunBanner";



