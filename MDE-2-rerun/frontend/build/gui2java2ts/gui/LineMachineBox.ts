/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Colour } from 'ftdt/Colour';
import { MachineState } from 'ftdt/MachineState';
import { SimPackage } from 'ftdt/SimPackage';
import { Component } from '@angular/core';
import { LineMachineBoxTOP } from './LineMachineBoxTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { LineMachineBoxComponent, config } from 'gui/LineMachineBoxComponent';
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
export class LineMachineBox extends LineMachineBoxComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.LineMachineBox" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {MachineState} state
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isIdle(state: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return state === MachineState.IDLE;
    }

    /**
     * 
     * @param {MachineState} state
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunning(state: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return state === MachineState.RUNNING;
    }

    /**
     * 
     * @param {MachineState} state
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isOverheated(state: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return state === MachineState.OVERHEATED;
    }

    /**
     * 
     * @param {SimPackage[]} packages
     * @param {string} machineName
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async holdsRed(packages: Array<SimPackage>, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.holdsColour(packages, machineName, Colour.RED, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimPackage[]} packages
     * @param {string} machineName
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async holdsBlue(packages: Array<SimPackage>, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.holdsColour(packages, machineName, Colour.BLUE, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * 
     * @param {SimPackage[]} packages
     * @param {string} machineName
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public async holdsWhite(packages: Array<SimPackage>, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.holdsColour(packages, machineName, Colour.WHITE, __regObsToDomainObj, __regObsToStateVar);
    }

    /**
     * The ID of the package the machine holds; a machine holds at most one.
     * @param {SimPackage[]} packages
     * @param {string} machineName
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async getMarkerText(packages: Array<SimPackage>, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (packages != null){
            for (let candidate of packages) {
                __regObsToDomainObj(candidate);
                {
                    if (this.isAt(candidate, machineName, __regObsToDomainObj, __regObsToStateVar)){
                        return "#" + candidate.getPackageId();
                    }
                }
            }
        }
        return "";
    }

    public async holdsColour(packages: Array<SimPackage>, machineName: string, colour: Colour, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (packages != null){
            for (let candidate of packages) {
                __regObsToDomainObj(candidate);
                {
                    if (this.isAt(candidate, machineName, __regObsToDomainObj, __regObsToStateVar) && this.hasColour(candidate, colour, __regObsToDomainObj, __regObsToStateVar)){
                        return true;
                    }
                }
            }
        }
        return false;
    }

    public isAt(candidate: SimPackage, machineName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(candidate);
        return machineName === __regObsToStateVar(candidate.getMachineName(), "_machineName");
    }

    public hasColour(candidate: SimPackage, colour: Colour, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(candidate);
        return candidate.getColour() === colour;
    }
}
LineMachineBox["__class"] = "gui.LineMachineBox";



