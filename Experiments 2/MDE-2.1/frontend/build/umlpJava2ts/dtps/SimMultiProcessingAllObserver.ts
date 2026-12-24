/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimMultiProcessingAllObserver implements SimMultiProcessingObserver {
    /* Default method injected from dtps.SimMultiProcessingObserver */
    async maybeNotifySetOvenLight(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOvenLight(simMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMultiProcessingObserver */
    async maybeNotifySetItemInOven(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetItemInOven(simMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMultiProcessingObserver */
    async maybeNotifySetSawRunning(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSawRunning(simMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMultiProcessingObserver */
    async maybeNotifySetTurntablePosition(simMultiProcessing: SimMultiProcessing, oldValue: SimTurntablePosition, o: SimTurntablePosition, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosition(simMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimMultiProcessingObserver */
    public notifyBuild(simMultiProcessing?: any) {
        if (((simMultiProcessing != null && simMultiProcessing instanceof <any>SimMultiProcessing) || simMultiProcessing === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((simMultiProcessing != null && simMultiProcessing instanceof <any>SimMachine) || simMultiProcessing === null)) {
            return <any>this.notifyBuild$dtps_SimMachine(simMultiProcessing);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimMultiProcessingObserver */
    public maybeNotifyBuild(simMultiProcessing?: any, scope?: any) {
        if (((simMultiProcessing != null && simMultiProcessing instanceof <any>SimMultiProcessing) || simMultiProcessing === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(simMultiProcessing);
                }
            })();
        } else if (((simMultiProcessing != null && simMultiProcessing instanceof <any>SimMachine) || simMultiProcessing === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simMultiProcessing, scope);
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
     * @param {SimMultiProcessing} simMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} ovenLight
     */
    public async notifySetOvenLight(simMultiProcessing: SimMultiProcessing, oldValue: boolean, ovenLight: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMultiProcessing} simMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} itemInOven
     */
    public async notifySetItemInOven(simMultiProcessing: SimMultiProcessing, oldValue: boolean, itemInOven: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMultiProcessing} simMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} sawRunning
     */
    public async notifySetSawRunning(simMultiProcessing: SimMultiProcessing, oldValue: boolean, sawRunning: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimMultiProcessing} simMultiProcessing
     * @param {SimTurntablePosition} oldValue
     * @param {SimTurntablePosition} turntablePosition
     */
    public async notifySetTurntablePosition(simMultiProcessing: SimMultiProcessing, oldValue: SimTurntablePosition, turntablePosition: SimTurntablePosition) {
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
SimMultiProcessingAllObserver["__class"] = "dtps.SimMultiProcessingAllObserver";
SimMultiProcessingAllObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimMultiProcessingObserver"];





import { SimMultiProcessingObserver } from 'dtps/SimMultiProcessingObserver';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

