/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimulationRunObserver {
    notifySetName(simulationRun: SimulationRun, oldValue: string, o: string);

    maybeNotifySetName(simulationRun: SimulationRun, oldValue: string, o: string, scope: NotificationScope);

    notifySetTimeCreated(simulationRun: SimulationRun, oldValue: Date, o: Date);

    maybeNotifySetTimeCreated(simulationRun: SimulationRun, oldValue: Date, o: Date, scope: NotificationScope);

    notifySetTimeEnded(simulationRun: SimulationRun, oldValue: (Date | null), o: (Date | null));

    maybeNotifySetTimeEnded(simulationRun: SimulationRun, oldValue: (Date | null), o: (Date | null), scope: NotificationScope);

    notifySetDuration(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetDuration(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorG(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorG(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMSortingLine01(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMSortingLine01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMVacuumGripper02(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMVacuumGripper02(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMConveyorBelt01(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMConveyorBelt01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMVacuumGripper01(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMVacuumGripper01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMMultiProcessing01(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMMultiProcessing01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetVectorMHighBay01(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetVectorMHighBay01(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetExpectedPackages(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetExpectedPackages(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetGeneratedPackages(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetGeneratedPackages(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetEstimatedThroughput(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetEstimatedThroughput(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetRealThroughput(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetRealThroughput(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetEstimatedTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetEstimatedTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifySetRealTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetRealTimePerPackage(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifyAddPackagesPerHour(simulationRun: SimulationRun, arg: number, indexInList: number);

    maybeNotifyAddPackagesPerHour(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemovePackagesPerHour(simulationRun: SimulationRun, arg: number, idx: number);

    maybeNotifyRemovePackagesPerHour(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope);

    notifySetPackagesPerHour(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>);

    maybeNotifySetPackagesPerHour(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope);

    notifySetTotalEnergy(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetTotalEnergy(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    notifyAddEnergySeries(simulationRun: SimulationRun, arg: number, indexInList: number);

    maybeNotifyAddEnergySeries(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveEnergySeries(simulationRun: SimulationRun, arg: number, idx: number);

    maybeNotifyRemoveEnergySeries(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope);

    notifySetEnergySeries(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>);

    maybeNotifySetEnergySeries(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope);

    notifyAddEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, indexInList: number);

    maybeNotifyAddEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, idx: number);

    maybeNotifyRemoveEnergySeriesMinutes(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope);

    notifySetEnergySeriesMinutes(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>);

    maybeNotifySetEnergySeriesMinutes(simulationRun: SimulationRun, oldValue: IUMLPList<number>, o: IUMLPList<number>, scope: NotificationScope);

    notifySetRunning(simulationRun: SimulationRun, oldValue: boolean, o: boolean);

    maybeNotifySetRunning(simulationRun: SimulationRun, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifyAddResults(simulationRun: SimulationRun, arg: number, indexInList: number);

    maybeNotifyAddResults(simulationRun: SimulationRun, arg: number, indexInList: number, scope: NotificationScope);

    notifyRemoveResults(simulationRun: SimulationRun, arg: number, idx: number);

    maybeNotifyRemoveResults(simulationRun: SimulationRun, arg: number, idx: number, scope: NotificationScope);

    notifySetResults(simulationRun: SimulationRun, idx: number, oldValue: number, o: number);

    maybeNotifySetResults(simulationRun: SimulationRun, idx: number, oldValue: number, o: number, scope: NotificationScope);

    notifySetParams(simulationRun: SimulationRun, oldValue: number, o: number);

    maybeNotifySetParams(simulationRun: SimulationRun, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simulationRun: SimulationRun);

    maybeNotifyBuild(simulationRun: SimulationRun, scope: NotificationScope);
}



import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { MachineResult } from 'ftdt/MachineResult';

