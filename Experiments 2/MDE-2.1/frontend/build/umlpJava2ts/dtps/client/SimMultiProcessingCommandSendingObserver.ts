/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimMultiProcessingCommandSendingObserver implements SimMultiProcessingObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetOvenLight(p: SimMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setOvenLight(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetItemInOven(p: SimMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setItemInOven(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSawRunning(p: SimMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setSawRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMultiProcessing} p
     * @param {SimTurntablePosition} oldValue
     * @param {SimTurntablePosition} o
     */
    public async notifySetTurntablePosition(p: SimMultiProcessing, oldValue: SimTurntablePosition, o: SimTurntablePosition) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setTurntablePosition(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} o
     */
    public async notifySetCurrentState(p: SimMachine, oldValue: SimMachineState, o: SimMachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setCurrentState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimMachine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetActionLog(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setActionLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetResult(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_setResult(p.getGemId(), o));
    }

    constructor() {
    }
}
SimMultiProcessingCommandSendingObserver["__class"] = "dtps.client.SimMultiProcessingCommandSendingObserver";
SimMultiProcessingCommandSendingObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimMultiProcessingObserver"];





import { SimMultiProcessing_setTurntablePosition } from 'dtps/commands/SimMultiProcessing_setTurntablePosition';


import { SimMultiProcessing_setSawRunning } from 'dtps/commands/SimMultiProcessing_setSawRunning';


import { SimMultiProcessing_setRunning } from 'dtps/commands/SimMultiProcessing_setRunning';


import { SimMultiProcessing_setResult } from 'dtps/commands/SimMultiProcessing_setResult';


import { SimMultiProcessing_setOvenLight } from 'dtps/commands/SimMultiProcessing_setOvenLight';


import { SimMultiProcessing_setName } from 'dtps/commands/SimMultiProcessing_setName';


import { SimMultiProcessing_setItemInOven } from 'dtps/commands/SimMultiProcessing_setItemInOven';


import { SimMultiProcessing_setCurrentState } from 'dtps/commands/SimMultiProcessing_setCurrentState';


import { SimMultiProcessing_setConfig } from 'dtps/commands/SimMultiProcessing_setConfig';


import { SimMultiProcessing_setActionLog } from 'dtps/commands/SimMultiProcessing_setActionLog';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMultiProcessingObserver } from 'dtps/SimMultiProcessingObserver';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

