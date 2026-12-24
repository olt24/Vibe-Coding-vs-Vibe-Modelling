/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SimulationParametersCommandSendingObserver implements SimulationParametersObserver {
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
    notifySetMachinePowerMultipliers(simulationParameters: SimulationParameters, oldValue: IUMLPList<number>, o: IUMLPList<number>) {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {SimulationParameters} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationDays(p: SimulationParameters, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_setSimulationDays(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationParameters} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationHours(p: SimulationParameters, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_setSimulationHours(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationParameters} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationMinutes(p: SimulationParameters, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_setSimulationMinutes(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationParameters} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSpeedMultiplier(p: SimulationParameters, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_setSpeedMultiplier(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationParameters} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackageGenerationInterval(p: SimulationParameters, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_setPackageGenerationInterval(p.getGemId(), o));
    }

    /**
     * 
     * @param {SimulationParameters} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddMachinePowerMultipliers(o: SimulationParameters, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_addMachinePowerMultipliers(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {SimulationParameters} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveMachinePowerMultipliers(o: SimulationParameters, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_removeMachinePowerMultipliers(o.getGemId(), attr, indexInList));
    }

    constructor() {
    }
}
SimulationParametersCommandSendingObserver["__class"] = "ftdt.client.SimulationParametersCommandSendingObserver";
SimulationParametersCommandSendingObserver["__interfaces"] = ["ftdt.SimulationParametersObserver"];





import { SimulationParameters_setSpeedMultiplier } from 'ftdt/commands/SimulationParameters_setSpeedMultiplier';


import { SimulationParameters_setSimulationMinutes } from 'ftdt/commands/SimulationParameters_setSimulationMinutes';


import { SimulationParameters_setSimulationHours } from 'ftdt/commands/SimulationParameters_setSimulationHours';


import { SimulationParameters_setSimulationDays } from 'ftdt/commands/SimulationParameters_setSimulationDays';


import { SimulationParameters_setPackageGenerationInterval } from 'ftdt/commands/SimulationParameters_setPackageGenerationInterval';


import { SimulationParameters_removeMachinePowerMultipliers } from 'ftdt/commands/SimulationParameters_removeMachinePowerMultipliers';


import { SimulationParameters_addMachinePowerMultipliers } from 'ftdt/commands/SimulationParameters_addMachinePowerMultipliers';


import { SimulationParametersObserver } from 'ftdt/SimulationParametersObserver';


import { SimulationParameters } from 'ftdt/SimulationParameters';

