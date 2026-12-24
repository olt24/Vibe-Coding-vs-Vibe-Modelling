/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimPackage } from 'ftdt/SimPackage';
import { Component } from '@angular/core';
import { LineSchematicTOP } from './LineSchematicTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { LineSchematicComponent, config } from 'gui/LineSchematicComponent';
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
 * The line schematic with the packages that are in the line (SRS MON-2): a marker inside the box
 * of the machine that holds a package, and a legend beside the schematic. The packages come from
 * the page; it passes none while no run is active, so nothing is drawn then. The helpers are one
 * per machine and without arguments, because the GUI generator reads a helper called with
 * different literal arguments as overloading.
 * @class
 * @extends LineSchematicTOP
 */
export class LineSchematic extends LineSchematicComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.LineSchematic" + this.uniqueIdentifier);
    }

    /*private*/ async labelOf(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const p: SimPackage = __regObsToDomainObj(await PackageRules.inMachine((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), machine));
        return p == null ? "" : PackageRules.markerLabel(p);
    }

    /*private*/ async colourOf(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        const p: SimPackage = __regObsToDomainObj(await PackageRules.inMachine((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), machine));
        return p == null ? "" : PackageRules.colourText(p.getColour());
    }

    public async getSortingLine01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("SortingLine01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortingLine01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("SortingLine01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper02Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("VacuumGripper02", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper02Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("VacuumGripper02", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getConveyorBelt01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("ConveyorBelt01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getConveyorBelt01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("ConveyorBelt01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("VacuumGripper01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getVacuumGripper01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("VacuumGripper01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMultiProcessing01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("MultiProcessing01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMultiProcessing01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("MultiProcessing01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getHighBay01Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.labelOf("HighBay01", __regObsToDomainObj, __regObsToStateVar);
    }

    public async getHighBay01Colour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.colourOf("HighBay01", __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The legend: "Package 12 (RED) in VacuumGripper02" for each package in the line.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getLegendLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await PackageRules.legendLines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))))));
    }

    /**
     * Whether the legend has entries (and so shows its title).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async hasLegend(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return /* size */(<number>(await GemListUtil.toArraySync((await this.getLegendLines(__regObsToDomainObj, __regObsToStateVar)))).length) > 0;
    }
}
LineSchematic["__class"] = "gui.LineSchematic";




import { PackageRules } from './PackageRules';

