/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class OptimizationServiceAllObserver implements OptimizationServiceObserver {
    /* Default method injected from ftdt.OptimizationServiceObserver */
    notifyBuild(optimizationService: OptimizationService) {
    }
    /* Default method injected from ftdt.OptimizationServiceObserver */
    maybeNotifyBuild(optimizationService: OptimizationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(optimizationService);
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
}
OptimizationServiceAllObserver["__class"] = "ftdt.OptimizationServiceAllObserver";
OptimizationServiceAllObserver["__interfaces"] = ["ftdt.OptimizationServiceObserver"];





import { OptimizationService } from 'ftdt/OptimizationService';


import { OptimizationServiceObserver } from 'ftdt/OptimizationServiceObserver';

