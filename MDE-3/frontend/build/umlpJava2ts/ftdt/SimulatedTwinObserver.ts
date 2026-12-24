/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulatedTwinObserver {
    notifySetMachineName(simulatedTwin: SimulatedTwin, oldValue: string, o: string);

    maybeNotifySetMachineName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope);

    notifySetState(simulatedTwin: SimulatedTwin, oldValue: MachineState, o: MachineState);

    maybeNotifySetState(simulatedTwin: SimulatedTwin, oldValue: MachineState, o: MachineState, scope: NotificationScope);

    notifySetStateName(simulatedTwin: SimulatedTwin, oldValue: string, o: string);

    maybeNotifySetStateName(simulatedTwin: SimulatedTwin, oldValue: string, o: string, scope: NotificationScope);

    notifySetHeatLevel(simulatedTwin: SimulatedTwin, oldValue: number, o: number);

    maybeNotifySetHeatLevel(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope);

    notifySetOverloadPercent(simulatedTwin: SimulatedTwin, oldValue: number, o: number);

    maybeNotifySetOverloadPercent(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope);

    notifySetOverheatingCounter(simulatedTwin: SimulatedTwin, oldValue: number, o: number);

    maybeNotifySetOverheatingCounter(simulatedTwin: SimulatedTwin, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulatedTwin: SimulatedTwin);

    maybeNotifyBuild(simulatedTwin: SimulatedTwin, scope: NotificationScope);
}



import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { MachineState } from 'ftdt/MachineState';

