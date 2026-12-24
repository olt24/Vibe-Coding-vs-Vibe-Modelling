/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SchedulingServiceAllObserver implements SchedulingServiceObserver {
    /* Default method injected from dtps.SchedulingServiceObserver */
    notifyBuild(schedulingService: SchedulingService) {
    }
    /* Default method injected from dtps.SchedulingServiceObserver */
    maybeNotifyBuild(schedulingService: SchedulingService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(schedulingService);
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
SchedulingServiceAllObserver["__class"] = "dtps.SchedulingServiceAllObserver";
SchedulingServiceAllObserver["__interfaces"] = ["dtps.SchedulingServiceObserver"];





import { SchedulingService } from 'dtps/SchedulingService';


import { SchedulingServiceObserver } from 'dtps/SchedulingServiceObserver';

