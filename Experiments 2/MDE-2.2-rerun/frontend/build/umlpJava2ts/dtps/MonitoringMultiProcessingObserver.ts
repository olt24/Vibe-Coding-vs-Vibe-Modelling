/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringMultiProcessingObserver extends MonitoringMachineObserver {
    notifySetConveyorRunning(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorRunning(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActOvenInward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetActOvenInward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSensOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetSensOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetOvenLight(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetOvenLight(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActGripperToOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetActGripperToOven(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSensTurntablePosVacuum(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetSensTurntablePosVacuum(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActRotClockwise(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetActRotClockwise(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSensTurntablePosSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetSensTurntablePosSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetActSaw(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetConveyorForward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorForward(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCompressor(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetCompressor(monitoringMultiProcessing: MonitoringMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringMultiProcessing?: any);

    maybeNotifyBuild(monitoringMultiProcessing?: any, scope?: any);
}



import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

