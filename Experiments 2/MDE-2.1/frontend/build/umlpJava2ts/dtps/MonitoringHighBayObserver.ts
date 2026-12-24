/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MonitoringHighBayObserver extends MonitoringMachineObserver {
    notifySetActDown(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetActDown(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActUp(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetActUp(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActCantileverForward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetActCantileverForward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActCantileverBackward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetActCantileverBackward(monitoringHighBay: MonitoringHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(monitoringHighBay?: any);

    maybeNotifyBuild(monitoringHighBay?: any, scope?: any);
}



import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringMachineObserver } from 'dtps/MonitoringMachineObserver';


import { MonitoringMachine } from 'dtps/MonitoringMachine';


import { MachineState } from 'dtps/MachineState';

