/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimMachineObserver {
    notifySetName(simMachine: SimMachine, oldValue: string, o: string);

    maybeNotifySetName(simMachine: SimMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetCurrentState(simMachine: SimMachine, oldValue: SimMachineState, o: SimMachineState);

    maybeNotifySetCurrentState(simMachine: SimMachine, oldValue: SimMachineState, o: SimMachineState, scope: NotificationScope);

    notifySetRunning(simMachine: SimMachine, oldValue: boolean, o: boolean);

    maybeNotifySetRunning(simMachine: SimMachine, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetActionLog(simMachine: SimMachine, oldValue: string, o: string);

    maybeNotifySetActionLog(simMachine: SimMachine, oldValue: string, o: string, scope: NotificationScope);

    notifySetConfig(simMachine: SimMachine, oldValue: number, o: number);

    maybeNotifySetConfig(simMachine: SimMachine, oldValue: number, o: number, scope: NotificationScope);

    notifySetResult(simMachine: SimMachine, oldValue: number, o: number);

    maybeNotifySetResult(simMachine: SimMachine, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simMachine: SimMachine);

    maybeNotifyBuild(simMachine: SimMachine, scope: NotificationScope);
}



import { SimMachine } from 'dtps/SimMachine';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimConfig } from 'dtps/SimConfig';

