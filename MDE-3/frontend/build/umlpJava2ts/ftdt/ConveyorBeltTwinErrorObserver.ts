/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface ConveyorBeltTwinErrorObserver {
    notifyForwardInvalid(conveyorBeltTwin: ConveyorBeltTwin, msg: string);

    notifyConveyorRunningInvalid(conveyorBeltTwin: ConveyorBeltTwin, msg: string);

    notifyMachineNameInvalid(conveyorBeltTwin: ConveyorBeltTwin, msg: string);

    notifyStateInvalid(conveyorBeltTwin: ConveyorBeltTwin, msg: string);

    notifyTimestampInvalid(conveyorBeltTwin: ConveyorBeltTwin, msg: string);
}



import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';

