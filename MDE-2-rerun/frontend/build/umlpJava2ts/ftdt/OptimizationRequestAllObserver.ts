/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationRequestAllObserver implements OptimizationRequestObserver {
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetRunId(optimizationRequest: OptimizationRequest, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRunId(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixG(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixG(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMSortingLine01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMSortingLine01(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMVacuumGripper02(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMVacuumGripper02(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMConveyorBelt01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMConveyorBelt01(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMVacuumGripper01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMVacuumGripper01(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMMultiProcessing01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMMultiProcessing01(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifySetFixMHighBay01(optimizationRequest: OptimizationRequest, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFixMHighBay01(optimizationRequest, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifyAddSuggestions(optimizationRequest: OptimizationRequest, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddSuggestions(optimizationRequest, arg, indexInList);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    async maybeNotifyRemoveSuggestions(optimizationRequest: OptimizationRequest, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveSuggestions(optimizationRequest, arg, idx);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    maybeNotifySetSuggestions(optimizationRequest: OptimizationRequest, idx: number, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetSuggestions(optimizationRequest, idx, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    notifyBuild(optimizationRequest: OptimizationRequest) {
    }
    /* Default method injected from ftdt.OptimizationRequestObserver */
    maybeNotifyBuild(optimizationRequest: OptimizationRequest, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(optimizationRequest);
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
     * @param {OptimizationRequest} optimizationRequest
     * @param {number} oldValue
     * @param {number} runId
     */
    public async notifySetRunId(optimizationRequest: OptimizationRequest, oldValue: number, runId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixG
     */
    public async notifySetFixG(optimizationRequest: OptimizationRequest, oldValue: boolean, fixG: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMSortingLine01
     */
    public async notifySetFixMSortingLine01(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMSortingLine01: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMVacuumGripper02
     */
    public async notifySetFixMVacuumGripper02(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMVacuumGripper02: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMConveyorBelt01
     */
    public async notifySetFixMConveyorBelt01(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMConveyorBelt01: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMVacuumGripper01
     */
    public async notifySetFixMVacuumGripper01(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMVacuumGripper01: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMMultiProcessing01
     */
    public async notifySetFixMMultiProcessing01(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMMultiProcessing01: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {boolean} oldValue
     * @param {boolean} fixMHighBay01
     */
    public async notifySetFixMHighBay01(optimizationRequest: OptimizationRequest, oldValue: boolean, fixMHighBay01: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {number} suggestionsGemId
     * @param {number} indexInList
     */
    public async notifyAddSuggestions(optimizationRequest: OptimizationRequest, suggestionsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {number} suggestionsGemId
     * @param {number} indexInList
     */
    public async notifyRemoveSuggestions(optimizationRequest: OptimizationRequest, suggestionsGemId: number, indexInList: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {OptimizationRequest} optimizationRequest
     * @param {number} idx
     * @param {number} oldValue
     * @param {number} suggestionsGemId
     */
    public notifySetSuggestions(optimizationRequest: OptimizationRequest, idx: number, oldValue: number, suggestionsGemId: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
OptimizationRequestAllObserver["__class"] = "ftdt.OptimizationRequestAllObserver";
OptimizationRequestAllObserver["__interfaces"] = ["ftdt.OptimizationRequestObserver"];





import { OptimizationRequestObserver } from 'ftdt/OptimizationRequestObserver';


import { Suggestion } from 'ftdt/Suggestion';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';

