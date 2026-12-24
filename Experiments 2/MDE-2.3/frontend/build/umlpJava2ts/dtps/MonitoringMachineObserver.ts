/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringMachineObserver {
    notifySetName(monitoringMachine: MonitoringMachine, oldValue: string, o: string);

    maybeNotifySetName(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetDisplayName(monitoringMachine: MonitoringMachine, oldValue: string, o: string);

    maybeNotifySetDisplayName(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetMqttTopic(monitoringMachine: MonitoringMachine, oldValue: string, o: string);

    maybeNotifySetMqttTopic(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetState(monitoringMachine: MonitoringMachine, oldValue: MachineState, o: MachineState);

    maybeNotifySetState(monitoringMachine: MonitoringMachine, oldValue: MachineState, o: MachineState, scope: NotificationScope);

    notifySetTemperature(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetTemperature(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetRpm(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetRpm(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetCo2PerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetCo2PerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetElectricityKwhPerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetElectricityKwhPerEvent(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetLastMaintenance(monitoringMachine: MonitoringMachine, oldValue: string, o: string);

    maybeNotifySetLastMaintenance(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetMaintenanceDue(monitoringMachine: MonitoringMachine, oldValue: string, o: string);

    maybeNotifySetMaintenanceDue(monitoringMachine: MonitoringMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetRegistrationIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetRegistrationIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetLineIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number);

    maybeNotifySetLineIndex(monitoringMachine: MonitoringMachine, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringMachine: MonitoringMachine);

    maybeNotifyBuild(monitoringMachine: MonitoringMachine, scope: NotificationScope);
}



import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

