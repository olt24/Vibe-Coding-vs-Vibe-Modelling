/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SchedulingServiceObserver {
    getScope(): NotificationScope;

    notifyBuild(schedulingService: SchedulingService);

    maybeNotifyBuild(schedulingService: SchedulingService, scope: NotificationScope);
}



import { SchedulingService } from 'dtps/SchedulingService';

