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
export class RunBanner extends RunBannerComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunBanner" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return this.activeOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasEndedRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return this.endedOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getEndedText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.endedTextOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    public activeOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service.isRunActive();
    }

    public endedOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return !service.isRunActive() && service.getLastEndedRunId() > 0;
    }

    public endedTextOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return "Run " + service.getLastEndedRunId() + " has ended.";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async openResults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => await this.showResults();
    }

    /**
     * Whether to offer the results of the run that has just ended (SIM-10).
     * @param {number} answers
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async isResultsOffered(answers: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return this.offeredOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    public offeredOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        if (service.isRunActive()){
            ResultsOffer.watch(service.getActiveRunId());
            return false;
        }
        return ResultsOffer.isWatched(service.getLastEndedRunId());
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getOfferText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.endedTextOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar) + " Open its results?";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public async acceptOffer(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return async (unused) => {
            this.answered();
            await this.showResults();
        };
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public declineOffer(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (unused) => this.answered();
    }

    /*private*/ answered() {
        ResultsOffer.forget();
        this.setAnswers(this.getAnswers() + 1);
    }

    /*private*/ async showResults() {
        const runId: number = (await SimulationServiceAccess.service()).getLastEndedRunId();
        RunNavigation.lastOpened = runId;
        this._router.navigate(["gui", "RunView", /* valueOf */String(runId).toString()]);
    }
}
RunBanner["__class"] = "gui.RunBanner";




import { RunNavigation } from './RunNavigation';


import { ResultsOffer } from './ResultsOffer';


import { SimulationServiceAccess } from './SimulationServiceAccess';

