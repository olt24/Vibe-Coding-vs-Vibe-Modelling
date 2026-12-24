/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface DtpsObserver {
    notifyGlobalStatsAdded(globalStats: GlobalStats);

    notifyGlobalStatsDeleted(gemId: number);

    maybeNotifyGlobalStatsAdded(globalStats: GlobalStats, scope: NotificationScope);

    maybeNotifyGlobalStatsDeleted(gemId: number, scope: NotificationScope);

    notifyMonitoringSortingLineAdded(monitoringSortingLine: MonitoringSortingLine);

    notifyMonitoringSortingLineDeleted(gemId: number);

    maybeNotifyMonitoringSortingLineAdded(monitoringSortingLine: MonitoringSortingLine, scope: NotificationScope);

    maybeNotifyMonitoringSortingLineDeleted(gemId: number, scope: NotificationScope);

    notifyMonitoringVacuumGripperAdded(monitoringVacuumGripper: MonitoringVacuumGripper);

    notifyMonitoringVacuumGripperDeleted(gemId: number);

    maybeNotifyMonitoringVacuumGripperAdded(monitoringVacuumGripper: MonitoringVacuumGripper, scope: NotificationScope);

    maybeNotifyMonitoringVacuumGripperDeleted(gemId: number, scope: NotificationScope);

    notifyMonitoringConveyorBeltAdded(monitoringConveyorBelt: MonitoringConveyorBelt);

    notifyMonitoringConveyorBeltDeleted(gemId: number);

    maybeNotifyMonitoringConveyorBeltAdded(monitoringConveyorBelt: MonitoringConveyorBelt, scope: NotificationScope);

    maybeNotifyMonitoringConveyorBeltDeleted(gemId: number, scope: NotificationScope);

    notifyMonitoringMultiProcessingAdded(monitoringMultiProcessing: MonitoringMultiProcessing);

    notifyMonitoringMultiProcessingDeleted(gemId: number);

    maybeNotifyMonitoringMultiProcessingAdded(monitoringMultiProcessing: MonitoringMultiProcessing, scope: NotificationScope);

    maybeNotifyMonitoringMultiProcessingDeleted(gemId: number, scope: NotificationScope);

    notifyMonitoringHighBayAdded(monitoringHighBay: MonitoringHighBay);

    notifyMonitoringHighBayDeleted(gemId: number);

    maybeNotifyMonitoringHighBayAdded(monitoringHighBay: MonitoringHighBay, scope: NotificationScope);

    maybeNotifyMonitoringHighBayDeleted(gemId: number, scope: NotificationScope);

    notifySimulationAdded(simulation: Simulation);

    notifySimulationDeleted(gemId: number);

    maybeNotifySimulationAdded(simulation: Simulation, scope: NotificationScope);

    maybeNotifySimulationDeleted(gemId: number, scope: NotificationScope);

    notifySimConfigAdded(simConfig: SimConfig);

    notifySimConfigDeleted(gemId: number);

    maybeNotifySimConfigAdded(simConfig: SimConfig, scope: NotificationScope);

    maybeNotifySimConfigDeleted(gemId: number, scope: NotificationScope);

    notifySimSortingLineAdded(simSortingLine: SimSortingLine);

    notifySimSortingLineDeleted(gemId: number);

    maybeNotifySimSortingLineAdded(simSortingLine: SimSortingLine, scope: NotificationScope);

    maybeNotifySimSortingLineDeleted(gemId: number, scope: NotificationScope);

    notifySimVacuumGripperAdded(simVacuumGripper: SimVacuumGripper);

    notifySimVacuumGripperDeleted(gemId: number);

    maybeNotifySimVacuumGripperAdded(simVacuumGripper: SimVacuumGripper, scope: NotificationScope);

    maybeNotifySimVacuumGripperDeleted(gemId: number, scope: NotificationScope);

    notifySimConveyorBeltAdded(simConveyorBelt: SimConveyorBelt);

    notifySimConveyorBeltDeleted(gemId: number);

    maybeNotifySimConveyorBeltAdded(simConveyorBelt: SimConveyorBelt, scope: NotificationScope);

    maybeNotifySimConveyorBeltDeleted(gemId: number, scope: NotificationScope);

    notifySimMultiProcessingAdded(simMultiProcessing: SimMultiProcessing);

    notifySimMultiProcessingDeleted(gemId: number);

    maybeNotifySimMultiProcessingAdded(simMultiProcessing: SimMultiProcessing, scope: NotificationScope);

    maybeNotifySimMultiProcessingDeleted(gemId: number, scope: NotificationScope);

    notifySimHighBayAdded(simHighBay: SimHighBay);

    notifySimHighBayDeleted(gemId: number);

    maybeNotifySimHighBayAdded(simHighBay: SimHighBay, scope: NotificationScope);

    maybeNotifySimHighBayDeleted(gemId: number, scope: NotificationScope);

    notifySimMachineResultAdded(simMachineResult: SimMachineResult);

    notifySimMachineResultDeleted(gemId: number);

    maybeNotifySimMachineResultAdded(simMachineResult: SimMachineResult, scope: NotificationScope);

    maybeNotifySimMachineResultDeleted(gemId: number, scope: NotificationScope);

    notifySimulationServiceAdded(simulationService: SimulationService);

    notifySimulationServiceDeleted(gemId: number);

    maybeNotifySimulationServiceAdded(simulationService: SimulationService, scope: NotificationScope);

    maybeNotifySimulationServiceDeleted(gemId: number, scope: NotificationScope);

    notifyScheduleAdded(schedule: Schedule);

    notifyScheduleDeleted(gemId: number);

    maybeNotifyScheduleAdded(schedule: Schedule, scope: NotificationScope);

    maybeNotifyScheduleDeleted(gemId: number, scope: NotificationScope);

    notifySchedulingServiceAdded(schedulingService: SchedulingService);

    notifySchedulingServiceDeleted(gemId: number);

    maybeNotifySchedulingServiceAdded(schedulingService: SchedulingService, scope: NotificationScope);

    maybeNotifySchedulingServiceDeleted(gemId: number, scope: NotificationScope);

    getScope(): NotificationScope;
}



import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


import { SimulationService } from 'dtps/SimulationService';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimConfig } from 'dtps/SimConfig';


import { Simulation } from 'dtps/Simulation';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { GlobalStats } from 'dtps/GlobalStats';

