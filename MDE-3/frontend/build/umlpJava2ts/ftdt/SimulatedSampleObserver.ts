/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulatedSampleObserver {
    notifySetMachineName(simulatedSample: SimulatedSample, oldValue: string, o: string);

    maybeNotifySetMachineName(simulatedSample: SimulatedSample, oldValue: string, o: string, scope: NotificationScope);

    notifySetTimestamp(simulatedSample: SimulatedSample, oldValue: Date, o: Date);

    maybeNotifySetTimestamp(simulatedSample: SimulatedSample, oldValue: Date, o: Date, scope: NotificationScope);

    notifySetRunning(simulatedSample: SimulatedSample, oldValue: boolean, o: boolean);

    maybeNotifySetRunning(simulatedSample: SimulatedSample, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulatedSample: SimulatedSample);

    maybeNotifyBuild(simulatedSample: SimulatedSample, scope: NotificationScope);
}



import { SimulatedSample } from 'ftdt/SimulatedSample';

