/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface VacuumGripperSnapshotErrorObserver {
    notifyRotationInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);

    notifyHeightInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);

    notifyForwardInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);

    notifyMachineNameInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);

    notifyStateInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);

    notifyTimestampInvalid(vacuumGripperSnapshot: VacuumGripperSnapshot, msg: string);
}



import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';

