/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationAllObserver implements SimulationObserver {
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
     * @param {Simulation} simulation
     * @param {string} oldValue
     * @param {string} simulationId
     */
    public async notifySetSimulationId(simulation: Simulation, oldValue: string, simulationId: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {string} oldValue
     * @param {string} name
     */
    public async notifySetName(simulation: Simulation, oldValue: string, name: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {SimulationState} oldValue
     * @param {SimulationState} state
     */
    public async notifySetState(simulation: Simulation, oldValue: SimulationState, state: SimulationState) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {string} oldValue
     * @param {string} failureReason
     */
    public async notifySetFailureReason(simulation: Simulation, oldValue: string, failureReason: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {boolean} oldValue
     * @param {boolean} fullSimulation
     */
    public async notifySetFullSimulation(simulation: Simulation, oldValue: boolean, fullSimulation: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {string} oldValue
     * @param {string} machineKeys
     */
    public async notifySetMachineKeys(simulation: Simulation, oldValue: string, machineKeys: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {string} oldValue
     * @param {string} startTime
     */
    public async notifySetStartTime(simulation: Simulation, oldValue: string, startTime: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} oldValue
     * @param {number} duration
     */
    public async notifySetDuration(simulation: Simulation, oldValue: number, duration: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} oldValue
     * @param {number} totalConsumption
     */
    public async notifySetTotalConsumption(simulation: Simulation, oldValue: number, totalConsumption: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} oldValue
     * @param {number} avgConsumption
     */
    public async notifySetAvgConsumption(simulation: Simulation, oldValue: number, avgConsumption: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} oldValue
     * @param {number} countMachines
     */
    public async notifySetCountMachines(simulation: Simulation, oldValue: number, countMachines: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} oldValue
     * @param {number} configGemId
     */
    public async notifySetConfig(simulation: Simulation, oldValue: number, configGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} slotsGemId
     * @param {number} indexInList
     */
    public async notifyAddSlots(simulation: Simulation, slotsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} slotsGemId
     * @param {number} indexInList
     */
    public async notifyRemoveSlots(simulation: Simulation, slotsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Simulation} simulation
     * @param {number} idx
     * @param {number} oldValue
     * @param {number} slotsGemId
     */
    public notifySetSlots(simulation: Simulation, idx: number, oldValue: number, slotsGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulationAllObserver["__class"] = "dtps.SimulationAllObserver";
SimulationAllObserver["__interfaces"] = ["dtps.SimulationObserver"];





import { SimulationObserver } from 'dtps/SimulationObserver';


import { SimulationState } from 'dtps/SimulationState';


import { Simulation } from 'dtps/Simulation';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

