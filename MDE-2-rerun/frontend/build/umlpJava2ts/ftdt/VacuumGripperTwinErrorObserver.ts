/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface VacuumGripperTwinErrorObserver {
    notifyRotationInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);

    notifyHeightInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);

    notifyForwardInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);

    notifyMachineNameInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);

    notifyStateInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);

    notifyTimestampInvalid(vacuumGripperTwin: VacuumGripperTwin, msg: string);
}



import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';

