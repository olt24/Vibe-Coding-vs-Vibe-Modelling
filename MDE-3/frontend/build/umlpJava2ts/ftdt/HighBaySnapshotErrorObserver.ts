/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface HighBaySnapshotErrorObserver {
    notifyCantileverForwardInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyCantileverBackwardInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyCantileverUpInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyCantileverDownInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyConveyorForwardInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyConveyorBackwardInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyHorizontalInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyHeightInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyMachineNameInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyStateInvalid(highBaySnapshot: HighBaySnapshot, msg: string);

    notifyTimestampInvalid(highBaySnapshot: HighBaySnapshot, msg: string);
}



import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';

