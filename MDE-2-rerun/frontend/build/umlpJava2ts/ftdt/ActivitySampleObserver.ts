/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface ActivitySampleObserver {
    notifySetMachineName(activitySample: ActivitySample, oldValue: string, o: string);

    maybeNotifySetMachineName(activitySample: ActivitySample, oldValue: string, o: string, scope: NotificationScope);

    notifySetTimestamp(activitySample: ActivitySample, oldValue: Date, o: Date);

    maybeNotifySetTimestamp(activitySample: ActivitySample, oldValue: Date, o: Date, scope: NotificationScope);

    notifySetRunning(activitySample: ActivitySample, oldValue: boolean, o: boolean);

    maybeNotifySetRunning(activitySample: ActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSimulated(activitySample: ActivitySample, oldValue: boolean, o: boolean);

    maybeNotifySetSimulated(activitySample: ActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(activitySample: ActivitySample);

    maybeNotifyBuild(activitySample: ActivitySample, scope: NotificationScope);
}



import { ActivitySample } from 'ftdt/ActivitySample';

