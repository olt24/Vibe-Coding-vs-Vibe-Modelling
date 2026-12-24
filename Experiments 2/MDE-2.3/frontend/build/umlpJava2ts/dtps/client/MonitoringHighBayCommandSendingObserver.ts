/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class MonitoringHighBayCommandSendingObserver implements MonitoringHighBayObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {MonitoringHighBay} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActDown(p: MonitoringHighBay, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setActDown(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringHighBay} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActUp(p: MonitoringHighBay, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setActUp(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringHighBay} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActCantileverForward(p: MonitoringHighBay, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setActCantileverForward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringHighBay} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetActCantileverBackward(p: MonitoringHighBay, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setActCantileverBackward(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDisplayName(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setDisplayName(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMqttTopic(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setMqttTopic(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {MachineState} oldValue
     * @param {MachineState} o
     */
    public async notifySetState(p: MonitoringMachine, oldValue: MachineState, o: MachineState) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTemperature(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setTemperature(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRpm(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setRpm(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCo2PerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setCo2PerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetElectricityKwhPerEvent(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setElectricityKwhPerEvent(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetLastMaintenance(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setLastMaintenance(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMaintenanceDue(p: MonitoringMachine, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setMaintenanceDue(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRegistrationIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setRegistrationIndex(p.getGemId(), o));
    }

    /**
     * 
     * @param {MonitoringMachine} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLineIndex(p: MonitoringMachine, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_setLineIndex(p.getGemId(), o));
    }

    constructor() {
    }
}
MonitoringHighBayCommandSendingObserver["__class"] = "dtps.client.MonitoringHighBayCommandSendingObserver";
MonitoringHighBayCommandSendingObserver["__interfaces"] = ["dtps.MonitoringMachineObserver","dtps.MonitoringHighBayObserver"];





import { MonitoringHighBay_setTemperature } from 'dtps/commands/MonitoringHighBay_setTemperature';


import { MonitoringHighBay_setState } from 'dtps/commands/MonitoringHighBay_setState';


import { MonitoringHighBay_setRpm } from 'dtps/commands/MonitoringHighBay_setRpm';


import { MonitoringHighBay_setRegistrationIndex } from 'dtps/commands/MonitoringHighBay_setRegistrationIndex';


import { MonitoringHighBay_setName } from 'dtps/commands/MonitoringHighBay_setName';


import { MonitoringHighBay_setMqttTopic } from 'dtps/commands/MonitoringHighBay_setMqttTopic';


import { MonitoringHighBay_setMaintenanceDue } from 'dtps/commands/MonitoringHighBay_setMaintenanceDue';


import { MonitoringHighBay_setLineIndex } from 'dtps/commands/MonitoringHighBay_setLineIndex';


import { MonitoringHighBay_setLastMaintenance } from 'dtps/commands/MonitoringHighBay_setLastMaintenance';


import { MonitoringHighBay_setElectricityKwhPerEvent } from 'dtps/commands/MonitoringHighBay_setElectricityKwhPerEvent';


import { MonitoringHighBay_setDisplayName } from 'dtps/commands/MonitoringHighBay_setDisplayName';


import { MonitoringHighBay_setCo2PerEvent } from 'dtps/commands/MonitoringHighBay_setCo2PerEvent';


import { MonitoringHighBay_setActUp } from 'dtps/commands/MonitoringHighBay_setActUp';


import { MonitoringHighBay_setActDown } from 'dtps/commands/MonitoringHighBay_setActDown';


import { MonitoringHighBay_setActCantileverForward } from 'dtps/commands/MonitoringHighBay_setActCantileverForward';


import { MonitoringHighBay_setActCantileverBackward } from 'dtps/commands/MonitoringHighBay_setActCantileverBackward';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MonitoringHighBayObserver } from 'dtps/MonitoringHighBayObserver';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MachineState } from 'dtps/MachineState';

