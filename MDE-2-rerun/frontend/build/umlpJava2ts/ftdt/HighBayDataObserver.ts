/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface HighBayDataObserver extends MachineDataObserver {
    notifySetCantileverForward(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetCantileverForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCantileverBackward(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetCantileverBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCantileverUp(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetCantileverUp(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCantileverDown(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetCantileverDown(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetConveyorForward(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorForward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetConveyorBackward(highBayData: HighBayData, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorBackward(highBayData: HighBayData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetHorizontal(highBayData: HighBayData, oldValue: number, o: number);

    maybeNotifySetHorizontal(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope);

    notifySetHeight(highBayData: HighBayData, oldValue: number, o: number);

    maybeNotifySetHeight(highBayData: HighBayData, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(highBayData?: any);

    maybeNotifyBuild(highBayData?: any, scope?: any);
}



import { HighBayData } from 'ftdt/HighBayData';


import { MachineState } from 'ftdt/MachineState';


import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MachineData } from 'ftdt/MachineData';

