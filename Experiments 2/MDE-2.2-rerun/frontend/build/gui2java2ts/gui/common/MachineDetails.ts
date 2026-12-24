/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';
import { MonitoringHighBay } from 'dtps/MonitoringHighBay';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';
import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';
import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';
import { MachineFormat } from '../logic/MachineFormat';
import { Component } from '@angular/core';
import { MachineDetailsTOP } from './MachineDetailsTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MachineDetailsComponent, config } from 'gui/common/MachineDetailsComponent';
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
export class MachineDetails extends MachineDetailsComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.common.MachineDetails" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {number} temperature
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public celsius(temperature: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return MachineFormat.celsius(temperature);
    }

    /**
     * 
     * @param {number} value
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public number(value: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return "" + value;
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isSortingLine(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return (machine != null && machine instanceof <any>MonitoringSortingLine);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringSortingLine}
     */
    public asSortingLine(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringSortingLine {
        __regObsToDomainObj(machine);
        return <MonitoringSortingLine>machine;
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isVacuumGripper(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return (machine != null && machine instanceof <any>MonitoringVacuumGripper);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringVacuumGripper}
     */
    public asVacuumGripper(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringVacuumGripper {
        __regObsToDomainObj(machine);
        return <MonitoringVacuumGripper>machine;
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isConveyorBelt(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return (machine != null && machine instanceof <any>MonitoringConveyorBelt);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringConveyorBelt}
     */
    public asConveyorBelt(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringConveyorBelt {
        __regObsToDomainObj(machine);
        return <MonitoringConveyorBelt>machine;
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isMultiProcessing(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return (machine != null && machine instanceof <any>MonitoringMultiProcessing);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMultiProcessing}
     */
    public asMultiProcessing(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMultiProcessing {
        __regObsToDomainObj(machine);
        return <MonitoringMultiProcessing>machine;
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isHighBay(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return (machine != null && machine instanceof <any>MonitoringHighBay);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringHighBay}
     */
    public asHighBay(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringHighBay {
        __regObsToDomainObj(machine);
        return <MonitoringHighBay>machine;
    }
}
MachineDetails["__class"] = "gui.common.MachineDetails";



