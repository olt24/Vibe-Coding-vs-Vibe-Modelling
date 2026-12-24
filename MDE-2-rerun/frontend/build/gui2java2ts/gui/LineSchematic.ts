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
import { Colour } from 'ftdt/Colour';

@Component({
    standalone: true,
    imports: [...config.imports],
    selector: config.selector,
    templateUrl: config.templateUrl,
    styles: config.styles,
    styleUrls: [...config.styleUrls]
})
export class LineSchematic extends LineSchematicComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.LineSchematic" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {SimPackage[]} packages
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasPackages(packages: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return packages != null && /* size */(<number>packages.length) > 0;
    }

    /**
     * A package of the legend: ID, colour and the machine holding it (MON-2).
     * @param {SimPackage} entry
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLegendText(entry: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(entry);
        return "#" + entry.getPackageId() + " " + /* Enum.name */Colour[entry.getColour()] + " in " + entry.getMachineName();
    }
}
LineSchematic["__class"] = "gui.LineSchematic";



