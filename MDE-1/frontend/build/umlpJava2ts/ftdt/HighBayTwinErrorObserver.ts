/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface HighBayTwinErrorObserver {
    notifyCantileverForwardInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyCantileverBackwardInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyCantileverUpInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyCantileverDownInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyConveyorForwardInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyConveyorBackwardInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyHorizontalInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyHeightInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyMachineNameInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyStateInvalid(highBayTwin: HighBayTwin, msg: string);

    notifyTimestampInvalid(highBayTwin: HighBayTwin, msg: string);
}



import { HighBayTwin } from 'ftdt/HighBayTwin';

