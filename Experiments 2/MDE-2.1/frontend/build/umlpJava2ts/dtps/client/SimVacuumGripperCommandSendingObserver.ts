/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimVacuumGripperCommandSendingObserver implements SimVacuumGripperObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetItemGrabbed(p: SimVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setItemGrabbed(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} o
     */
    public async notifySetCurrentState(p: SimMachine, oldValue: SimMachineState, o: SimMachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setCurrentState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimMachine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetActionLog(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setActionLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetResult(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_setResult(p.getGemId(), o));
    }

    constructor() {
    }
}
SimVacuumGripperCommandSendingObserver["__class"] = "dtps.client.SimVacuumGripperCommandSendingObserver";
SimVacuumGripperCommandSendingObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimVacuumGripperObserver"];





import { SimVacuumGripper_setRunning } from 'dtps/commands/SimVacuumGripper_setRunning';


import { SimVacuumGripper_setResult } from 'dtps/commands/SimVacuumGripper_setResult';


import { SimVacuumGripper_setName } from 'dtps/commands/SimVacuumGripper_setName';


import { SimVacuumGripper_setItemGrabbed } from 'dtps/commands/SimVacuumGripper_setItemGrabbed';


import { SimVacuumGripper_setCurrentState } from 'dtps/commands/SimVacuumGripper_setCurrentState';


import { SimVacuumGripper_setConfig } from 'dtps/commands/SimVacuumGripper_setConfig';


import { SimVacuumGripper_setActionLog } from 'dtps/commands/SimVacuumGripper_setActionLog';


import { SimVacuumGripperObserver } from 'dtps/SimVacuumGripperObserver';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

