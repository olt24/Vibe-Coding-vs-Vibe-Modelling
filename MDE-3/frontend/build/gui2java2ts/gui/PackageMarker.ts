/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Component } from '@angular/core';
import { PackageMarkerTOP } from './PackageMarkerTOP';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { PackageMarkerComponent, config } from 'gui/PackageMarkerComponent';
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
 * The marker of one package in a machine box: the variant is chosen by the colour name RED, BLUE
 * or WHITE (see {@link PackageRules#colourText}). An unknown colour draws the white variant, so
 * one variant is always drawn.
 * @class
 * @extends PackageMarkerTOP
 */
export class PackageMarker extends PackageMarkerComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.PackageMarker" + this.uniqueIdentifier);
    }

    public isRed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "RED" === __regObsToStateVar(this.getColourName(__regObsToDomainObj, __regObsToStateVar), "_colourName");
    }

    public isBlue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return "BLUE" === __regObsToStateVar(this.getColourName(__regObsToDomainObj, __regObsToStateVar), "_colourName");
    }

    public isWhite(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !this.isRed(__regObsToDomainObj, __regObsToStateVar) && !this.isBlue(__regObsToDomainObj, __regObsToStateVar);
    }
}
PackageMarker["__class"] = "gui.PackageMarker";



