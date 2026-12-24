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
 * The run banner that every page shows (SRS SIM-7): an active run with its progress, or the
 * message that a run has ended. Everything is read from the synchronised SimulationService
 * singleton; dismissing the ended message is page-local state.
 * @class
 * @extends RunBannerTOP
 */
export class RunBanner extends RunBannerComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.RunBanner" + this.uniqueIdentifier);
    }

    /**
     * Whether the results page exists; the page of step 18 does (SIM-10).
     */
    static RESULTS_PAGE_AVAILABLE: boolean = true;

    /**
     * The run this banner saw while it was active; only such a run opens the dialog when it ends.
     */
    /*private*/ seenActiveRunId: number;

    /**
     * The route navigated to last.
     */
    /*private*/ lastRoute: string;

    /**
     * The last ended run whose dialog was closed.
     */
    /*private*/ dismissedDialogRunId: number;

    /*private*/ activeRunId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const v: number = s == null ? null : s.getActiveRunId();
        return v == null ? 0 : v;
    }

    /*private*/ lastEndedRunId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        const v: number = s == null ? null : s.getLastEndedRunId();
        return v == null ? 0 : v;
    }

    public isActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const s: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        if (s == null){
            return false;
        }
        const active: boolean = s.isRunActive();
        if (active != null && active){
            this.seenActiveRunId = this.activeRunId(__regObsToDomainObj, __regObsToStateVar);
            return true;
        }
        return false;
    }

    /**
     * "Run 7 is active."
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getActiveText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Run " + this.activeRunId(__regObsToDomainObj, __regObsToStateVar) + " is active.";
    }

    /**
     * The ended message shows when no run is active, one has ended and it was not dismissed.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isEndedMessageShown(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const ended: number = this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar);
        return !this.isActive(__regObsToDomainObj, __regObsToStateVar) && ended !== 0 && ended !== __regObsToStateVar(this.getDismissedRunId(__regObsToDomainObj, __regObsToStateVar), "_dismissedRunId");
    }

    /**
     * "Run 7 has ended."
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getEndedText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Run " + this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar) + " has ended.";
    }

    /**
     * Whether the results page exists, so that the "Open results" button is shown.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isOpenResultsAvailable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return RunBanner.RESULTS_PAGE_AVAILABLE;
    }

    /**
     * The route of the results of the last ended run, e.g. "/gui/RunView/7".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getResultsRoute(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return RunProgressRules.resultsRoute(this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * The dialog is open when no run is active, a run that this banner saw active has ended, and the
     * dialog of that run was not closed yet. A page opened after the end does not show it.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isResultsDialogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const ended: number = this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar);
        return !this.isActive(__regObsToDomainObj, __regObsToStateVar) && ended !== 0 && ended === this.seenActiveRunId && ended !== this.dismissedDialogRunId;
    }

    /**
     * Closing the dialog (also by its own close button) records that this run was offered.
     * @param {boolean} open
     */
    public setResultsDialogOpen(open: boolean) {
        if (open != null && !open){
            this.dismissedDialogRunId = this.lastEndedRunId();
        }
        super.setResultsDialogOpen(open);
    }

    /**
     * "Run 7 has ended. Do you want to open its results?"
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDialogText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "Run " + this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar) + " has ended. Do you want to open its results?";
    }

    /**
     * Click handler of "Open results" in the banner: opens the results page of the ended run.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openResults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.navigateTo(this.getResultsRoute(__regObsToDomainObj, __regObsToStateVar));
        };
    }

    /**
     * Click handler of "Open results" in the dialog: closes the dialog and opens the results.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openResultsFromDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            const route: string = this.getResultsRoute(__regObsToDomainObj, __regObsToStateVar);
            this.setResultsDialogOpen(false);
            this.navigateTo(route);
        };
    }

    /**
     * Navigates to a route of the app. The generated component has an Angular router that Java code
     * cannot reach, so the browser version is native TypeScript; on the JVM the route is only kept.
     * @param {string} route
     */
    public navigateTo(route: string) {
        this._router.navigate([route]);
    }

    /**
     * The route navigated to last (for the JVM tests).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLastRoute(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.lastRoute;
    }

    /**
     * Click handler of the dialog's buttons: the dialog is closed (and not shown again).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public closeDialog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.setResultsDialogOpen(false);
        };
    }

    /**
     * Click handler of "Dismiss": hides the ended message of the last ended run.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public dismiss(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (v) => {
            this.setDismissedRunId(this.lastEndedRunId(__regObsToDomainObj, __regObsToStateVar));
        };
    }

    constructor() {
        super();
        if (this.seenActiveRunId === undefined) { this.seenActiveRunId = 0; }
        this.lastRoute = "";
        if (this.dismissedDialogRunId === undefined) { this.dismissedDialogRunId = 0; }
    }
}
RunBanner["__class"] = "gui.RunBanner";




import { RunProgressRules } from './RunProgressRules';

