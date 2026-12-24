/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimSortingLineCommandSendingObserver implements SimSortingLineObserver {
    /* Default method injected from dtps.SimSortingLineObserver */
    public notifyBuild(simSortingLine?: any) {
        if (((simSortingLine != null && simSortingLine instanceof <any>SimSortingLine) || simSortingLine === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((simSortingLine != null && simSortingLine instanceof <any>SimMachine) || simSortingLine === null)) {
            return <any>this.notifyBuild$dtps_SimMachine(simSortingLine);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimSortingLineObserver */
    public maybeNotifyBuild(simSortingLine?: any, scope?: any) {
        if (((simSortingLine != null && simSortingLine instanceof <any>SimSortingLine) || simSortingLine === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(simSortingLine);
                }
            })();
        } else if (((simSortingLine != null && simSortingLine instanceof <any>SimMachine) || simSortingLine === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simSortingLine, scope);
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
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} o
     */
    public async notifySetCurrentState(p: SimMachine, oldValue: SimMachineState, o: SimMachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setCurrentState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimMachine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetActionLog(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setActionLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetResult(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_setResult(p.getGemId(), o));
    }

    constructor() {
    }
}
SimSortingLineCommandSendingObserver["__class"] = "dtps.client.SimSortingLineCommandSendingObserver";
SimSortingLineCommandSendingObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimSortingLineObserver"];





import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimSortingLine_setRunning } from 'dtps/commands/SimSortingLine_setRunning';


import { SimSortingLine_setResult } from 'dtps/commands/SimSortingLine_setResult';


import { SimSortingLine_setName } from 'dtps/commands/SimSortingLine_setName';


import { SimSortingLine_setCurrentState } from 'dtps/commands/SimSortingLine_setCurrentState';


import { SimSortingLine_setConfig } from 'dtps/commands/SimSortingLine_setConfig';


import { SimSortingLine_setActionLog } from 'dtps/commands/SimSortingLine_setActionLog';


import { SimSortingLineObserver } from 'dtps/SimSortingLineObserver';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

