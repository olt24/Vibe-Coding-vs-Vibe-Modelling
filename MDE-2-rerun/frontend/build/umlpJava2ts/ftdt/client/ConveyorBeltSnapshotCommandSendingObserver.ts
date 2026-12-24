/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ConveyorBeltSnapshotCommandSendingObserver implements ConveyorBeltSnapshotObserver {
    /* Default method injected from ftdt.ConveyorBeltSnapshotObserver */
    public notifyBuild(conveyorBeltSnapshot?: any) {
        if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>ConveyorBeltSnapshot) || conveyorBeltSnapshot === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>ConveyorBeltData) || conveyorBeltSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_ConveyorBeltData(conveyorBeltSnapshot);
        } else if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>MachineData) || conveyorBeltSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(conveyorBeltSnapshot);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.ConveyorBeltSnapshotObserver */
    public maybeNotifyBuild(conveyorBeltSnapshot?: any, scope?: any) {
        if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>ConveyorBeltSnapshot) || conveyorBeltSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(conveyorBeltSnapshot);
                }
            })();
        } else if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>ConveyorBeltData) || conveyorBeltSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_ConveyorBeltData$umlp_backendrte_common_NotificationScope(conveyorBeltSnapshot, scope);
        } else if (((conveyorBeltSnapshot != null && conveyorBeltSnapshot instanceof <any>MachineData) || conveyorBeltSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(conveyorBeltSnapshot, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    async maybeNotifySetForward(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(conveyorBeltData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    async maybeNotifySetConveyorRunning(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(conveyorBeltData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    notifyBuild$ftdt_ConveyorBeltData(conveyorBeltData: ConveyorBeltData) {
    }
    /* Default method injected from ftdt.ConveyorBeltDataObserver */
    maybeNotifyBuild$ftdt_ConveyorBeltData$umlp_backendrte_common_NotificationScope(conveyorBeltData: ConveyorBeltData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(conveyorBeltData);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetMachineName(machineData: MachineData, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineName(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetState(machineData: MachineData, oldValue: MachineState, o: MachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    async maybeNotifySetTimestamp(machineData: MachineData, oldValue: Date, o: Date, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTimestamp(machineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MachineDataObserver */
    notifyBuild$ftdt_MachineData(machineData: MachineData) {
    }
    /* Default method injected from ftdt.MachineDataObserver */
    maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(machineData: MachineData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(machineData);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {ConveyorBeltData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetForward(p: ConveyorBeltData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {ConveyorBeltData} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: ConveyorBeltData, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
ConveyorBeltSnapshotCommandSendingObserver["__class"] = "ftdt.client.ConveyorBeltSnapshotCommandSendingObserver";
ConveyorBeltSnapshotCommandSendingObserver["__interfaces"] = ["ftdt.ConveyorBeltDataObserver","ftdt.ConveyorBeltSnapshotObserver","ftdt.MachineDataObserver"];





import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { ConveyorBeltSnapshot_setTimestamp } from 'ftdt/commands/ConveyorBeltSnapshot_setTimestamp';


import { ConveyorBeltSnapshot_setState } from 'ftdt/commands/ConveyorBeltSnapshot_setState';


import { ConveyorBeltSnapshot_setMachineName } from 'ftdt/commands/ConveyorBeltSnapshot_setMachineName';


import { ConveyorBeltSnapshot_setForward } from 'ftdt/commands/ConveyorBeltSnapshot_setForward';


import { ConveyorBeltSnapshot_setConveyorRunning } from 'ftdt/commands/ConveyorBeltSnapshot_setConveyorRunning';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { ConveyorBeltSnapshotObserver } from 'ftdt/ConveyorBeltSnapshotObserver';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

