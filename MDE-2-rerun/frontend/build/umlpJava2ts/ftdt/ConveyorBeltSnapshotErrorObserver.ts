/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface ConveyorBeltSnapshotErrorObserver {
    notifyForwardInvalid(conveyorBeltSnapshot: ConveyorBeltSnapshot, msg: string);

    notifyConveyorRunningInvalid(conveyorBeltSnapshot: ConveyorBeltSnapshot, msg: string);

    notifyMachineNameInvalid(conveyorBeltSnapshot: ConveyorBeltSnapshot, msg: string);

    notifyStateInvalid(conveyorBeltSnapshot: ConveyorBeltSnapshot, msg: string);

    notifyTimestampInvalid(conveyorBeltSnapshot: ConveyorBeltSnapshot, msg: string);
}



import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';

