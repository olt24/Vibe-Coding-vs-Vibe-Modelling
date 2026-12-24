/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulatedActivitySampleObserver {
    notifySetMachineName(simulatedActivitySample: SimulatedActivitySample, oldValue: string, o: string);

    maybeNotifySetMachineName(simulatedActivitySample: SimulatedActivitySample, oldValue: string, o: string, scope: NotificationScope);

    notifySetTimestamp(simulatedActivitySample: SimulatedActivitySample, oldValue: Date, o: Date);

    maybeNotifySetTimestamp(simulatedActivitySample: SimulatedActivitySample, oldValue: Date, o: Date, scope: NotificationScope);

    notifySetRunning(simulatedActivitySample: SimulatedActivitySample, oldValue: boolean, o: boolean);

    maybeNotifySetRunning(simulatedActivitySample: SimulatedActivitySample, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulatedActivitySample: SimulatedActivitySample);

    maybeNotifyBuild(simulatedActivitySample: SimulatedActivitySample, scope: NotificationScope);
}



import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

