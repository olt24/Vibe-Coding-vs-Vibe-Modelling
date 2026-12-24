/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MultiProcessingDataObserver extends MachineDataObserver {
    notifySetGripperPosition(multiProcessingData: MultiProcessingData, oldValue: GripperPosition, o: GripperPosition);

    maybeNotifySetGripperPosition(multiProcessingData: MultiProcessingData, oldValue: GripperPosition, o: GripperPosition, scope: NotificationScope);

    notifySetTurntablePosVacuum(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetTurntablePosVacuum(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetTurntablePosBelt(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetTurntablePosBelt(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetTurntablePosSaw(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetTurntablePosSaw(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSensOven(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetSensOven(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetOvenLight(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetOvenLight(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCompressorOn(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean);

    maybeNotifySetCompressorOn(multiProcessingData: MultiProcessingData, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(multiProcessingData?: any);

    maybeNotifyBuild(multiProcessingData?: any, scope?: any);
}



import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MachineData } from 'ftdt/MachineData';


import { GripperPosition } from 'ftdt/GripperPosition';

