/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MachineDataObserver {
    notifySetMachineName(machineData: MachineData, oldValue: string, o: string);

    maybeNotifySetMachineName(machineData: MachineData, oldValue: string, o: string, scope: NotificationScope);

    notifySetState(machineData: MachineData, oldValue: MachineState, o: MachineState);

    maybeNotifySetState(machineData: MachineData, oldValue: MachineState, o: MachineState, scope: NotificationScope);

    notifySetTimestamp(machineData: MachineData, oldValue: Date, o: Date);

    maybeNotifySetTimestamp(machineData: MachineData, oldValue: Date, o: Date, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(machineData: MachineData);

    maybeNotifyBuild(machineData: MachineData, scope: NotificationScope);
}



import { MachineData } from 'ftdt/MachineData';


import { MachineState } from 'ftdt/MachineState';

