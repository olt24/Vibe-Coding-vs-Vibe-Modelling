/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimPackage } from 'ftdt/SimPackage';
import { SimulationService } from 'ftdt/SimulationService';
import { Component } from '@angular/core';
import { PackageTrackingTOP } from './PackageTrackingTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { PackageTrackingComponent, config } from 'gui/PackageTrackingComponent';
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
 * The package tracking page (SRS SIM-8): while a run is active the packages of the run, newest
 * first, and the statistics of the run from the SimulationService singleton; otherwise a hint.
 * Lists are rebuilt on every call and never mutated in place.
 * @class
 * @extends PackageTrackingTOP
 */
export class PackageTracking extends PackageTrackingComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.PackageTracking" + this.uniqueIdentifier);
    }

    public findService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
    }

    public isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        if (s == null){
            return false;
        }
        const active: boolean = s.isRunActive();
        return active != null && active;
    }

    /**
     * The packages of the run, highest ID first (at most the last 100 exist).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimPackage[]}
     */
    public async getRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return (await GemListUtil.toArraySync(await PackageRules.newestFirst((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))))));
    }

    public getIdText(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return /* valueOf */String(p.getPackageId()).toString();
    }

    public getColourOf(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return PackageRules.colourText(p.getColour());
    }

    public getMachineOf(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return p.getMachineName();
    }

    public getProgressOf(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        const percent: number = p.getProgressPercent();
        return PackageRules.progressText(percent == null ? 0 : percent);
    }

    /*private*/ count(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return value == null ? 0 : value;
    }

    /**
     * "Packages per colour: red 12, blue 10, white 9".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getColourCountsText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        if (s == null){
            return "Packages per colour: red 0, blue 0, white 0";
        }
        return "Packages per colour: red " + this.count(s.getPackagesRed(), __regObsToDomainObj, __regObsToStateVar) + ", blue " + this.count(s.getPackagesBlue(), __regObsToDomainObj, __regObsToStateVar) + ", white " + this.count(s.getPackagesWhite(), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * "Average lead time: 173.3 s".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLeadTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        const seconds: number = s == null ? null : s.getAverageLeadTimeSeconds();
        return "Average lead time: " + PackageRules.leadTimeText(seconds == null ? 0 : seconds);
    }

    /**
     * "Real throughput: 36.0 packages/h".
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getThroughputText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const s: SimulationService = __regObsToDomainObj(this.findService(__regObsToDomainObj, __regObsToStateVar));
        const perHour: number = s == null ? null : s.getRealThroughput();
        return "Real throughput: " + PackageRules.throughputText(perHour == null ? 0 : perHour);
    }

    constructor() {
        super();
    }
}
PackageTracking["__class"] = "gui.PackageTracking";
PackageTracking["__interfaces"] = ["ftdt.FtdtObserver"];





import { PackageRules } from './PackageRules';

