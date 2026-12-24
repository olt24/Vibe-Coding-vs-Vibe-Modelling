/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { MachineOrder } from '../logic/MachineOrder';
import { MachineFlowTOP } from './MachineFlowTOP';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import { MachineFlowComponent, config } from 'gui/monitoring/MachineFlowComponent';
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
 * The machine flow. A node asks for its machine, none or one, by its position in the line;
 * the GUI generator allows one call site per method, hence a list and a click method per node.
 * A list is replaced only when its content changes, so that the view does not rebuild a node.
 * @class
 * @extends MachineFlowTOP
 */
export class MachineFlow extends MachineFlowComponent implements OnDestroy {
    public ngOnDestroy(): void {
        super.ngOnDestroy();
        ComponentObserverManager.removeObservers("gui.monitoring.MachineFlow" + this.uniqueIdentifier);
    }

    static NODES: number = 6;

    /*private*/ nodes: Array<Array<MonitoringMachine>>;

    /*private*/ selection: Array<MonitoringMachine>;

    /**
     * 
     */
    public async init() {
        this.setDetailsOpenInternal(false);
        this.setSelectedTopicInternal("");
        await super.init();
    }

    /**
     * The machine at a position of the line, 0 to 5 in the order of SRS Table 1.2.
     * @param {number} position
     * @param {String} __regObsToDomainObj
     * @param {String} __regObsToStateVar
     * @return {MonitoringMachine[]}
     * @private
     */
    /*private*/ async node(position: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        while((/* size */(<number>this.nodes.length) < MachineFlow.NODES)) {{
            /* add */(this.nodes.push([])>0);
        }};
        const found: Array<MonitoringMachine> = (await GemListUtil.toArraySync(await MachineOrder.withMachineId((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), MachineOrder.lineId(position))));
        if (!await MachineOrder.sameMachines(found, (await GemListUtil.toArraySync(/* get */this.nodes[position])))){
            /* set */(this.nodes[position] = found);
        }
        return (await GemListUtil.toArraySync(/* get */this.nodes[position]));
    }

    public async getSortingLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(0, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async getFirstGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(1, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async getBelt(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(2, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async getSecondGripper(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(3, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async getOven(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(4, __regObsToDomainObj, __regObsToStateVar)));
    }

    public async getHighBay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return (await GemListUtil.toArraySync(await this.node(5, __regObsToDomainObj, __regObsToStateVar)));
    }

    /**
     * The machine of the dialog, none or one.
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

    public openSortingLine(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openFirstGripper(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openBelt(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openSecondGripper(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openOven(machine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(machine);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.openDetails(machine)));
    }

    public openHighBay(machine: MonitoringMachine, 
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
        this.nodes = <any>([]);
        this.selection = <any>([]);
    }
}
MachineFlow["__class"] = "gui.monitoring.MachineFlow";
MachineFlow["__interfaces"] = ["dtps.DtpsObserver"];




