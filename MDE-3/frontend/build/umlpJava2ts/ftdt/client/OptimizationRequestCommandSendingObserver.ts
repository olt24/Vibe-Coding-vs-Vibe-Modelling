/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationRequestCommandSendingObserver implements OptimizationRequestObserver {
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
    notifySetSuggestions(optimizationRequest: OptimizationRequest, idx: number, oldValue: number, o: number) {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRunId(p: OptimizationRequest, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setRunId(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixG(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixG(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMSortingLine01(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMSortingLine01(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMVacuumGripper02(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMVacuumGripper02(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMConveyorBelt01(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMConveyorBelt01(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMVacuumGripper01(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMVacuumGripper01(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMMultiProcessing01(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMMultiProcessing01(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetFixMHighBay01(p: OptimizationRequest, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_setFixMHighBay01(p.getGemId(), o));
    }

    /**
     * 
     * @param {OptimizationRequest} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyAddSuggestions(o: OptimizationRequest, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_addSuggestions(o.getGemId(), attr, indexInList));
    }

    /**
     * 
     * @param {OptimizationRequest} o
     * @param {number} attr
     * @param {number} indexInList
     */
    public async notifyRemoveSuggestions(o: OptimizationRequest, attr: number, indexInList: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_removeSuggestions(o.getGemId(), attr, indexInList));
    }

    constructor() {
    }
}
OptimizationRequestCommandSendingObserver["__class"] = "ftdt.client.OptimizationRequestCommandSendingObserver";
OptimizationRequestCommandSendingObserver["__interfaces"] = ["ftdt.OptimizationRequestObserver"];





import { OptimizationRequest_setRunId } from 'ftdt/commands/OptimizationRequest_setRunId';


import { OptimizationRequest_setFixMVacuumGripper02 } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper02';


import { OptimizationRequest_setFixMVacuumGripper01 } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper01';


import { OptimizationRequest_setFixMSortingLine01 } from 'ftdt/commands/OptimizationRequest_setFixMSortingLine01';


import { OptimizationRequest_setFixMMultiProcessing01 } from 'ftdt/commands/OptimizationRequest_setFixMMultiProcessing01';


import { OptimizationRequest_setFixMHighBay01 } from 'ftdt/commands/OptimizationRequest_setFixMHighBay01';


import { OptimizationRequest_setFixMConveyorBelt01 } from 'ftdt/commands/OptimizationRequest_setFixMConveyorBelt01';


import { OptimizationRequest_setFixG } from 'ftdt/commands/OptimizationRequest_setFixG';


import { OptimizationRequest_removeSuggestions } from 'ftdt/commands/OptimizationRequest_removeSuggestions';


import { OptimizationRequest_addSuggestions } from 'ftdt/commands/OptimizationRequest_addSuggestions';


import { Suggestion } from 'ftdt/Suggestion';


import { OptimizationRequestObserver } from 'ftdt/OptimizationRequestObserver';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';

