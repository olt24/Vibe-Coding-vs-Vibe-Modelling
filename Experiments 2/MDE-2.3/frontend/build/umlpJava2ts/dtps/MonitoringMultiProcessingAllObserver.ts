/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringMultiProcessingAllObserver implements MonitoringMultiProcessingObserver {
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetConveyorRunning(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetActOvenInward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActOvenInward(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetSensOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSensOven(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetOvenLight(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetOvenLight(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetActGripperToOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActGripperToOven(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetSensTurntablePosVacuum(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSensTurntablePosVacuum(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetActRotClockwise(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActRotClockwise(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetSensTurntablePosSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSensTurntablePosSaw(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetActSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActSaw(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetConveyorForward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorForward(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    async maybeNotifySetCompressor(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompressor(monitoringMultiProcessing, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    public notifyBuild(monitoringMultiProcessing?: any) {
        if (((monitoringMultiProcessing != null && monitoringMultiProcessing instanceof <any>MonitoringMultiProcessing) || monitoringMultiProcessing === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((monitoringMultiProcessing != null && monitoringMultiProcessing instanceof <any>MonitoringMachine) || monitoringMultiProcessing === null)) {
            return <any>this.notifyBuild$dtps_MonitoringMachine(monitoringMultiProcessing);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringMultiProcessingObserver */
    public maybeNotifyBuild(monitoringMultiProcessing?: any, scope?: any) {
        if (((monitoringMultiProcessing != null && monitoringMultiProcessing instanceof <any>MonitoringMultiProcessing) || monitoringMultiProcessing === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(monitoringMultiProcessing);
                }
            })();
        } else if (((monitoringMultiProcessing != null && monitoringMultiProcessing instanceof <any>MonitoringMachine) || monitoringMultiProcessing === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringMultiProcessing, scope);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetName(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetName(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetDisplayName(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDisplayName(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetMqttTopic(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMqttTopic(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetState(monitoringMachine: MonitoringMachine, oldValue: MachineState, o: MachineState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetTemperature(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTemperature(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetRpm(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRpm(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetCo2PerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCo2PerEvent(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetElectricityKwhPerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetElectricityKwhPerEvent(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetLastMaintenance(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetLastMaintenance(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetMaintenanceDue(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMaintenanceDue(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetRegistrationIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRegistrationIndex(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    async maybeNotifySetLineIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetLineIndex(monitoringMachine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    notifyBuild$dtps_MonitoringMachine(monitoringMachine: MonitoringMachine) {
    }
    /* Default method injected from dtps.MonitoringMachineObserver */
    maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringMachine: MonitoringMachine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(monitoringMachine);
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
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} conveyorRunning
     */
    public async notifySetConveyorRunning(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, conveyorRunning: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} actOvenInward
     */
    public async notifySetActOvenInward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, actOvenInward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} sensOven
     */
    public async notifySetSensOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, sensOven: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} ovenLight
     */
    public async notifySetOvenLight(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, ovenLight: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} actGripperToOven
     */
    public async notifySetActGripperToOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, actGripperToOven: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} sensTurntablePosVacuum
     */
    public async notifySetSensTurntablePosVacuum(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, sensTurntablePosVacuum: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} actRotClockwise
     */
    public async notifySetActRotClockwise(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, actRotClockwise: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} sensTurntablePosSaw
     */
    public async notifySetSensTurntablePosSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, sensTurntablePosSaw: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} actSaw
     */
    public async notifySetActSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, actSaw: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} conveyorForward
     */
    public async notifySetConveyorForward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, conveyorForward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} monitoringMultiProcessing
     * @param {boolean} oldValue
     * @param {boolean} compressor
     */
    public async notifySetCompressor(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, compressor: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {string} oldValue
     * @param {string} name
     */
    public async notifySetName(monitoringMachine: MonitoringMachine, oldValue: string, name: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {string} oldValue
     * @param {string} displayName
     */
    public async notifySetDisplayName(monitoringMachine: MonitoringMachine, oldValue: string, displayName: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {string} oldValue
     * @param {string} mqttTopic
     */
    public async notifySetMqttTopic(monitoringMachine: MonitoringMachine, oldValue: string, mqttTopic: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {MachineState} oldValue
     * @param {MachineState} state
     */
    public async notifySetState(monitoringMachine: MonitoringMachine, oldValue: MachineState, state: MachineState) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} temperature
     */
    public async notifySetTemperature(monitoringMachine: MonitoringMachine, oldValue: number, temperature: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} rpm
     */
    public async notifySetRpm(monitoringMachine: MonitoringMachine, oldValue: number, rpm: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} co2PerEvent
     */
    public async notifySetCo2PerEvent(monitoringMachine: MonitoringMachine, oldValue: number, co2PerEvent: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} electricityKwhPerEvent
     */
    public async notifySetElectricityKwhPerEvent(monitoringMachine: MonitoringMachine, oldValue: number, electricityKwhPerEvent: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {string} oldValue
     * @param {string} lastMaintenance
     */
    public async notifySetLastMaintenance(monitoringMachine: MonitoringMachine, oldValue: string, lastMaintenance: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {string} oldValue
     * @param {string} maintenanceDue
     */
    public async notifySetMaintenanceDue(monitoringMachine: MonitoringMachine, oldValue: string, maintenanceDue: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} registrationIndex
     */
    public async notifySetRegistrationIndex(monitoringMachine: MonitoringMachine, oldValue: number, registrationIndex: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringMachine} monitoringMachine
     * @param {number} oldValue
     * @param {number} lineIndex
     */
    public async notifySetLineIndex(monitoringMachine: MonitoringMachine, oldValue: number, lineIndex: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
MonitoringMultiProcessingAllObserver["__class"] = "dtps.MonitoringMultiProcessingAllObserver";
MonitoringMultiProcessingAllObserver["__interfaces"] = ["dtps.MonitoringMachineObserver","dtps.MonitoringMultiProcessingObserver"];





import { MonitoringMultiProcessingObserver } from 'dtps/MonitoringMultiProcessingObserver';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

