/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineOrder } from '../logic/MachineOrder';
import { MonitoringOverviewTOP } from './MonitoringOverviewTOP';
import { Component } from '@angular/core';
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

    /*private*/ orderedMachines: Array<MonitoringMachine>;

    /*private*/ selection: Array<MonitoringMachine>;

    /**
     * 
     */
    public async init() {
        this.setListViewInternal(false);
        this.setDetailsOpenInternal(false);
        this.setSelectedTopicInternal("");
        await super.init();
    }

    /**
     * The machines in line order. The same list as long as machines and order are unchanged:
     * the view asks on every redraw and would otherwise rebuild its entries.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getOrderedMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        const sorted: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.inLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))))));
        if (!await MachineOrder.sameMachines(sorted, this.orderedMachines)){
            this.orderedMachines = sorted;
        }
        return this.orderedMachines;
    }

    public async getCardMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.getOrderedMachines(__regObsToDomainObj, __regObsToStateVar)));
    }

    public async getRowMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.getOrderedMachines(__regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * The machine of the dialog, none or one; the same list while the choice is the same.
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     */
    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        const chosen: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.withTopic((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getSelectedTopic(__regObsToDomainObj, __regObsToStateVar), "_selectedTopic"))));
        if (!await MachineOrder.sameMachines(chosen, this.selection)){
            this.selection = chosen;
        }
        return this.selection;
    }

    public showCards(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setListView(false);
    }

    public showRows(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setListView(true);
    }

    public openFromCard(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openFromRow(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    /*private*/ openDetails(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return (event) => {
            this.setSelectedTopic(machine.getMqttTopic());
            this.setDetailsOpen(true);
        };
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return (event) => this.setDetailsOpen(false);
    }

    constructor() {
        super();
        this.orderedMachines = <any>([]);
        this.selection = <any>([]);
    }
}
MonitoringOverview["__class"] = "gui.monitoring.MonitoringOverview";
MonitoringOverview["__interfaces"] = ["dtps.DtpsObserver"];




