/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulationObserver {
    notifySetSimulationId(simulation: Simulation, oldValue: string, o: string);

    maybeNotifySetSimulationId(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope);

    notifySetName(simulation: Simulation, oldValue: string, o: string);

    maybeNotifySetName(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope);

    notifySetState(simulation: Simulation, oldValue: SimulationState, o: SimulationState);

    maybeNotifySetState(simulation: Simulation, oldValue: SimulationState, o: SimulationState, scope: NotificationScope);

    notifySetFailureReason(simulation: Simulation, oldValue: string, o: string);

    maybeNotifySetFailureReason(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope);

    notifySetFullSimulation(simulation: Simulation, oldValue: boolean, o: boolean);

    maybeNotifySetFullSimulation(simulation: Simulation, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetMachineKeys(simulation: Simulation, oldValue: string, o: string);

    maybeNotifySetMachineKeys(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope);

    notifySetStartTime(simulation: Simulation, oldValue: string, o: string);

    maybeNotifySetStartTime(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope);

    notifySetDuration(simulation: Simulation, oldValue: number, o: number);

    maybeNotifySetDuration(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope);

    notifySetTotalConsumption(simulation: Simulation, oldValue: number, o: number);

    maybeNotifySetTotalConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope);

    notifySetAvgConsumption(simulation: Simulation, oldValue: number, o: number);

    maybeNotifySetAvgConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope);

    notifySetCountMachines(simulation: Simulation, oldValue: number, o: number);

    maybeNotifySetCountMachines(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope);

    notifyAddSlots(simulation: Simulation, arg: number, indexInList: number);

    maybeNotifyAddSlots(simulation: Simulation, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveSlots(simulation: Simulation, arg: number, idx: number);

    maybeNotifyRemoveSlots(simulation: Simulation, arg: number, idx: number, scope: NotificationScope);

    notifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number);

    maybeNotifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number, scope: NotificationScope);

    notifySetConfig(simulation: Simulation, oldValue: number, o: number);

    maybeNotifySetConfig(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulation: Simulation);

    maybeNotifyBuild(simulation: Simulation, scope: NotificationScope);
}



import { Simulation } from 'dtps/Simulation';


import { SimulationState } from 'dtps/SimulationState';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

