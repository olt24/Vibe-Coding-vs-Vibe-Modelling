/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineFormat } from '../logic/MachineFormat';
import { Component } from '@angular/core';
import { MonitoringOverviewTOP } from './MonitoringOverviewTOP';
import { StringHelper } from '@umlp/commonj2ts';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MonitoringOverviewComponent, config } from 'gui/monitoring/MonitoringOverviewComponent';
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
export class MonitoringOverview extends MonitoringOverviewComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.monitoring.MonitoringOverview" + this.uniqueIdentifier);
    }

    /**
     * 
     * @param {boolean} listView
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {boolean}
     */
    public isListShown(listView: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return listView != null && listView;
    }

    /**
     * 
     * @param {boolean} listView
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {string}
     */
    public getToggleLabel(listView: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.isListShown(listView, __regObsToDomainObj, __regObsToStateVar) ? "Show as cards" : "Show as list";
    }

    /**
     * 
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {*}
     */
    public toggleView(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setListView(!this.isListShown(__regObsToStateVar(this.isListView(__regObsToDomainObj, __regObsToStateVar), "_listView"), __regObsToDomainObj, __regObsToStateVar));
    }

    /**
     * 
     * @param {MonitoringMachine[]} machines
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getMachinesInLineOrder(machines: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await MachineFormat.inLineOrder(machines)));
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
     * The machine whose details the dialog shows: none or one.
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
MonitoringOverview["__class"] = "gui.monitoring.MonitoringOverview";
MonitoringOverview["__interfaces"] = ["dtps.DtpsObserver"];




