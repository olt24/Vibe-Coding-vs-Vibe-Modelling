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
import { Colour } from 'ftdt/Colour';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
/**
 * The package tracking view (SRS SIM-8): while a run is active the most recent packages with ID,
 * colour, machine and progress, and the statistics of the service singleton; otherwise a hint.
 * @class
 * @extends PackageTrackingTOP
 */
export class PackageTracking extends PackageTrackingComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.PackageTracking" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {SimulationService} service
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isTrackingActive(service: SimulationService, 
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
    public isTrackingIdle(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service == null || !service.isRunActive();
    }

    /**
     * 
     * @param {SimPackage[]} packages
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimPackage[]}
     */
    public async newestFirst(packages: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return (await GemListUtil.toArraySync(await PackageTrackingLogic.newestFirst(packages)));
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public idText(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return "" + p.getPackageId();
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public colourText(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return /* Enum.name */Colour[p.getColour()];
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public machineText(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return p.getMachineName();
    }

    /**
     * 
     * @param {SimPackage} p
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public progressInfo(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return PackageTrackingLogic.progressText(p.getProgressPercent(), p.isCompleted());
    }

    /**
     * 
     * @param {SimulationService} s
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public colourInfo(s: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(s);
        if (s == null){
            return "";
        }
        return PackageTrackingLogic.colourSummary(s.getPackagesRed(), s.getPackagesBlue(), s.getPackagesWhite());
    }

    /**
     * 
     * @param {SimulationService} s
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public statisticsInfo(s: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(s);
        if (s == null){
            return "";
        }
        return PackageTrackingLogic.statisticsSummary(s.getAverageLeadTimeSeconds(), s.getRealThroughput());
    }
}
PackageTracking["__class"] = "gui.PackageTracking";




import { PackageTrackingLogic } from './PackageTrackingLogic';

