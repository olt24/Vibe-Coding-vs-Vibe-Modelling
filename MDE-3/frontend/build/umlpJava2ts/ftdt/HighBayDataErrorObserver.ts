/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface HighBayDataErrorObserver {
    notifyCantileverForwardInvalid(highBayData: HighBayData, msg: string);

    notifyCantileverBackwardInvalid(highBayData: HighBayData, msg: string);

    notifyCantileverUpInvalid(highBayData: HighBayData, msg: string);

    notifyCantileverDownInvalid(highBayData: HighBayData, msg: string);

    notifyConveyorForwardInvalid(highBayData: HighBayData, msg: string);

    notifyConveyorBackwardInvalid(highBayData: HighBayData, msg: string);

    notifyHorizontalInvalid(highBayData: HighBayData, msg: string);

    notifyHeightInvalid(highBayData: HighBayData, msg: string);

    notifyMachineNameInvalid(highBayData: HighBayData, msg: string);

    notifyStateInvalid(highBayData: HighBayData, msg: string);

    notifyTimestampInvalid(highBayData: HighBayData, msg: string);
}



import { HighBayData } from 'ftdt/HighBayData';

