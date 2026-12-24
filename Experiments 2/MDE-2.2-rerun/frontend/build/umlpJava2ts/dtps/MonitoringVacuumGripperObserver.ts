/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringVacuumGripperObserver extends MonitoringMachineObserver {
    notifySetActVerticalUp(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActVerticalUp(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActVerticalDown(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActVerticalDown(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActRotRight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActRotRight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActRotLeft(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActRotLeft(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActArmOut(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActArmOut(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActArmIn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetActArmIn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCompressorOn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetCompressorOn(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetValve(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetValve(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetRotation(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number);

    maybeNotifySetRotation(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope);

    notifySetHeight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number);

    maybeNotifySetHeight(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope);

    notifySetForward(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number);

    maybeNotifySetForward(monitoringVacuumGripper: MonitoringVacuumGripper, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringVacuumGripper?: any);

    maybeNotifyBuild(monitoringVacuumGripper?: any, scope?: any);
}



import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

