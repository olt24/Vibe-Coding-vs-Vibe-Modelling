/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SuggestionAllObserver implements SuggestionObserver {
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
     * @param {Suggestion} suggestion
     * @param {Goal} oldValue
     * @param {Goal} goal
     */
    public async notifySetGoal(suggestion: Suggestion, oldValue: Goal, goal: Goal) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} simulationDays
     */
    public async notifySetSimulationDays(suggestion: Suggestion, oldValue: number, simulationDays: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} simulationHours
     */
    public async notifySetSimulationHours(suggestion: Suggestion, oldValue: number, simulationHours: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} simulationMinutes
     */
    public async notifySetSimulationMinutes(suggestion: Suggestion, oldValue: number, simulationMinutes: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} speedMultiplier
     */
    public async notifySetSpeedMultiplier(suggestion: Suggestion, oldValue: number, speedMultiplier: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} packageGenerationInterval
     */
    public async notifySetPackageGenerationInterval(suggestion: Suggestion, oldValue: number, packageGenerationInterval: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} arg
     * @param {number} indexInList
     */
    public async notifyAddMachinePowerMultipliers(suggestion: Suggestion, arg: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} arg
     * @param {number} idx
     */
    public async notifyRemoveMachinePowerMultipliers(suggestion: Suggestion, arg: number, idx: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {IUMLPList} oldValue
     * @param {IUMLPList} machinePowerMultipliers
     */
    public notifySetMachinePowerMultipliers(suggestion: Suggestion, oldValue: IUMLPList<number>, machinePowerMultipliers: IUMLPList<number>) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Suggestion} suggestion
     * @param {number} oldValue
     * @param {number} requestId
     */
    public async notifySetRequestId(suggestion: Suggestion, oldValue: number, requestId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
SuggestionAllObserver["__class"] = "ftdt.SuggestionAllObserver";
SuggestionAllObserver["__interfaces"] = ["ftdt.SuggestionObserver"];





import { SuggestionObserver } from 'ftdt/SuggestionObserver';


import { Suggestion } from 'ftdt/Suggestion';


import { Goal } from 'ftdt/Goal';

