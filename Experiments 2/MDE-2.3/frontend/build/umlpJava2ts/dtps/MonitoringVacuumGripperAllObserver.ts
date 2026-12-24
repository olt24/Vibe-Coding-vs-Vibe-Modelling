/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringVacuumGripperAllObserver implements MonitoringVacuumGripperObserver {
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActVerticalUp(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActVerticalUp(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActVerticalDown(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActVerticalDown(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActRotRight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActRotRight(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActRotLeft(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActRotLeft(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActArmOut(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActArmOut(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetActArmIn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActArmIn(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetCompressorOn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompressorOn(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetValve(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetValve(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetRotation(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRotation(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetHeight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetHeight(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    async maybeNotifySetForward(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(monitoringVacuumGripper, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    public notifyBuild(monitoringVacuumGripper?: any) {
        if (((monitoringVacuumGripper != null && monitoringVacuumGripper instanceof <any>MonitoringVacuumGripper) || monitoringVacuumGripper === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
            })();
        } else if (((monitoringVacuumGripper != null && monitoringVacuumGripper instanceof <any>MonitoringMachine) || monitoringVacuumGripper === null)) {
            return <any>this.notifyBuild$dtps_MonitoringMachine(monitoringVacuumGripper);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringVacuumGripperObserver */
    public maybeNotifyBuild(monitoringVacuumGripper?: any, scope?: any) {
        if (((monitoringVacuumGripper != null && monitoringVacuumGripper instanceof <any>MonitoringVacuumGripper) || monitoringVacuumGripper === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            if (this.consumer === undefined) { this.consumer = null; } 
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(monitoringVacuumGripper);
                }
            })();
        } else if (((monitoringVacuumGripper != null && monitoringVacuumGripper instanceof <any>MonitoringMachine) || monitoringVacuumGripper === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringVacuumGripper, scope);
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
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actVerticalUp
     */
    public async notifySetActVerticalUp(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actVerticalUp: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actVerticalDown
     */
    public async notifySetActVerticalDown(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actVerticalDown: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actRotRight
     */
    public async notifySetActRotRight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actRotRight: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actRotLeft
     */
    public async notifySetActRotLeft(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actRotLeft: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actArmOut
     */
    public async notifySetActArmOut(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actArmOut: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} actArmIn
     */
    public async notifySetActArmIn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, actArmIn: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} compressorOn
     */
    public async notifySetCompressorOn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, compressorOn: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {boolean} oldValue
     * @param {boolean} valve
     */
    public async notifySetValve(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, valve: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {number} oldValue
     * @param {number} rotation
     */
    public async notifySetRotation(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, rotation: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {number} oldValue
     * @param {number} height
     */
    public async notifySetHeight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, height: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} monitoringVacuumGripper
     * @param {number} oldValue
     * @param {number} forward
     */
    public async notifySetForward(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, forward: number) {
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
MonitoringVacuumGripperAllObserver["__class"] = "dtps.MonitoringVacuumGripperAllObserver";
MonitoringVacuumGripperAllObserver["__interfaces"] = ["dtps.MonitoringVacuumGripperObserver","dtps.MonitoringMachineObserver"];





import { MonitoringVacuumGripperObserver } from 'dtps/MonitoringVacuumGripperObserver';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

