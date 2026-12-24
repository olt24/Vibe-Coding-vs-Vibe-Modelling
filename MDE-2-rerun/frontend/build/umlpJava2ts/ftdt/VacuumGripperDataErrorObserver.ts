/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface VacuumGripperDataErrorObserver {
    notifyRotationInvalid(vacuumGripperData: VacuumGripperData, msg: string);

    notifyHeightInvalid(vacuumGripperData: VacuumGripperData, msg: string);

    notifyForwardInvalid(vacuumGripperData: VacuumGripperData, msg: string);

    notifyMachineNameInvalid(vacuumGripperData: VacuumGripperData, msg: string);

    notifyStateInvalid(vacuumGripperData: VacuumGripperData, msg: string);

    notifyTimestampInvalid(vacuumGripperData: VacuumGripperData, msg: string);
}



import { VacuumGripperData } from 'ftdt/VacuumGripperData';

