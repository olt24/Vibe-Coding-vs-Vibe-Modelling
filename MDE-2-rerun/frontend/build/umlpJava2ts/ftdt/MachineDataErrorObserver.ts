/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface MachineDataErrorObserver {
    notifyMachineNameInvalid(machineData: MachineData, msg: string);

    notifyStateInvalid(machineData: MachineData, msg: string);

    notifyTimestampInvalid(machineData: MachineData, msg: string);
}



import { MachineData } from 'ftdt/MachineData';

