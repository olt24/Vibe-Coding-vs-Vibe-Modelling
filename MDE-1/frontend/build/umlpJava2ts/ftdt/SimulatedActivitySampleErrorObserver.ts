/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulatedActivitySampleErrorObserver {
    notifyMachineNameInvalid(simulatedActivitySample: SimulatedActivitySample, msg: string);

    notifyTimestampInvalid(simulatedActivitySample: SimulatedActivitySample, msg: string);

    notifyRunningInvalid(simulatedActivitySample: SimulatedActivitySample, msg: string);
}



import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';

