/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringConveyorBeltObserver extends MonitoringMachineObserver {
    notifySetForward(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean);

    maybeNotifySetForward(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetConveyorRunning(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorRunning(monitoringConveyorBelt: MonitoringConveyorBelt, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringConveyorBelt?: any);

    maybeNotifyBuild(monitoringConveyorBelt?: any, scope?: any);
}



import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

