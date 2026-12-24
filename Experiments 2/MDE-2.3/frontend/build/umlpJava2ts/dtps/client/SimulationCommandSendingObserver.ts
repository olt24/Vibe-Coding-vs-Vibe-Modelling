/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationCommandSendingObserver implements SimulationObserver {
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetSimulationId(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationId(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetName(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetName(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetState(simulation: Simulation, oldValue: SimulationState, o: SimulationState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetFailureReason(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFailureReason(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetFullSimulation(simulation: Simulation, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFullSimulation(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetMachineKeys(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineKeys(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetStartTime(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStartTime(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetDuration(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDuration(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetTotalConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalConsumption(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetAvgConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetAvgConsumption(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetCountMachines(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCountMachines(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifyAddSlots(simulation: Simulation, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddSlots(simulation, arg, indexInList);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifyRemoveSlots(simulation: Simulation, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveSlots(simulation, arg, idx);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    notifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    maybeNotifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetSlots(simulation, idx, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetConfig(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConfig(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    notifyBuild(simulation: Simulation) {
    }
    /* Default method injected from dtps.SimulationObserver */
    maybeNotifyBuild(simulation: Simulation, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulation);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {Simulation} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetSimulationId(p: Simulation, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setSimulationId(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetName(p: Simulation, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setName(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {SimulationState} oldValue
     * @param {SimulationState} o
     */
    public async notifySetState(p: Simulation, oldValue: SimulationState, o: SimulationState) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setState(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetFailureReason(p: Simulation, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setFailureReason(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFullSimulation(p: Simulation, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setFullSimulation(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachineKeys(p: Simulation, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setMachineKeys(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetStartTime(p: Simulation, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setStartTime(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetDuration(p: Simulation, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setDuration(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetTotalConsumption(p: Simulation, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setTotalConsumption(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetAvgConsumption(p: Simulation, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setAvgConsumption(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetCountMachines(p: Simulation, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setCountMachines(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetConfig(p: Simulation, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_setConfig(p.getGemId(), o));
    }

    /**
     * 
     * @param {Simulation} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddSlots(o: Simulation, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_addSlots(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {Simulation} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveSlots(o: Simulation, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_removeSlots(o.getGemId(), attr, indexInList));
    }

    constructor() {
    }
}
SimulationCommandSendingObserver["__class"] = "dtps.client.SimulationCommandSendingObserver";
SimulationCommandSendingObserver["__interfaces"] = ["dtps.SimulationObserver"];





import { Simulation_setTotalConsumption } from 'dtps/commands/Simulation_setTotalConsumption';


import { Simulation_setState } from 'dtps/commands/Simulation_setState';


import { Simulation_setStartTime } from 'dtps/commands/Simulation_setStartTime';


import { Simulation_setSimulationId } from 'dtps/commands/Simulation_setSimulationId';


import { Simulation_setName } from 'dtps/commands/Simulation_setName';


import { Simulation_setMachineKeys } from 'dtps/commands/Simulation_setMachineKeys';


import { Simulation_setFullSimulation } from 'dtps/commands/Simulation_setFullSimulation';


import { Simulation_setFailureReason } from 'dtps/commands/Simulation_setFailureReason';


import { Simulation_setDuration } from 'dtps/commands/Simulation_setDuration';


import { Simulation_setCountMachines } from 'dtps/commands/Simulation_setCountMachines';


import { Simulation_setConfig } from 'dtps/commands/Simulation_setConfig';


import { Simulation_setAvgConsumption } from 'dtps/commands/Simulation_setAvgConsumption';


import { Simulation_removeSlots } from 'dtps/commands/Simulation_removeSlots';


import { Simulation_addSlots } from 'dtps/commands/Simulation_addSlots';


import { SimulationState } from 'dtps/SimulationState';


import { SimulationObserver } from 'dtps/SimulationObserver';


import { Simulation } from 'dtps/Simulation';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

