/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringSortingLineCommandSendingObserver implements MonitoringSortingLineObserver {
    /* Default method injected from dtps.MonitoringSortingLineObserver */
    async maybeNotifySetConveyorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConveyorRunning(monitoringSortingLine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringSortingLineObserver */
    async maybeNotifySetCompressorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCompressorRunning(monitoringSortingLine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringSortingLineObserver */
    async maybeNotifySetActRedEjector(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetActRedEjector(monitoringSortingLine, oldValue, o);
        }
    }
    /* Default method injected from dtps.MonitoringSortingLineObserver */
    public notifyBuild(monitoringSortingLine?: any) {
        if (((monitoringSortingLine != null && monitoringSortingLine instanceof <any>MonitoringSortingLine) || monitoringSortingLine === null)) {
            let __args = arguments;
            return <any>(() => {
            })();
        } else if (((monitoringSortingLine != null && monitoringSortingLine instanceof <any>MonitoringMachine) || monitoringSortingLine === null)) {
            return <any>this.notifyBuild$dtps_MonitoringMachine(monitoringSortingLine);
        } else throw new Error('invalid overload');
    }
    /* Default method injected from dtps.MonitoringSortingLineObserver */
    public maybeNotifyBuild(monitoringSortingLine?: any, scope?: any) {
        if (((monitoringSortingLine != null && monitoringSortingLine instanceof <any>MonitoringSortingLine) || monitoringSortingLine === null) && ((typeof scope === 'number') || scope === null)) {
            let __args = arguments;
            return <any>(() => {
                if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
                    this.notifyBuild(monitoringSortingLine);
                }
            })();
        } else if (((monitoringSortingLine != null && monitoringSortingLine instanceof <any>MonitoringMachine) || monitoringSortingLine === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>this.maybeNotifyBuild$dtps_MonitoringMachine$umlp_backendrte_common_NotificationScope(monitoringSortingLine, scope);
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
     * @param {MonitoringSortingLine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetConveyorRunning(p: MonitoringSortingLine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setConveyorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringSortingLine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetCompressorRunning(p: MonitoringSortingLine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setCompressorRunning(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringSortingLine} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActRedEjector(p: MonitoringSortingLine, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setActRedEjector(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDisplayName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setDisplayName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMqttTopic(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setMqttTopic(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MonitoringMachine, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTemperature(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setTemperature(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRpm(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setRpm(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCo2PerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setCo2PerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElectricityKwhPerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setElectricityKwhPerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetLastMaintenance(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setLastMaintenance(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMaintenanceDue(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setMaintenanceDue(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRegistrationIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setRegistrationIndex(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLineIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_setLineIndex(p.getGemId(), o));
    }

    constructor() {
    }
}
MonitoringSortingLineCommandSendingObserver["__class"] = "dtps.client.MonitoringSortingLineCommandSendingObserver";
MonitoringSortingLineCommandSendingObserver["__interfaces"] = ["dtps.MonitoringMachineObserver","dtps.MonitoringSortingLineObserver"];





import { MonitoringSortingLine_setTemperature } from 'dtps/commands/MonitoringSortingLine_setTemperature';


import { MonitoringSortingLine_setState } from 'dtps/commands/MonitoringSortingLine_setState';


import { MonitoringSortingLine_setRpm } from 'dtps/commands/MonitoringSortingLine_setRpm';


import { MonitoringSortingLine_setRegistrationIndex } from 'dtps/commands/MonitoringSortingLine_setRegistrationIndex';


import { MonitoringSortingLine_setName } from 'dtps/commands/MonitoringSortingLine_setName';


import { MonitoringSortingLine_setMqttTopic } from 'dtps/commands/MonitoringSortingLine_setMqttTopic';


import { MonitoringSortingLine_setMaintenanceDue } from 'dtps/commands/MonitoringSortingLine_setMaintenanceDue';


import { MonitoringSortingLine_setLineIndex } from 'dtps/commands/MonitoringSortingLine_setLineIndex';


import { MonitoringSortingLine_setLastMaintenance } from 'dtps/commands/MonitoringSortingLine_setLastMaintenance';


import { MonitoringSortingLine_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringSortingLine_setElectricityKwhPerEvent';


import { MonitoringSortingLine_setDisplayName } from 'dtps/commands/MonitoringSortingLine_setDisplayName';


import { MonitoringSortingLine_setConveyorRunning } from 'dtps/commands/MonitoringSortingLine_setConveyorRunning';


import { MonitoringSortingLine_setCompressorRunning } from 'dtps/commands/MonitoringSortingLine_setCompressorRunning';


import { MonitoringSortingLine_setCo2PerEvent } from 'dtps/commands/MonitoringSortingLine_setCo2PerEvent';


import { MonitoringSortingLine_setActRedEjector } from 'dtps/commands/MonitoringSortingLine_setActRedEjector';


import { MonitoringSortingLineObserver } from 'dtps/MonitoringSortingLineObserver';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

