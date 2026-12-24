/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringHighBayAllObserver implements MonitoringHighBayObserver {
    /* Default method injected from dtps.MonitoringHighBayObserver */
    async maybeNotifySetActDown(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActDown(monitoringHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringHighBayObserver */
    async maybeNotifySetActUp(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActUp(monitoringHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringHighBayObserver */
    async maybeNotifySetActCantileverForward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActCantileverForward(monitoringHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringHighBayObserver */
    async maybeNotifySetActCantileverBackward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActCantileverBackward(monitoringHighBay, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringHighBayObserver */
    public notifyBuild(monitoringHighBay?: any) {
        if (((monitoringHighBay != null && monitoringHighBay instanceof <any>MonitoringHighBay) || monitoringHighBay === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((monitoringHighBay != null && monitoringHighBay instanceof <any>MonitoringMachine) || monitoringHighBay === null)) {
            return <any>this.notifyBuild$dtps_MonitoringMachine(monitoringHighBay);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringHighBayObserver */
    public maybeNotifyBuild(monitoringHighBay?: any, scope?: any) {
        if (((monitoringHighBay != null && monitoringHighBay instanceof <any>MonitoringHighBay) || monitoringHighBay === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(monitoringHighBay);
                }
            })();
        } else if (((monitoringHighBay != null && monitoringHighBay instanceof <any>MonitoringMachine) || monitoringHighBay === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringHighBay, scope);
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
     * @param {MonitoringHighBay} monitoringHighBay
     * @param {boolean} oldValue
     * @param {boolean} actDown
     */
    public async notifySetActDown(monitoringHighBay: MonitoringHighBay, oldValue: boolean, actDown: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringHighBay} monitoringHighBay
     * @param {boolean} oldValue
     * @param {boolean} actUp
     */
    public async notifySetActUp(monitoringHighBay: MonitoringHighBay, oldValue: boolean, actUp: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringHighBay} monitoringHighBay
     * @param {boolean} oldValue
     * @param {boolean} actCantileverForward
     */
    public async notifySetActCantileverForward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, actCantileverForward: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringHighBay} monitoringHighBay
     * @param {boolean} oldValue
     * @param {boolean} actCantileverBackward
     */
    public async notifySetActCantileverBackward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, actCantileverBackward: boolean) {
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
MonitoringHighBayAllObserver["__class"] = "dtps.MonitoringHighBayAllObserver";
MonitoringHighBayAllObserver["__interfaces"] = ["dtps.MonitoringMachineObserver","dtps.MonitoringHighBayObserver"];





import { MonitoringHighBayObserver } from 'dtps/MonitoringHighBayObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MachineState } from 'dtps/MachineState';

