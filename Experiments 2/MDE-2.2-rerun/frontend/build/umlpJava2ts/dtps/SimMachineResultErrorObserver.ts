/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimMachineResultErrorObserver {
    notifySimMachineResultIdInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyMachineNameInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyProcessedPackagesCountInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyErrorCountInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyDowntimeMsInvalid(simMachineResult: SimMachineResult, msg: string);

    notifySimulatedDurationMsInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyRealDurationMsInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyDurationInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyConsumptionInvalid(simMachineResult: SimMachineResult, msg: string);

    notifyThroughputInvalid(simMachineResult: SimMachineResult, msg: string);
}



import { SimMachineResult } from 'dtps/SimMachineResult';

