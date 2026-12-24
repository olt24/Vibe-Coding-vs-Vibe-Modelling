/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineState } from 'ftdt/MachineState';
import { Component } from '@angular/core';
import { MachineBoxTOP } from './MachineBoxTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MachineBoxComponent, config } from 'gui/MachineBoxComponent';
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
 * One machine of the line schematic. The component draws exactly one of three variants, chosen
 * with the predicates below: grey for IDLE, green for RUNNING, red for OVERHEATED. An unknown
 * state counts as IDLE, so one variant is always drawn.
 * @class
 * @extends MachineBoxTOP
 */
export class MachineBox extends MachineBoxComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.MachineBox" + this.uniqueIdentifier);
    }

    public isRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.RUNNING;
    }

    public isOverheated(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.OVERHEATED;
    }

    public isIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !this.isRunning(__regObsToDomainObj, __regObsToStateVar) && !this.isOverheated(__regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * Whether the machine holds a package that is shown as a marker.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public hasPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        const label: string = __regObsToStateVar(this.getPackageLabel(__regObsToDomainObj, __regObsToStateVar), "_packageLabel");
        return label != null && label.length > 0;
    }

    /**
     * The state as text (transpiled enums would print as numbers).
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStateText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (this.isRunning(__regObsToDomainObj, __regObsToStateVar)){
            return "RUNNING";
        }
        if (this.isOverheated(__regObsToDomainObj, __regObsToStateVar)){
            return "OVERHEATED";
        }
        return "IDLE";
    }
}
MachineBox["__class"] = "gui.MachineBox";



