/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface ActivitySampleErrorObserver {
    notifyMachineNameInvalid(activitySample: ActivitySample, msg: string);

    notifyTimestampInvalid(activitySample: ActivitySample, msg: string);

    notifyRunningInvalid(activitySample: ActivitySample, msg: string);

    notifySimulatedInvalid(activitySample: ActivitySample, msg: string);
}



import { ActivitySample } from 'ftdt/ActivitySample';

