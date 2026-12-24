/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { DashboardFormat } from '../logic/DashboardFormat';
import { MachineFormat } from '../logic/MachineFormat';
import { Component } from '@angular/core';
import { DashboardTOP } from './DashboardTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { DashboardComponent, config } from 'gui/dashboard/DashboardComponent';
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
export class Dashboard extends DashboardComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.dashboard.Dashboard" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getStripMachines(machines: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await MachineFormat.inLineOrder(machines)));
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getPreviewMachines(machines: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await DashboardFormat.preview(machines)));
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getName(machine: MonitoringMachine, 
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
     * @return {boolean}
     */
    public isActive(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(machine);
        return "RUNNING" === MachineFormat.stateName(machine);
    }

    /**
     * 
     * @param {MonitoringMachine} machine
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public openDetails(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return (event) => {
            this.setSelectedId(machine.getGemId());
            this.setDetailsOpen(true);
        };
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {number} selectedId
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getSelectedMachines(machines: Array<MonitoringMachine>, selectedId: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await MachineFormat.withId(machines, selectedId)));
    }

    constructor() {
        super();
    }
}
Dashboard["__class"] = "gui.dashboard.Dashboard";
Dashboard["__interfaces"] = ["dtps.DtpsObserver"];




