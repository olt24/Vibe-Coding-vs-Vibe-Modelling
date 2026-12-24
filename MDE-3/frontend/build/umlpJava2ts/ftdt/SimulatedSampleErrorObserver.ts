/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulatedSampleErrorObserver {
    notifyMachineNameInvalid(simulatedSample: SimulatedSample, msg: string);

    notifyTimestampInvalid(simulatedSample: SimulatedSample, msg: string);

    notifyRunningInvalid(simulatedSample: SimulatedSample, msg: string);
}



import { SimulatedSample } from 'ftdt/SimulatedSample';

