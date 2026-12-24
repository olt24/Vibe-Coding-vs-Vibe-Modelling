/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class EmptyDtpsObserver implements DtpsObserver {
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyGlobalStatsAdded(globalStats: GlobalStats, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyGlobalStatsAdded(globalStats);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyGlobalStatsDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyGlobalStatsDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringSortingLineAdded(monitoringSortingLine: MonitoringSortingLine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringSortingLineAdded(monitoringSortingLine);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringSortingLineDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringSortingLineDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringVacuumGripperAdded(monitoringVacuumGripper: MonitoringVacuumGripper, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringVacuumGripperAdded(monitoringVacuumGripper);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringVacuumGripperDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringVacuumGripperDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringConveyorBeltAdded(monitoringConveyorBelt: MonitoringConveyorBelt, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringConveyorBeltAdded(monitoringConveyorBelt);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringConveyorBeltDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringConveyorBeltDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringMultiProcessingAdded(monitoringMultiProcessing: MonitoringMultiProcessing, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringMultiProcessingAdded(monitoringMultiProcessing);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringMultiProcessingDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringMultiProcessingDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringHighBayAdded(monitoringHighBay: MonitoringHighBay, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringHighBayAdded(monitoringHighBay);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyMonitoringHighBayDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMonitoringHighBayDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimulationAdded(simulation: Simulation, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationAdded(simulation);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimulationDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimConfigAdded(simConfig: SimConfig, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimConfigAdded(simConfig);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimConfigDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimConfigDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimSortingLineAdded(simSortingLine: SimSortingLine, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimSortingLineAdded(simSortingLine);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimSortingLineDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimSortingLineDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimVacuumGripperAdded(simVacuumGripper: SimVacuumGripper, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimVacuumGripperAdded(simVacuumGripper);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimVacuumGripperDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimVacuumGripperDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimConveyorBeltAdded(simConveyorBelt: SimConveyorBelt, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimConveyorBeltAdded(simConveyorBelt);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimConveyorBeltDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimConveyorBeltDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimMultiProcessingAdded(simMultiProcessing: SimMultiProcessing, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimMultiProcessingAdded(simMultiProcessing);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimMultiProcessingDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimMultiProcessingDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimHighBayAdded(simHighBay: SimHighBay, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimHighBayAdded(simHighBay);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimHighBayDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimHighBayDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimMachineResultAdded(simMachineResult: SimMachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimMachineResultAdded(simMachineResult);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimMachineResultDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimMachineResultDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyScheduleAdded(schedule: Schedule, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyScheduleAdded(schedule);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifyScheduleDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyScheduleDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySchedulingServiceAdded(schedulingService: SchedulingService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySchedulingServiceAdded(schedulingService);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySchedulingServiceDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySchedulingServiceDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimulationServiceAdded(simulationService: SimulationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationServiceAdded(simulationService);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    async maybeNotifySimulationServiceDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationServiceDeleted(gemId);
        }
    }
    /* Default method injected from dtps.DtpsObserver */
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }
    public async notifyGlobalStatsAdded(globalStats: GlobalStats) {
    }

    public async notifyGlobalStatsDeleted(gemId: number) {
    }

    public async notifyMonitoringSortingLineAdded(monitoringSortingLine: MonitoringSortingLine) {
    }

    public async notifyMonitoringSortingLineDeleted(gemId: number) {
    }

    public async notifyMonitoringVacuumGripperAdded(monitoringVacuumGripper: MonitoringVacuumGripper) {
    }

    public async notifyMonitoringVacuumGripperDeleted(gemId: number) {
    }

    public async notifyMonitoringConveyorBeltAdded(monitoringConveyorBelt: MonitoringConveyorBelt) {
    }

    public async notifyMonitoringConveyorBeltDeleted(gemId: number) {
    }

    public async notifyMonitoringMultiProcessingAdded(monitoringMultiProcessing: MonitoringMultiProcessing) {
    }

    public async notifyMonitoringMultiProcessingDeleted(gemId: number) {
    }

    public async notifyMonitoringHighBayAdded(monitoringHighBay: MonitoringHighBay) {
    }

    public async notifyMonitoringHighBayDeleted(gemId: number) {
    }

    public async notifySimulationAdded(simulation: Simulation) {
    }

    public async notifySimulationDeleted(gemId: number) {
    }

    public async notifySimConfigAdded(simConfig: SimConfig) {
    }

    public async notifySimConfigDeleted(gemId: number) {
    }

    public async notifySimSortingLineAdded(simSortingLine: SimSortingLine) {
    }

    public async notifySimSortingLineDeleted(gemId: number) {
    }

    public async notifySimVacuumGripperAdded(simVacuumGripper: SimVacuumGripper) {
    }

    public async notifySimVacuumGripperDeleted(gemId: number) {
    }

    public async notifySimConveyorBeltAdded(simConveyorBelt: SimConveyorBelt) {
    }

    public async notifySimConveyorBeltDeleted(gemId: number) {
    }

    public async notifySimMultiProcessingAdded(simMultiProcessing: SimMultiProcessing) {
    }

    public async notifySimMultiProcessingDeleted(gemId: number) {
    }

    public async notifySimHighBayAdded(simHighBay: SimHighBay) {
    }

    public async notifySimHighBayDeleted(gemId: number) {
    }

    public async notifySimMachineResultAdded(simMachineResult: SimMachineResult) {
    }

    public async notifySimMachineResultDeleted(gemId: number) {
    }

    public async notifyScheduleAdded(schedule: Schedule) {
    }

    public async notifyScheduleDeleted(gemId: number) {
    }

    public async notifySchedulingServiceAdded(schedulingService: SchedulingService) {
    }

    public async notifySchedulingServiceDeleted(gemId: number) {
    }

    public async notifySimulationServiceAdded(simulationService: SimulationService) {
    }

    public async notifySimulationServiceDeleted(gemId: number) {
    }

    constructor() {
    }
}
EmptyDtpsObserver["__class"] = "dtps.EmptyDtpsObserver";
EmptyDtpsObserver["__interfaces"] = ["dtps.DtpsObserver"];





import { SimulationService } from 'dtps/SimulationService';


import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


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


import { DtpsObserver } from 'dtps/DtpsObserver';

