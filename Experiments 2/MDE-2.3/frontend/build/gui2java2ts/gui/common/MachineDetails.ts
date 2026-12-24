/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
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
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getTitle(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return machine.getDisplayName();
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getStateName(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return MachineFormat.stateName(machine);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string[]}
     */
    public async getDetailLabels(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(machine);
        return (await GemListUtil.toArraySync(await MachineFormat.labels(machine)));
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {string} label
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getDetailValue(machine: MonitoringMachine, label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return MachineFormat.value(machine, label);
    }
}
MachineDetails["__class"] = "gui.common.MachineDetails";



