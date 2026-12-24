/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimVacuumGripperAllObserver implements SimVacuumGripperObserver {
    /* Default method injected from dtps.SimVacuumGripperObserver */
    async maybeNotifySetItemGrabbed(simVacuumGripper: SimVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetItemGrabbed(simVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimVacuumGripperObserver */
    public notifyBuild(simVacuumGripper?: any) {
        if (((simVacuumGripper != null && simVacuumGripper instanceof <any>SimVacuumGripper) || simVacuumGripper === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((simVacuumGripper != null && simVacuumGripper instanceof <any>SimMachine) || simVacuumGripper === null)) {
            return <any>this.notifyBuild$dtps_SimMachine(simVacuumGripper);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimVacuumGripperObserver */
    public maybeNotifyBuild(simVacuumGripper?: any, scope?: any) {
        if (((simVacuumGripper != null && simVacuumGripper instanceof <any>SimVacuumGripper) || simVacuumGripper === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(simVacuumGripper);
                }
            })();
        } else if (((simVacuumGripper != null && simVacuumGripper instanceof <any>SimMachine) || simVacuumGripper === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simVacuumGripper, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetName(simMachine: SimMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetName(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetCurrentState(simMachine: SimMachine, oldValue: SimMachineState, o: SimMachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCurrentState(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetRunning(simMachine: SimMachine, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunning(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetActionLog(simMachine: SimMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActionLog(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetConfig(simMachine: SimMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConfig(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    async maybeNotifySetResult(simMachine: SimMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetResult(simMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMachineObserver */
    notifyBuild$dtps_SimMachine(simMachine: SimMachine) {
    }
    /* Default method injected from dtps.SimMachineObserver */
    maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simMachine: SimMachine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simMachine);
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
     * @param {SimVacuumGripper} simVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} itemGrabbed
     */
    public async notifySetItemGrabbed(simVacuumGripper: SimVacuumGripper, oldValue: boolean, itemGrabbed: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {string} oldValue
     * @param {string} name
     */
    public async notifySetName(simMachine: SimMachine, oldValue: string, name: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} currentState
     */
    public async notifySetCurrentState(simMachine: SimMachine, oldValue: SimMachineState, currentState: SimMachineState) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {boolean} oldValue
     * @param {boolean} running
     */
    public async notifySetRunning(simMachine: SimMachine, oldValue: boolean, running: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {string} oldValue
     * @param {string} actionLog
     */
    public async notifySetActionLog(simMachine: SimMachine, oldValue: string, actionLog: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {number} oldValue
     * @param {number} configGemId
     */
    public async notifySetConfig(simMachine: SimMachine, oldValue: number, configGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMachine} simMachine
     * @param {number} oldValue
     * @param {number} resultGemId
     */
    public async notifySetResult(simMachine: SimMachine, oldValue: number, resultGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimVacuumGripperAllObserver["__class"] = "dtps.SimVacuumGripperAllObserver";
SimVacuumGripperAllObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimVacuumGripperObserver"];





import { SimVacuumGripperObserver } from 'dtps/SimVacuumGripperObserver';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

