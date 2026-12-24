/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class VacuumGripperSnapshotAllObserver implements VacuumGripperSnapshotObserver {
    /* Default method injected from ftdt.VacuumGripperSnapshotObserver */
    public notifyBuild(vacuumGripperSnapshot?: any) {
        if (((vacuumGripperSnapshot != null && vacuumGripperSnapshot instanceof <any>VacuumGripperSnapshot) || vacuumGripperSnapshot === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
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
            if (this.consumer === undefined) { this.consumer = null; } 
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
     * @param {VacuumGripperData} vacuumGripperData
     * @param {number} oldValue
     * @param {number} rotation
     */
    public async notifySetRotation(vacuumGripperData: VacuumGripperData, oldValue: number, rotation: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {VacuumGripperData} vacuumGripperData
     * @param {number} oldValue
     * @param {number} height
     */
    public async notifySetHeight(vacuumGripperData: VacuumGripperData, oldValue: number, height: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {VacuumGripperData} vacuumGripperData
     * @param {number} oldValue
     * @param {number} forward
     */
    public async notifySetForward(vacuumGripperData: VacuumGripperData, oldValue: number, forward: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineData} machineData
     * @param {string} oldValue
     * @param {string} machineName
     */
    public async notifySetMachineName(machineData: MachineData, oldValue: string, machineName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineData} machineData
     * @param {MachineState} oldValue
     * @param {MachineState} state
     */
    public async notifySetState(machineData: MachineData, oldValue: MachineState, state: MachineState) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MachineData} machineData
     * @param {Date} oldValue
     * @param {Date} timestamp
     */
    public async notifySetTimestamp(machineData: MachineData, oldValue: Date, timestamp: Date) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
VacuumGripperSnapshotAllObserver["__class"] = "ftdt.VacuumGripperSnapshotAllObserver";
VacuumGripperSnapshotAllObserver["__interfaces"] = ["ftdt.MachineDataObserver","ftdt.VacuumGripperDataObserver","ftdt.VacuumGripperSnapshotObserver"];





import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperSnapshotObserver } from 'ftdt/VacuumGripperSnapshotObserver';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';

