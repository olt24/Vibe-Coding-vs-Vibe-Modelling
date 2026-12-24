/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class VacuumGripperSnapshotCommandSendingObserver implements VacuumGripperSnapshotObserver {
    /* Default method injected from ftdt.VacuumGripperSnapshotObserver */
    public notifyBuild(vacuumGripperSnapshot?: any) {
        if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>VacuumGripperSnapshot) || vacuumGripperSnapshot === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>VacuumGripperData) || vacuumGripperSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_VacuumGripperData(vacuumGripperSnapshot);
        } else if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>MachineData) || vacuumGripperSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(vacuumGripperSnapshot);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.VacuumGripperSnapshotObserver */
    public maybeNotifyBuild(vacuumGripperSnapshot?: any, scope?: any) {
        if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>VacuumGripperSnapshot) || vacuumGripperSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(vacuumGripperSnapshot);
                }
            })();
        } else if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>VacuumGripperData) || vacuumGripperSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_VacuumGripperData$umlp_backendrte_common_NotificationScope(vacuumGripperSnapshot, scope);
        } else if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>MachineData) || vacuumGripperSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(vacuumGripperSnapshot, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetRotation(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRotation(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetHeight(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeight(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    async maybeNotifySetForward(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(vacuumGripperData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    notifyBuild$ftdt_VacuumGripperData(vacuumGripperData: VacuumGripperData) {
    }
    /* Default method injected from ftdt.VacuumGripperDataObserver */
    maybeNotifyBuild$ftdt_VacuumGripperData$umlp_backendrte_common_NotificationScope(vacuumGripperData: VacuumGripperData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(vacuumGripperData);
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
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRotation(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setRotation(p.getGemId(), o));
    }

    /**
     * 
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeight(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setHeight(p.getGemId(), o));
    }

    /**
     * 
     * @param {VacuumGripperData} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetForward(p: VacuumGripperData, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineName(p: MachineData, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setMachineName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MachineData, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MachineData} p
     * @param {Date} oldValue
     * @param {Date} o
     */
    public async notifySetTimestamp(p: MachineData, oldValue: Date, o: Date) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_setTimestamp(p.getGemId(), o));
    }

    constructor() {
    }
}
VacuumGripperSnapshotCommandSendingObserver["__class"] = "ftdt.client.VacuumGripperSnapshotCommandSendingObserver";
VacuumGripperSnapshotCommandSendingObserver["__interfaces"] = ["ftdt.MachineDataObserver","ftdt.VacuumGripperDataObserver","ftdt.VacuumGripperSnapshotObserver"];





import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperSnapshot_setTimestamp } from 'ftdt/commands/VacuumGripperSnapshot_setTimestamp';


import { VacuumGripperSnapshot_setState } from 'ftdt/commands/VacuumGripperSnapshot_setState';


import { VacuumGripperSnapshot_setRotation } from 'ftdt/commands/VacuumGripperSnapshot_setRotation';


import { VacuumGripperSnapshot_setMachineName } from 'ftdt/commands/VacuumGripperSnapshot_setMachineName';


import { VacuumGripperSnapshot_setHeight } from 'ftdt/commands/VacuumGripperSnapshot_setHeight';


import { VacuumGripperSnapshot_setForward } from 'ftdt/commands/VacuumGripperSnapshot_setForward';


import { VacuumGripperSnapshotObserver } from 'ftdt/VacuumGripperSnapshotObserver';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';

