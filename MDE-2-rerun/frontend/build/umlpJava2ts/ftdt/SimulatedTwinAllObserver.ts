/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulatedTwinAllObserver implements SimulatedTwinObserver {
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetMachineName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetState(simulatedTwin: SimulatedTwin, oldValue: MachineState, o: MachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetStateName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStateName(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetHeatLevel(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeatLevel(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetOverloadPercent(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverloadPercent(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    async maybeNotifySetOverheatingCounter(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOverheatingCounter(simulatedTwin, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    notifyBuild(simulatedTwin: SimulatedTwin) {
    }
    /* Default method injected from ftdt.SimulatedTwinObserver */
    maybeNotifyBuild(simulatedTwin: SimulatedTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulatedTwin);
        }
    }
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(simulatedTwin: SimulatedTwin, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {MachineState} oldValue
     * @param {MachineState} state
     */
    public async notifySetState(simulatedTwin: SimulatedTwin, oldValue: MachineState, state: MachineState) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {string} oldValue
     * @param {string} stateName
     */
    public async notifySetStateName(simulatedTwin: SimulatedTwin, oldValue: string, stateName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {number} oldValue
     * @param {number} heatLevel
     */
    public async notifySetHeatLevel(simulatedTwin: SimulatedTwin, oldValue: number, heatLevel: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {number} oldValue
     * @param {number} overloadPercent
     */
    public async notifySetOverloadPercent(simulatedTwin: SimulatedTwin, oldValue: number, overloadPercent: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulatedTwin} simulatedTwin
     * @param {number} oldValue
     * @param {number} overheatingCounter
     */
    public async notifySetOverheatingCounter(simulatedTwin: SimulatedTwin, oldValue: number, overheatingCounter: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulatedTwinAllObserver["__class"] = "ftdt.SimulatedTwinAllObserver";
SimulatedTwinAllObserver["__interfaces"] = ["ftdt.SimulatedTwinObserver"];





import { SimulatedTwinObserver } from 'ftdt/SimulatedTwinObserver';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { MachineState } from 'ftdt/MachineState';

