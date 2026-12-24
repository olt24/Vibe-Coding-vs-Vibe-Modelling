/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ConveyorBeltTwinAllObserver implements ConveyorBeltTwinObserver {
    /* Default method injected from ftdt.ConveyorBeltTwinObserver */
    public notifyBuild(conveyorBeltTwin?: any) {
        if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltTwin) || conveyorBeltTwin === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltData) || conveyorBeltTwin === null)) {
            return <any>this.notifyBuild$ftdt_ConveyorBeltData(conveyorBeltTwin);
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>MachineData) || conveyorBeltTwin === null)) {
            return <any>this.notifyBuild$ftdt_MachineData(conveyorBeltTwin);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from ftdt.ConveyorBeltTwinObserver */
    public maybeNotifyBuild(conveyorBeltTwin?: any, scope?: any) {
        if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltTwin) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(conveyorBeltTwin);
                }
            })();
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>ConveyorBeltData) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_ConveyorBeltData$umlp_backendrte_common_NotificationScope(conveyorBeltTwin, scope);
        } else if (((conveyorBeltTwin != null && conveyorBeltTwin instanceof <any>MachineData) || conveyorBeltTwin === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$ftdt_MachineData$umlp_backendrte_common_NotificationScope(conveyorBeltTwin, scope);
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
     * @param {ConveyorBeltData} conveyorBeltData
     * @param {boolean} oldValue
     * @param {boolean} forward
     */
    public async notifySetForward(conveyorBeltData: ConveyorBeltData, oldValue: boolean, forward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {ConveyorBeltData} conveyorBeltData
     * @param {boolean} oldValue
     * @param {boolean} conveyorRunning
     */
    public async notifySetConveyorRunning(conveyorBeltData: ConveyorBeltData, oldValue: boolean, conveyorRunning: boolean) {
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
ConveyorBeltTwinAllObserver["__class"] = "ftdt.ConveyorBeltTwinAllObserver";
ConveyorBeltTwinAllObserver["__interfaces"] = ["ftdt.ConveyorBeltTwinObserver","ftdt.ConveyorBeltDataObserver","ftdt.MachineDataObserver"];





import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { ConveyorBeltTwinObserver } from 'ftdt/ConveyorBeltTwinObserver';


import { MachineState } from 'ftdt/MachineState';


import { MachineData } from 'ftdt/MachineData';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

