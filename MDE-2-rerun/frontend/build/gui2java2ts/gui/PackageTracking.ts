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
export class PackageTracking extends PackageTrackingComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.PackageTracking" + this.uniqueIdentifier);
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
    public async isNoRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return !this.activeOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getColourText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.coloursOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getLeadTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.leadTimeOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getThroughputText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return this.throughputOf(__regObsToDomainObj((await SimulationServiceAccess.service())), __regObsToDomainObj, __regObsToStateVar);
    }

    public activeOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(service);
        return service.isRunActive();
    }

    public coloursOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return "Red " + service.getPackagesRed() + " \u00b7 Blue " + service.getPackagesBlue() + " \u00b7 White " + service.getPackagesWhite();
    }

    public leadTimeOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return "Average lead time: " + this.oneDecimal(service.getAverageLeadTimeSeconds(), __regObsToDomainObj, __regObsToStateVar) + " s";
    }

    public throughputOf(service: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(service);
        return "Real throughput: " + this.oneDecimal(service.getRealThroughput(), __regObsToDomainObj, __regObsToStateVar) + " packages/h";
    }

    /**
     * The tracked packages, newest first.
     * @param {SimPackage[]} simPackages
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {SimPackage[]}
     */
    public async getListed(simPackages: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return (await GemListUtil.toArraySync(await Packages.newestFirst(simPackages)));
    }

    /**
     * 
     * @param {SimPackage} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getIdText(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return "#" + shown.getPackageId();
    }

    /**
     * 
     * @param {SimPackage} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getColourName(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return /* Enum.name */Colour[shown.getColour()];
    }

    /**
     * 
     * @param {SimPackage} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getMachineText(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return shown.getMachineName();
    }

    /**
     * 
     * @param {SimPackage} shown
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getProgressText(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return shown.getProgressPercent() + " %";
    }

    /*private*/ oneDecimal(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        const tenths: number = (<number>Math.round(value * 10)|0);
        const whole: number = (<number>Math.floor(tenths / 10.0)|0);
        return whole + "." + (tenths - whole * 10);
    }

    constructor() {
        super();
    }
}
PackageTracking["__class"] = "gui.PackageTracking";
PackageTracking["__interfaces"] = ["ftdt.FtdtObserver"];





import { Packages } from './Packages';


import { SimulationServiceAccess } from './SimulationServiceAccess';

