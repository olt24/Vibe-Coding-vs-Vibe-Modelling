/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MachineResultErrorObserver {
    notifyMachineNameInvalid(machineResult: MachineResult, msg: string);

    notifyEnergyInvalid(machineResult: MachineResult, msg: string);

    notifyOverheatingCounterInvalid(machineResult: MachineResult, msg: string);

    notifyProcessedStepsInvalid(machineResult: MachineResult, msg: string);
}



import { MachineResult } from 'ftdt/MachineResult';

