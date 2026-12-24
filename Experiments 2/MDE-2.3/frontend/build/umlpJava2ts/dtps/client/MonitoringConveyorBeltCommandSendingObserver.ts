/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringConveyorBeltCommandSendingObserver implements MonitoringConveyorBeltObserver {
    /* Default method injected from dtps.MonitoringConveyorBeltObserver */
    async maybeNotifySetForward(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetForward(monitoringConveyorBelt, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringConveyorBeltObserver */
    async maybeNotifySetConveyorRunning(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(monitoringConveyorBelt, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringConveyorBeltObserver */
    public notifyBuild(monitoringConveyorBelt?: any) {
        if (((monitoringConveyorBelt != null && monitoringConveyorBelt instanceof <any>MonitoringConveyorBelt) || monitoringConveyorBelt === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((monitoringConveyorBelt != null && monitoringConveyorBelt instanceof <any>MonitoringMachine) || monitoringConveyorBelt === null)) {
            return <any>this.notifyBuild$dtps_MonitoringMachine(monitoringConveyorBelt);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringConveyorBeltObserver */
    public maybeNotifyBuild(monitoringConveyorBelt?: any, scope?: any) {
        if (((monitoringConveyorBelt != null && monitoringConveyorBelt instanceof <any>MonitoringConveyorBelt) || monitoringConveyorBelt === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(monitoringConveyorBelt);
                }
            })();
        } else if (((monitoringConveyorBelt != null && monitoringConveyorBelt instanceof <any>MonitoringMachine) || monitoringConveyorBelt === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringConveyorBelt, scope);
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
     * @param {MonitoringConveyorBelt} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetForward(p: MonitoringConveyorBelt, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringConveyorBelt} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: MonitoringConveyorBelt, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDisplayName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setDisplayName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMqttTopic(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setMqttTopic(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MonitoringMachine, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTemperature(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setTemperature(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRpm(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setRpm(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCo2PerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setCo2PerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElectricityKwhPerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setElectricityKwhPerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetLastMaintenance(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setLastMaintenance(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMaintenanceDue(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setMaintenanceDue(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRegistrationIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setRegistrationIndex(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLineIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_setLineIndex(p.getGemId(), o));
    }

    constructor() {
    }
}
MonitoringConveyorBeltCommandSendingObserver["__class"] = "dtps.client.MonitoringConveyorBeltCommandSendingObserver";
MonitoringConveyorBeltCommandSendingObserver["__interfaces"] = ["dtps.MonitoringConveyorBeltObserver","dtps.MonitoringMachineObserver"];





import { MonitoringConveyorBelt_setTemperature } from 'dtps/commands/MonitoringConveyorBelt_setTemperature';


import { MonitoringConveyorBelt_setState } from 'dtps/commands/MonitoringConveyorBelt_setState';


import { MonitoringConveyorBelt_setRpm } from 'dtps/commands/MonitoringConveyorBelt_setRpm';


import { MonitoringConveyorBelt_setRegistrationIndex } from 'dtps/commands/MonitoringConveyorBelt_setRegistrationIndex';


import { MonitoringConveyorBelt_setName } from 'dtps/commands/MonitoringConveyorBelt_setName';


import { MonitoringConveyorBelt_setMqttTopic } from 'dtps/commands/MonitoringConveyorBelt_setMqttTopic';


import { MonitoringConveyorBelt_setMaintenanceDue } from 'dtps/commands/MonitoringConveyorBelt_setMaintenanceDue';


import { MonitoringConveyorBelt_setLineIndex } from 'dtps/commands/MonitoringConveyorBelt_setLineIndex';


import { MonitoringConveyorBelt_setLastMaintenance } from 'dtps/commands/MonitoringConveyorBelt_setLastMaintenance';


import { MonitoringConveyorBelt_setForward } from 'dtps/commands/MonitoringConveyorBelt_setForward';


import { MonitoringConveyorBelt_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringConveyorBelt_setElectricityKwhPerEvent';


import { MonitoringConveyorBelt_setDisplayName } from 'dtps/commands/MonitoringConveyorBelt_setDisplayName';


import { MonitoringConveyorBelt_setConveyorRunning } from 'dtps/commands/MonitoringConveyorBelt_setConveyorRunning';


import { MonitoringConveyorBelt_setCo2PerEvent } from 'dtps/commands/MonitoringConveyorBelt_setCo2PerEvent';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringConveyorBeltObserver } from 'dtps/MonitoringConveyorBeltObserver';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MachineState } from 'dtps/MachineState';

