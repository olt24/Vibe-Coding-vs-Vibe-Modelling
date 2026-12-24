/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MultiProcessingDataAllObserver implements MultiProcessingDataObserver {
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetGripperPosition(multiProcessingData: MultiProcessingData, oldValue: GripperPosition, o: GripperPosition, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetGripperPosition(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosVacuum(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosVacuum(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosBelt(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosBelt(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetTurntablePosSaw(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTurntablePosSaw(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetSensOven(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSensOven(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetOvenLight(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOvenLight(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    async maybeNotifySetCompressorOn(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompressorOn(multiProcessingData, oldValue, o);
        }
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    public notifyBuild(multiProcessingData?: any) {
        if (((multiProcessingData != null && multiProcessingData instanceof <any>MultiProcessingData) || multiProcessingData === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((multiProcessingData != null && multiProcessingData instanceof <any>MachineData) || multiProcessingData === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(multiProcessingData);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.MultiProcessingDataObserver */
    public maybeNotifyBuild(multiProcessingData?: any, scope?: any) {
        if (((multiProcessingData != null && multiProcessingData instanceof <any>MultiProcessingData) || multiProcessingData === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(multiProcessingData);
                }
            })();
        } else if (((multiProcessingData != null && multiProcessingData instanceof <any>MachineData) || multiProcessingData === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(multiProcessingData, scope);
        } else throw new Error('invalid overload');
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
     * @param {MultiProcessingData} multiProcessingData
     * @param {GripperPosition} oldValue
     * @param {GripperPosition} gripperPosition
     */
    public async notifySetGripperPosition(multiProcessingData: MultiProcessingData, oldValue: GripperPosition, gripperPosition: GripperPosition) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} turntablePosVacuum
     */
    public async notifySetTurntablePosVacuum(multiProcessingData: MultiProcessingData, oldValue: boolean, turntablePosVacuum: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} turntablePosBelt
     */
    public async notifySetTurntablePosBelt(multiProcessingData: MultiProcessingData, oldValue: boolean, turntablePosBelt: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} turntablePosSaw
     */
    public async notifySetTurntablePosSaw(multiProcessingData: MultiProcessingData, oldValue: boolean, turntablePosSaw: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} sensOven
     */
    public async notifySetSensOven(multiProcessingData: MultiProcessingData, oldValue: boolean, sensOven: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} ovenLight
     */
    public async notifySetOvenLight(multiProcessingData: MultiProcessingData, oldValue: boolean, ovenLight: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MultiProcessingData} multiProcessingData
     * @param {boolean} oldValue
     * @param {boolean} compressorOn
     */
    public async notifySetCompressorOn(multiProcessingData: MultiProcessingData, oldValue: boolean, compressorOn: boolean) {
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
MultiProcessingDataAllObserver["__class"] = "ftdt.MultiProcessingDataAllObserver";
MultiProcessingDataAllObserver["__interfaces"] = ["ftdt.MultiProcessingDataObserver","ftdt.MachineDataObserver"];





import { MultiProcessingDataObserver } from 'ftdt/MultiProcessingDataObserver';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { GripperPosition } from 'ftdt/GripperPosition';

