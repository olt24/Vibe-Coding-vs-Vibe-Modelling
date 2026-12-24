/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SuggestionCommandSendingObserver implements SuggestionObserver {
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetGoal(suggestion: Suggestion, oldValue: Goal, o: Goal, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetGoal(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetSimulationDays(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationDays(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetSimulationHours(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationHours(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetSimulationMinutes(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationMinutes(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetSpeedMultiplier(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSpeedMultiplier(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetPackageGenerationInterval(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetPackageGenerationInterval(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifyAddMachinePowerMultipliers(suggestion: Suggestion, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddMachinePowerMultipliers(suggestion, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifyRemoveMachinePowerMultipliers(suggestion: Suggestion, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveMachinePowerMultipliers(suggestion, arg, idx);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    notifySetMachinePowerMultipliers(suggestion: Suggestion, oldValue: IUMLPList<number>, o: IUMLPList<number>) {
    }
    /* Default method injected from ftdt.SuggestionObserver */
    maybeNotifySetMachinePowerMultipliers(suggestion: Suggestion, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetMachinePowerMultipliers(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    async maybeNotifySetRequestId(suggestion: Suggestion, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRequestId(suggestion, oldValue, o);
        }
    }
    /* Default method injected from ftdt.SuggestionObserver */
    notifyBuild(suggestion: Suggestion) {
    }
    /* Default method injected from ftdt.SuggestionObserver */
    maybeNotifyBuild(suggestion: Suggestion, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(suggestion);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {Goal} oldValue
     * @param {Goal} o
     */
    public async notifySetGoal(p: Suggestion, oldValue: Goal, o: Goal) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setGoal(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationDays(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setSimulationDays(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationHours(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setSimulationHours(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSimulationMinutes(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setSimulationMinutes(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetSpeedMultiplier(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setSpeedMultiplier(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetPackageGenerationInterval(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setPackageGenerationInterval(p.getGemId(), o));
    }

    /**
     * 
     * @param {Suggestion} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddMachinePowerMultipliers(o: Suggestion, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_addMachinePowerMultipliers(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {Suggestion} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveMachinePowerMultipliers(o: Suggestion, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_removeMachinePowerMultipliers(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {Suggestion} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRequestId(p: Suggestion, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_setRequestId(p.getGemId(), o));
    }

    constructor() {
    }
}
SuggestionCommandSendingObserver["__class"] = "ftdt.client.SuggestionCommandSendingObserver";
SuggestionCommandSendingObserver["__interfaces"] = ["ftdt.SuggestionObserver"];





import { Suggestion_setSpeedMultiplier } from 'ftdt/commands/Suggestion_setSpeedMultiplier';


import { Suggestion_setSimulationMinutes } from 'ftdt/commands/Suggestion_setSimulationMinutes';


import { Suggestion_setSimulationHours } from 'ftdt/commands/Suggestion_setSimulationHours';


import { Suggestion_setSimulationDays } from 'ftdt/commands/Suggestion_setSimulationDays';


import { Suggestion_setRequestId } from 'ftdt/commands/Suggestion_setRequestId';


import { Suggestion_setPackageGenerationInterval } from 'ftdt/commands/Suggestion_setPackageGenerationInterval';


import { Suggestion_setGoal } from 'ftdt/commands/Suggestion_setGoal';


import { Suggestion_removeMachinePowerMultipliers } from 'ftdt/commands/Suggestion_removeMachinePowerMultipliers';


import { Suggestion_addMachinePowerMultipliers } from 'ftdt/commands/Suggestion_addMachinePowerMultipliers';


import { SuggestionObserver } from 'ftdt/SuggestionObserver';


import { Suggestion } from 'ftdt/Suggestion';


import { Goal } from 'ftdt/Goal';

