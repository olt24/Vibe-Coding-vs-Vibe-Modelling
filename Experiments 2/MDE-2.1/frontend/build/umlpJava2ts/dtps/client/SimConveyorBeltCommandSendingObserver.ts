/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimConveyorBeltCommandSendingObserver implements SimConveyorBeltObserver {
    /* Default method injected from dtps.SimConveyorBeltObserver */
    public notifyBuild(simConveyorBelt?: any) {
        if (((simConveyorBelt != null && simConveyorBelt instanceof <any>SimConveyorBelt) || simConveyorBelt === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((simConveyorBelt != null && simConveyorBelt instanceof <any>SimMachine) || simConveyorBelt === null)) {
            return <any>this.notifyBuild$dtps_SimMachine(simConveyorBelt);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.SimConveyorBeltObserver */
    public maybeNotifyBuild(simConveyorBelt?: any, scope?: any) {
        if (((simConveyorBelt != null && simConveyorBelt instanceof <any>SimConveyorBelt) || simConveyorBelt === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(simConveyorBelt);
                }
            })();
        } else if (((simConveyorBelt != null && simConveyorBelt instanceof <any>SimMachine) || simConveyorBelt === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_SimMachine$umlp_backendrte_common_NotificationScope(simConveyorBelt, scope);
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
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {SimMachineState} oldValue
     * @param {SimMachineState} o
     */
    public async notifySetCurrentState(p: SimMachine, oldValue: SimMachineState, o: SimMachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setCurrentState(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetRunning(p: SimMachine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetActionLog(p: SimMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setActionLog(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetResult(p: SimMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_setResult(p.getGemId(), o));
    }

    constructor() {
    }
}
SimConveyorBeltCommandSendingObserver["__class"] = "dtps.client.SimConveyorBeltCommandSendingObserver";
SimConveyorBeltCommandSendingObserver["__interfaces"] = ["dtps.SimMachineObserver","dtps.SimConveyorBeltObserver"];





import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimConveyorBelt_setRunning } from 'dtps/commands/SimConveyorBelt_setRunning';


import { SimConveyorBelt_setResult } from 'dtps/commands/SimConveyorBelt_setResult';


import { SimConveyorBelt_setName } from 'dtps/commands/SimConveyorBelt_setName';


import { SimConveyorBelt_setCurrentState } from 'dtps/commands/SimConveyorBelt_setCurrentState';


import { SimConveyorBelt_setConfig } from 'dtps/commands/SimConveyorBelt_setConfig';


import { SimConveyorBelt_setActionLog } from 'dtps/commands/SimConveyorBelt_setActionLog';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachine } from 'dtps/SimMachine';


import { SimConveyorBeltObserver } from 'dtps/SimConveyorBeltObserver';


import { SimConfig } from 'dtps/SimConfig';

