/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { Colour } from 'ftdt/Colour';
import { MachineState } from 'ftdt/MachineState';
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
 * The schematic of the line: the six machines in process order (SRS Table 1.2 and Figure 2), each
 * coloured by its state. The component only knows the six states it is given, so states of
 * simulated twins can be passed the same way as states of live twins.
 * @class
 * @extends LineSchematicTOP
 */
export class LineSchematic extends LineSchematicComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.LineSchematic" + this.uniqueIdentifier);
    }

    /**
     * Machines in process order (SRS Table 1.2).
     */
    static PROCESS_ORDER: string[]; public static PROCESS_ORDER_$LI$(): string[] { if (LineSchematic.PROCESS_ORDER == null) { LineSchematic.PROCESS_ORDER = ["SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01", "MultiProcessing01", "HighBay01"]; }  return LineSchematic.PROCESS_ORDER; }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getMachineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        const names: Array<string> = <any>([]);
        for(let i: number = 0; i < LineSchematic.PROCESS_ORDER_$LI$().length; i++) {{
            /* add */(names.push(LineSchematic.PROCESS_ORDER_$LI$()[i])>0);
        };}
        return names;
    }

    /**
     * 
     * @param {string} machine
     * @param {MachineState} sortingLine
     * @param {MachineState} gripper2
     * @param {MachineState} belt
     * @param {MachineState} gripper1
     * @param {MachineState} multi
     * @param {MachineState} highBay
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isRunning(machine: string, sortingLine: MachineState, gripper2: MachineState, belt: MachineState, gripper1: MachineState, multi: MachineState, highBay: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.stateFor(machine, sortingLine, gripper2, belt, gripper1, multi, highBay, __regObsToDomainObj, __regObsToStateVar) === MachineState.RUNNING;
    }

    /**
     * 
     * @param {string} machine
     * @param {MachineState} sortingLine
     * @param {MachineState} gripper2
     * @param {MachineState} belt
     * @param {MachineState} gripper1
     * @param {MachineState} multi
     * @param {MachineState} highBay
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isOverheated(machine: string, sortingLine: MachineState, gripper2: MachineState, belt: MachineState, gripper1: MachineState, multi: MachineState, highBay: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.stateFor(machine, sortingLine, gripper2, belt, gripper1, multi, highBay, __regObsToDomainObj, __regObsToStateVar) === MachineState.OVERHEATED;
    }

    /**
     * An arrow follows every box except the last.
     * @param {string} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public showArrow(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return !(LineSchematic.PROCESS_ORDER_$LI$()[LineSchematic.PROCESS_ORDER_$LI$().length - 1] === machine);
    }

    /**
     * Markers of the red packages in the machine (one glyph each); empty without a run.
     * @param {string} machine
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async markersRed(machine: string, packages: Array<SimPackage>, runActive: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await PackageTrackingLogic.markers(machine, Colour.RED, packages, this.active(runActive, __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {string} machine
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async markersBlue(machine: string, packages: Array<SimPackage>, runActive: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await PackageTrackingLogic.markers(machine, Colour.BLUE, packages, this.active(runActive, __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {string} machine
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public async markersWhite(machine: string, packages: Array<SimPackage>, runActive: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await PackageTrackingLogic.markers(machine, Colour.WHITE, packages, this.active(runActive, __regObsToDomainObj, __regObsToStateVar));
    }

    /*private*/ active(runActive: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return runActive != null && runActive;
    }

    /**
     * The legend: each package in the line with its colour and the machine holding it.
     * @param {SimPackage[]} packages
     * @param {boolean} runActive
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async legendEntries(packages: Array<SimPackage>, runActive: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return (await GemListUtil.toArraySync(await PackageTrackingLogic.legendLines(packages, this.active(runActive, __regObsToDomainObj, __regObsToStateVar))));
    }

    /**
     * The second link of the package path: VacuumGripper01 carries the package twice.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getLinkText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "VacuumGripper01 -> HighBay01 (second link: the package is carried twice)";
    }

    /**
     * The state of the machine, or null if the machine is unknown or has no state.
     * @param {string} machine
     * @param {MachineState} sortingLine
     * @param {MachineState} gripper2
     * @param {MachineState} belt
     * @param {MachineState} gripper1
     * @param {MachineState} multi
     * @param {MachineState} highBay
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MachineState}
     * @private
     */
    /*private*/ stateFor(machine: string, sortingLine: MachineState, gripper2: MachineState, belt: MachineState, gripper1: MachineState, multi: MachineState, highBay: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        if (LineSchematic.PROCESS_ORDER_$LI$()[0] === machine){
            return sortingLine;
        }
        if (LineSchematic.PROCESS_ORDER_$LI$()[1] === machine){
            return gripper2;
        }
        if (LineSchematic.PROCESS_ORDER_$LI$()[2] === machine){
            return belt;
        }
        if (LineSchematic.PROCESS_ORDER_$LI$()[3] === machine){
            return gripper1;
        }
        if (LineSchematic.PROCESS_ORDER_$LI$()[4] === machine){
            return multi;
        }
        if (LineSchematic.PROCESS_ORDER_$LI$()[5] === machine){
            return highBay;
        }
        return null;
    }
}
LineSchematic["__class"] = "gui.LineSchematic";




import { PackageTrackingLogic } from './PackageTrackingLogic';

