/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringVacuumGripperCommandSendingObserver implements MonitoringVacuumGripperObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActVerticalUp(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActVerticalUp(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActVerticalDown(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActVerticalDown(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActRotRight(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActRotRight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActRotLeft(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActRotLeft(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActArmOut(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActArmOut(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActArmIn(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setActArmIn(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCompressorOn(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setCompressorOn(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetValve(p: MonitoringVacuumGripper, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setValve(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRotation(p: MonitoringVacuumGripper, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setRotation(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetHeight(p: MonitoringVacuumGripper, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setHeight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringVacuumGripper} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetForward(p: MonitoringVacuumGripper, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDisplayName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setDisplayName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMqttTopic(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setMqttTopic(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MonitoringMachine, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTemperature(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setTemperature(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRpm(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setRpm(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCo2PerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setCo2PerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElectricityKwhPerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setElectricityKwhPerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetLastMaintenance(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setLastMaintenance(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMaintenanceDue(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setMaintenanceDue(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRegistrationIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setRegistrationIndex(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLineIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_setLineIndex(p.getGemId(), o));
    }

    constructor() {
    }
}
MonitoringVacuumGripperCommandSendingObserver["__class"] = "dtps.client.MonitoringVacuumGripperCommandSendingObserver";
MonitoringVacuumGripperCommandSendingObserver["__interfaces"] = ["dtps.MonitoringVacuumGripperObserver","dtps.MonitoringMachineObserver"];





import { MonitoringVacuumGripper_setValve } from 'dtps/commands/MonitoringVacuumGripper_setValve';


import { MonitoringVacuumGripper_setTemperature } from 'dtps/commands/MonitoringVacuumGripper_setTemperature';


import { MonitoringVacuumGripper_setState } from 'dtps/commands/MonitoringVacuumGripper_setState';


import { MonitoringVacuumGripper_setRpm } from 'dtps/commands/MonitoringVacuumGripper_setRpm';


import { MonitoringVacuumGripper_setRotation } from 'dtps/commands/MonitoringVacuumGripper_setRotation';


import { MonitoringVacuumGripper_setRegistrationIndex } from 'dtps/commands/MonitoringVacuumGripper_setRegistrationIndex';


import { MonitoringVacuumGripper_setName } from 'dtps/commands/MonitoringVacuumGripper_setName';


import { MonitoringVacuumGripper_setMqttTopic } from 'dtps/commands/MonitoringVacuumGripper_setMqttTopic';


import { MonitoringVacuumGripper_setMaintenanceDue } from 'dtps/commands/MonitoringVacuumGripper_setMaintenanceDue';


import { MonitoringVacuumGripper_setLineIndex } from 'dtps/commands/MonitoringVacuumGripper_setLineIndex';


import { MonitoringVacuumGripper_setLastMaintenance } from 'dtps/commands/MonitoringVacuumGripper_setLastMaintenance';


import { MonitoringVacuumGripper_setHeight } from 'dtps/commands/MonitoringVacuumGripper_setHeight';


import { MonitoringVacuumGripper_setForward } from 'dtps/commands/MonitoringVacuumGripper_setForward';


import { MonitoringVacuumGripper_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringVacuumGripper_setElectricityKwhPerEvent';


import { MonitoringVacuumGripper_setDisplayName } from 'dtps/commands/MonitoringVacuumGripper_setDisplayName';


import { MonitoringVacuumGripper_setCompressorOn } from 'dtps/commands/MonitoringVacuumGripper_setCompressorOn';


import { MonitoringVacuumGripper_setCo2PerEvent } from 'dtps/commands/MonitoringVacuumGripper_setCo2PerEvent';


import { MonitoringVacuumGripper_setActVerticalUp } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalUp';


import { MonitoringVacuumGripper_setActVerticalDown } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalDown';


import { MonitoringVacuumGripper_setActRotRight } from 'dtps/commands/MonitoringVacuumGripper_setActRotRight';


import { MonitoringVacuumGripper_setActRotLeft } from 'dtps/commands/MonitoringVacuumGripper_setActRotLeft';


import { MonitoringVacuumGripper_setActArmOut } from 'dtps/commands/MonitoringVacuumGripper_setActArmOut';


import { MonitoringVacuumGripper_setActArmIn } from 'dtps/commands/MonitoringVacuumGripper_setActArmIn';


import { MonitoringVacuumGripperObserver } from 'dtps/MonitoringVacuumGripperObserver';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

