/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationParametersAllObserver implements SimulationParametersObserver {
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifySetSimulationDays(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationDays(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifySetSimulationHours(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationHours(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifySetSimulationMinutes(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationMinutes(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifySetSpeedMultiplier(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSpeedMultiplier(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifySetPackageGenerationInterval(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackageGenerationInterval(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifyAddMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddMachinePowerMultipliers(simulationParameters, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    async maybeNotifyRemoveMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveMachinePowerMultipliers(simulationParameters, arg, idx);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    maybeNotifySetMachinePowerMultipliers(simulationParameters: SimulationParameters, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetMachinePowerMultipliers(simulationParameters, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    notifyBuild(simulationParameters: SimulationParameters) {
    }
    /* Default method injected from ftdt.SimulationParametersObserver */
    maybeNotifyBuild(simulationParameters: SimulationParameters, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulationParameters);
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
     * @param {SimulationParameters} simulationParameters
     * @param {number} oldValue
     * @param {number} simulationDays
     */
    public async notifySetSimulationDays(simulationParameters: SimulationParameters, oldValue: number, simulationDays: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} oldValue
     * @param {number} simulationHours
     */
    public async notifySetSimulationHours(simulationParameters: SimulationParameters, oldValue: number, simulationHours: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} oldValue
     * @param {number} simulationMinutes
     */
    public async notifySetSimulationMinutes(simulationParameters: SimulationParameters, oldValue: number, simulationMinutes: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} oldValue
     * @param {number} speedMultiplier
     */
    public async notifySetSpeedMultiplier(simulationParameters: SimulationParameters, oldValue: number, speedMultiplier: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} oldValue
     * @param {number} packageGenerationInterval
     */
    public async notifySetPackageGenerationInterval(simulationParameters: SimulationParameters, oldValue: number, packageGenerationInterval: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} arg
     * @param {number} indexInList
     */
    public async notifyAddMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {number} arg
     * @param {number} idx
     */
    public async notifyRemoveMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, idx: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {SimulationParameters} simulationParameters
     * @param {IUMLPList} oldValue
     * @param {IUMLPList} machinePowerMultipliers
     */
    public notifySetMachinePowerMultipliers(simulationParameters: SimulationParameters, oldValue: IUMLPList<number>, machinePowerMultipliers: IUMLPList<number>) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SimulationParametersAllObserver["__class"] = "ftdt.SimulationParametersAllObserver";
SimulationParametersAllObserver["__interfaces"] = ["ftdt.SimulationParametersObserver"];





import { SimulationParametersObserver } from 'ftdt/SimulationParametersObserver';


import { SimulationParameters } from 'ftdt/SimulationParameters';

