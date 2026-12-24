/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimHighBayCommandSendingObserver implements SimHighBayObserver {
    /* Default method injected from dtps.SimHighBayObserver */
    async maybeNotifySetItemOnCantilever(simHighBay: SimHighBay, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetItemOnCantilever(simHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimHighBayObserver */
    async maybeNotifySetCranePosition(simHighBay: SimHighBay, oldValue: SimCranePosition, o: SimCranePosition, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCranePosition(simHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimHighBayObserver */
    async maybeNotifySetStoredItems(simHighBay: SimHighBay, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStoredItems(simHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimHighBayObserver */
    public notifyBuild(simHighBay?: any) {
        if (((simHighBay != null && simHighBay instanceof <any>SimHighBay) || simHighBay === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((simHighBay != null && simHighBay instanceof <any>SimMachine) || simHighBay === null)) {
            return <any>this.notifyBuild$dtps_SimMachine(simHighBay);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimHighBayObserver */
    public maybeNotifyBuild(simHighBay?: any, scope?: any) {
        if (((simHighBay != null && simHighBay instanceof <any>SimHighBay) || simHighBay === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(simHighBay);
                }
            })();
        } else if (((simHighBay != null && simHighBay instanceof <any>SimMachine) || simHighBay === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simHighBay, scope);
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
     * @param {SimHighBay} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetItemOnCantilever(p: SimHighBay, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setItemOnCantilever(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimHighBay} p
     * @param {SimCranePosition} oldValue
     * @param {SimCranePosition} o
     */
    public async notifySetCranePosition(p: SimHighBay, oldValue: SimCranePosition, o: SimCranePosition) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setCranePosition(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimHighBay} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetStoredItems(p: SimHighBay, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setStoredItems(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} o
     */
    public async notifySetCurrentState(p: SimMachine, oldValue: SimMachineState, o: SimMachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setCurrentState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimMachine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetActionLog(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setActionLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetResult(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_setResult(p.getGemId(), o));
    }

    constructor() {
    }
}
SimHighBayCommandSendingObserver["__class"] = "dtps.client.SimHighBayCommandSendingObserver";
SimHighBayCommandSendingObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimHighBayObserver"];





import { SimHighBay_setStoredItems } from 'dtps/commands/SimHighBay_setStoredItems';


import { SimHighBay_setRunning } from 'dtps/commands/SimHighBay_setRunning';


import { SimHighBay_setResult } from 'dtps/commands/SimHighBay_setResult';


import { SimHighBay_setName } from 'dtps/commands/SimHighBay_setName';


import { SimHighBay_setItemOnCantilever } from 'dtps/commands/SimHighBay_setItemOnCantilever';


import { SimHighBay_setCurrentState } from 'dtps/commands/SimHighBay_setCurrentState';


import { SimHighBay_setCranePosition } from 'dtps/commands/SimHighBay_setCranePosition';


import { SimHighBay_setConfig } from 'dtps/commands/SimHighBay_setConfig';


import { SimHighBay_setActionLog } from 'dtps/commands/SimHighBay_setActionLog';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimHighBayObserver } from 'dtps/SimHighBayObserver';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimCranePosition } from 'dtps/SimCranePosition';


import { SimConfig } from 'dtps/SimConfig';

