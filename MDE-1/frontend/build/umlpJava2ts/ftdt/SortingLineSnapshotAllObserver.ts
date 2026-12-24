/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SortingLineSnapshotAllObserver implements SortingLineSnapshotObserver {
    /* Default method injected from ftdt.SortingLineSnapshotObserver */
    public notifyBuild(sortingLineSnapshot?: any) {
        if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>SortingLineSnapshot) || sortingLineSnapshot === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>SortingLineData) || sortingLineSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_SortingLineData(sortingLineSnapshot);
        } else if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>MachineData) || sortingLineSnapshot === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(sortingLineSnapshot);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.SortingLineSnapshotObserver */
    public maybeNotifyBuild(sortingLineSnapshot?: any, scope?: any) {
        if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>SortingLineSnapshot) || sortingLineSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(sortingLineSnapshot);
                }
            })();
        } else if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>SortingLineData) || sortingLineSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_SortingLineData$umlp_backendrte_common_NotificationScope(sortingLineSnapshot, scope);
        } else if (((sortingLineSnapshot != null && sortingLineSnapshot instanceof <any>MachineData) || sortingLineSnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(sortingLineSnapshot, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetConveyorRunning(sortingLineData: SortingLineData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetColorPresent(sortingLineData: SortingLineData, oldValue: Colour, o: Colour, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetColorPresent(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    async maybeNotifySetEjectedToBranch(sortingLineData: SortingLineData, oldValue: Branch, o: Branch, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetEjectedToBranch(sortingLineData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    notifyBuild$ftdt_SortingLineData(sortingLineData: SortingLineData) {
    }
    /* Default method injected from ftdt.SortingLineDataObserver */
    maybeNotifyBuild$ftdt_SortingLineData$umlp_backendrte_common_NotificationScope(sortingLineData: SortingLineData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(sortingLineData);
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
     * @param {SortingLineData} sortingLineData
     * @param {boolean} oldValue
     * @param {boolean} conveyorRunning
     */
    public async notifySetConveyorRunning(sortingLineData: SortingLineData, oldValue: boolean, conveyorRunning: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SortingLineData} sortingLineData
     * @param {Colour} oldValue
     * @param {Colour} colorPresent
     */
    public async notifySetColorPresent(sortingLineData: SortingLineData, oldValue: Colour, colorPresent: Colour) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SortingLineData} sortingLineData
     * @param {Branch} oldValue
     * @param {Branch} ejectedToBranch
     */
    public async notifySetEjectedToBranch(sortingLineData: SortingLineData, oldValue: Branch, ejectedToBranch: Branch) {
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
SortingLineSnapshotAllObserver["__class"] = "ftdt.SortingLineSnapshotAllObserver";
SortingLineSnapshotAllObserver["__interfaces"] = ["ftdt.SortingLineDataObserver","ftdt.MachineDataObserver","ftdt.SortingLineSnapshotObserver"];





import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SortingLineSnapshotObserver } from 'ftdt/SortingLineSnapshotObserver';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

