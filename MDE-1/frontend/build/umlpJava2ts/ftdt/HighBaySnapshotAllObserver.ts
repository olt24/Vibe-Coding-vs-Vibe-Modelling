/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class HighBaySnapshotAllObserver implements HighBaySnapshotObserver {
    /* Default method injected from ftdt.HighBaySnapshotObserver */
    public notifyBuild(highBaySnapshot?: any) {
        if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBaySnapshot) || highBaySnapshot === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBayData) || highBaySnapshot === null)) {
            return <any>this.notifyBuild$ftdt_HighBayData(highBaySnapshot);
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>MachineData) || highBaySnapshot === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(highBaySnapshot);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.HighBaySnapshotObserver */
    public maybeNotifyBuild(highBaySnapshot?: any, scope?: any) {
        if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBaySnapshot) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(highBaySnapshot);
                }
            })();
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>HighBayData) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_HighBayData$umlp_backendrte_common_NotificationScope(highBaySnapshot, scope);
        } else if (((highBaySnapshot != null && highBaySnapshot instanceof <any>MachineData) || highBaySnapshot === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(highBaySnapshot, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverForward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverBackward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverUp(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverUp(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetCantileverDown(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCantileverDown(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetConveyorForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorForward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetConveyorBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorBackward(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetHorizontal(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHorizontal(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    async maybeNotifySetHeight(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeight(highBayData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    notifyBuild$ftdt_HighBayData(highBayData: HighBayData) {
    }
    /* Default method injected from ftdt.HighBayDataObserver */
    maybeNotifyBuild$ftdt_HighBayData$umlp_backendrte_common_NotificationScope(highBayData: HighBayData, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(highBayData);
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
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} cantileverForward
     */
    public async notifySetCantileverForward(highBayData: HighBayData, oldValue: boolean, cantileverForward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} cantileverBackward
     */
    public async notifySetCantileverBackward(highBayData: HighBayData, oldValue: boolean, cantileverBackward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} cantileverUp
     */
    public async notifySetCantileverUp(highBayData: HighBayData, oldValue: boolean, cantileverUp: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} cantileverDown
     */
    public async notifySetCantileverDown(highBayData: HighBayData, oldValue: boolean, cantileverDown: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} conveyorForward
     */
    public async notifySetConveyorForward(highBayData: HighBayData, oldValue: boolean, conveyorForward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {boolean} oldValue
     * @param {boolean} conveyorBackward
     */
    public async notifySetConveyorBackward(highBayData: HighBayData, oldValue: boolean, conveyorBackward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {number} oldValue
     * @param {number} horizontal
     */
    public async notifySetHorizontal(highBayData: HighBayData, oldValue: number, horizontal: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {HighBayData} highBayData
     * @param {number} oldValue
     * @param {number} height
     */
    public async notifySetHeight(highBayData: HighBayData, oldValue: number, height: number) {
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
HighBaySnapshotAllObserver["__class"] = "ftdt.HighBaySnapshotAllObserver";
HighBaySnapshotAllObserver["__interfaces"] = ["ftdt.HighBayDataObserver","ftdt.HighBaySnapshotObserver","ftdt.MachineDataObserver"];





import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { HighBaySnapshotObserver } from 'ftdt/HighBaySnapshotObserver';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { HighBayData } from 'ftdt/HighBayData';

