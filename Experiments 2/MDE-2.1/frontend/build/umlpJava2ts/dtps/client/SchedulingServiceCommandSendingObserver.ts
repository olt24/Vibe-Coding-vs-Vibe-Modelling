/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class SchedulingServiceCommandSendingObserver implements SchedulingServiceObserver {
    /* Default method injected from dtps.SchedulingServiceObserver */
    notifyBuild(schedulingService: SchedulingService) {
    }
    /* Default method injected from dtps.SchedulingServiceObserver */
    maybeNotifyBuild(schedulingService: SchedulingService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(schedulingService);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    constructor() {
    }
}
SchedulingServiceCommandSendingObserver["__class"] = "dtps.client.SchedulingServiceCommandSendingObserver";
SchedulingServiceCommandSendingObserver["__interfaces"] = ["dtps.SchedulingServiceObserver"];





import { SchedulingService } from 'dtps/SchedulingService';


import { SchedulingServiceObserver } from 'dtps/SchedulingServiceObserver';

