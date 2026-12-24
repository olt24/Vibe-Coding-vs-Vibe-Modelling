/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MachineResultObserver {
    notifySetMachineName(machineResult: MachineResult, oldValue: string, o: string);

    maybeNotifySetMachineName(machineResult: MachineResult, oldValue: string, o: string, scope: NotificationScope);

    notifySetEnergy(machineResult: MachineResult, oldValue: number, o: number);

    maybeNotifySetEnergy(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetOverheatingCounter(machineResult: MachineResult, oldValue: number, o: number);

    maybeNotifySetOverheatingCounter(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope);

    notifySetProcessedSteps(machineResult: MachineResult, oldValue: number, o: number);

    maybeNotifySetProcessedSteps(machineResult: MachineResult, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(machineResult: MachineResult);

    maybeNotifyBuild(machineResult: MachineResult, scope: NotificationScope);
}



import { MachineResult } from 'ftdt/MachineResult';

