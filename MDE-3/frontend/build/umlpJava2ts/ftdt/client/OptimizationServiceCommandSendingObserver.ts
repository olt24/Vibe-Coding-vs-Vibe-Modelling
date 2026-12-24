/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationServiceCommandSendingObserver implements OptimizationServiceObserver {
    /* Default method injected from ftdt.OptimizationServiceObserver */
    async maybeNotifySetLastRequestId(optimizationService: OptimizationService, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetLastRequestId(optimizationService, oldValue, o);
        }
    }
    /* Default method injected from ftdt.OptimizationServiceObserver */
    notifyBuild(optimizationService: OptimizationService) {
    }
    /* Default method injected from ftdt.OptimizationServiceObserver */
    maybeNotifyBuild(optimizationService: OptimizationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(optimizationService);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {OptimizationService} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetLastRequestId(p: OptimizationService, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationService_setLastRequestId(p.getGemId(), o));
    }

    constructor() {
    }
}
OptimizationServiceCommandSendingObserver["__class"] = "ftdt.client.OptimizationServiceCommandSendingObserver";
OptimizationServiceCommandSendingObserver["__interfaces"] = ["ftdt.OptimizationServiceObserver"];





import { OptimizationService_setLastRequestId } from 'ftdt/commands/OptimizationService_setLastRequestId';


import { OptimizationServiceObserver } from 'ftdt/OptimizationServiceObserver';


import { OptimizationService } from 'ftdt/OptimizationService';

