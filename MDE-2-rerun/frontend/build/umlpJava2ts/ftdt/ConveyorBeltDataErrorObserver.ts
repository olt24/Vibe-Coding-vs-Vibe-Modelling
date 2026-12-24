/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface ConveyorBeltDataErrorObserver {
    notifyForwardInvalid(conveyorBeltData: ConveyorBeltData, msg: string);

    notifyConveyorRunningInvalid(conveyorBeltData: ConveyorBeltData, msg: string);

    notifyMachineNameInvalid(conveyorBeltData: ConveyorBeltData, msg: string);

    notifyStateInvalid(conveyorBeltData: ConveyorBeltData, msg: string);

    notifyTimestampInvalid(conveyorBeltData: ConveyorBeltData, msg: string);
}



import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

