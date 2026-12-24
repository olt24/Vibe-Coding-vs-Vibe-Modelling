/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulationParametersObserver {
    notifySetSimulationDays(simulationParameters: SimulationParameters, oldValue: number, o: number);

    maybeNotifySetSimulationDays(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope);

    notifySetSimulationHours(simulationParameters: SimulationParameters, oldValue: number, o: number);

    maybeNotifySetSimulationHours(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope);

    notifySetSimulationMinutes(simulationParameters: SimulationParameters, oldValue: number, o: number);

    maybeNotifySetSimulationMinutes(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope);

    notifySetSpeedMultiplier(simulationParameters: SimulationParameters, oldValue: number, o: number);

    maybeNotifySetSpeedMultiplier(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackageGenerationInterval(simulationParameters: SimulationParameters, oldValue: number, o: number);

    maybeNotifySetPackageGenerationInterval(simulationParameters: SimulationParameters, oldValue: number, o: number, scope: NotificationScope);

    notifyAddMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, indexInList: number);

    maybeNotifyAddMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, idx: number);

    maybeNotifyRemoveMachinePowerMultipliers(simulationParameters: SimulationParameters, arg: number, idx: number, scope: NotificationScope);

    notifySetMachinePowerMultipliers(simulationParameters: SimulationParameters, oldValue: IUMLPList<number>, o: IUMLPList<number>);

    maybeNotifySetMachinePowerMultipliers(simulationParameters: SimulationParameters, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulationParameters: SimulationParameters);

    maybeNotifyBuild(simulationParameters: SimulationParameters, scope: NotificationScope);
}



import { SimulationParameters } from 'ftdt/SimulationParameters';

