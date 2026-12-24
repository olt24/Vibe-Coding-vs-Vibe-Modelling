/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringMultiProcessingCommandSendingObserver implements MonitoringMultiProcessingObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActOvenInward(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setActOvenInward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSensOven(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setSensOven(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetOvenLight(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setOvenLight(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActGripperToOven(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setActGripperToOven(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSensTurntablePosVacuum(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setSensTurntablePosVacuum(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActRotClockwise(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setActRotClockwise(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetSensTurntablePosSaw(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setSensTurntablePosSaw(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActSaw(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setActSaw(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorForward(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setConveyorForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMultiProcessing} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCompressor(p: MonitoringMultiProcessing, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setCompressor(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDisplayName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setDisplayName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMqttTopic(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setMqttTopic(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MonitoringMachine, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTemperature(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setTemperature(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRpm(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setRpm(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCo2PerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setCo2PerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElectricityKwhPerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setElectricityKwhPerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetLastMaintenance(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setLastMaintenance(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMaintenanceDue(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setMaintenanceDue(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRegistrationIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setRegistrationIndex(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLineIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_setLineIndex(p.getGemId(), o));
    }

    constructor() {
    }
}
MonitoringMultiProcessingCommandSendingObserver["__class"] = "dtps.client.MonitoringMultiProcessingCommandSendingObserver";
MonitoringMultiProcessingCommandSendingObserver["__interfaces"] = ["dtps.MonitoringMachineObserver","dtps.MonitoringMultiProcessingObserver"];





import { MonitoringMultiProcessing_setTemperature } from 'dtps/commands/MonitoringMultiProcessing_setTemperature';


import { MonitoringMultiProcessing_setState } from 'dtps/commands/MonitoringMultiProcessing_setState';


import { MonitoringMultiProcessing_setSensTurntablePosVacuum } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosVacuum';


import { MonitoringMultiProcessing_setSensTurntablePosSaw } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosSaw';


import { MonitoringMultiProcessing_setSensOven } from 'dtps/commands/MonitoringMultiProcessing_setSensOven';


import { MonitoringMultiProcessing_setRpm } from 'dtps/commands/MonitoringMultiProcessing_setRpm';


import { MonitoringMultiProcessing_setRegistrationIndex } from 'dtps/commands/MonitoringMultiProcessing_setRegistrationIndex';


import { MonitoringMultiProcessing_setOvenLight } from 'dtps/commands/MonitoringMultiProcessing_setOvenLight';


import { MonitoringMultiProcessing_setName } from 'dtps/commands/MonitoringMultiProcessing_setName';


import { MonitoringMultiProcessing_setMqttTopic } from 'dtps/commands/MonitoringMultiProcessing_setMqttTopic';


import { MonitoringMultiProcessing_setMaintenanceDue } from 'dtps/commands/MonitoringMultiProcessing_setMaintenanceDue';


import { MonitoringMultiProcessing_setLineIndex } from 'dtps/commands/MonitoringMultiProcessing_setLineIndex';


import { MonitoringMultiProcessing_setLastMaintenance } from 'dtps/commands/MonitoringMultiProcessing_setLastMaintenance';


import { MonitoringMultiProcessing_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringMultiProcessing_setElectricityKwhPerEvent';


import { MonitoringMultiProcessing_setDisplayName } from 'dtps/commands/MonitoringMultiProcessing_setDisplayName';


import { MonitoringMultiProcessing_setConveyorRunning } from 'dtps/commands/MonitoringMultiProcessing_setConveyorRunning';


import { MonitoringMultiProcessing_setConveyorForward } from 'dtps/commands/MonitoringMultiProcessing_setConveyorForward';


import { MonitoringMultiProcessing_setCompressor } from 'dtps/commands/MonitoringMultiProcessing_setCompressor';


import { MonitoringMultiProcessing_setCo2PerEvent } from 'dtps/commands/MonitoringMultiProcessing_setCo2PerEvent';


import { MonitoringMultiProcessing_setActSaw } from 'dtps/commands/MonitoringMultiProcessing_setActSaw';


import { MonitoringMultiProcessing_setActRotClockwise } from 'dtps/commands/MonitoringMultiProcessing_setActRotClockwise';


import { MonitoringMultiProcessing_setActOvenInward } from 'dtps/commands/MonitoringMultiProcessing_setActOvenInward';


import { MonitoringMultiProcessing_setActGripperToOven } from 'dtps/commands/MonitoringMultiProcessing_setActGripperToOven';


import { MonitoringMultiProcessingObserver } from 'dtps/MonitoringMultiProcessingObserver';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

