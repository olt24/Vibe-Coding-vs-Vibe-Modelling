/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringSortingLineObserver extends MonitoringMachineObserver {
    notifySetConveyorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCompressorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean);

    maybeNotifySetCompressorRunning(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActRedEjector(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean);

    maybeNotifySetActRedEjector(monitoringSortingLine: MonitoringSortingLine, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringSortingLine?: any);

    maybeNotifyBuild(monitoringSortingLine?: any, scope?: any);
}



import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

