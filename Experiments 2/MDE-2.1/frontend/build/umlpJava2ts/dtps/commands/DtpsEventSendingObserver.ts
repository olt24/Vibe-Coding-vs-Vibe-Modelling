/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class DtpsEventSendingObserver implements DtpsObserver {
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
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }
    public async notifyGlobalStatsAdded(o: GlobalStats) {
        await CommandManager.sendCommandToSubscribers<any>(new GlobalStats_create(o));
    }

    public async notifyGlobalStatsDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new GlobalStats_delete(gemId));
    }

    public async notifyMonitoringSortingLineAdded(o: MonitoringSortingLine) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_create(o));
    }

    public async notifyMonitoringSortingLineDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringSortingLine_delete(gemId));
    }

    public async notifyMonitoringVacuumGripperAdded(o: MonitoringVacuumGripper) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_create(o));
    }

    public async notifyMonitoringVacuumGripperDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringVacuumGripper_delete(gemId));
    }

    public async notifyMonitoringConveyorBeltAdded(o: MonitoringConveyorBelt) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_create(o));
    }

    public async notifyMonitoringConveyorBeltDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringConveyorBelt_delete(gemId));
    }

    public async notifyMonitoringMultiProcessingAdded(o: MonitoringMultiProcessing) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_create(o));
    }

    public async notifyMonitoringMultiProcessingDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringMultiProcessing_delete(gemId));
    }

    public async notifyMonitoringHighBayAdded(o: MonitoringHighBay) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_create(o));
    }

    public async notifyMonitoringHighBayDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MonitoringHighBay_delete(gemId));
    }

    public async notifySimulationAdded(o: Simulation) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_create(o));
    }

    public async notifySimulationDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Simulation_delete(gemId));
    }

    public async notifySimConfigAdded(o: SimConfig) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_create(o));
    }

    public async notifySimConfigDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConfig_delete(gemId));
    }

    public async notifySimSortingLineAdded(o: SimSortingLine) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_create(o));
    }

    public async notifySimSortingLineDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimSortingLine_delete(gemId));
    }

    public async notifySimVacuumGripperAdded(o: SimVacuumGripper) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_create(o));
    }

    public async notifySimVacuumGripperDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimVacuumGripper_delete(gemId));
    }

    public async notifySimConveyorBeltAdded(o: SimConveyorBelt) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_create(o));
    }

    public async notifySimConveyorBeltDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimConveyorBelt_delete(gemId));
    }

    public async notifySimMultiProcessingAdded(o: SimMultiProcessing) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_create(o));
    }

    public async notifySimMultiProcessingDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMultiProcessing_delete(gemId));
    }

    public async notifySimHighBayAdded(o: SimHighBay) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_create(o));
    }

    public async notifySimHighBayDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimHighBay_delete(gemId));
    }

    public async notifySimMachineResultAdded(o: SimMachineResult) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_create(o));
    }

    public async notifySimMachineResultDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimMachineResult_delete(gemId));
    }

    public async notifySimulationServiceAdded(o: SimulationService) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_create(o));
    }

    public async notifySimulationServiceDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_delete(gemId));
    }

    public async notifyScheduleAdded(o: Schedule) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_create(o));
    }

    public async notifyScheduleDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_delete(gemId));
    }

    public async notifySchedulingServiceAdded(o: SchedulingService) {
        await CommandManager.sendCommandToSubscribers<any>(new SchedulingService_create(o));
    }

    public async notifySchedulingServiceDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SchedulingService_delete(gemId));
    }

    constructor() {
    }
}
DtpsEventSendingObserver["__class"] = "dtps.commands.DtpsEventSendingObserver";
DtpsEventSendingObserver["__interfaces"] = ["dtps.DtpsObserver"];





import { SchedulingService_delete } from 'dtps/commands/SchedulingService_delete';


import { SchedulingService_create } from 'dtps/commands/SchedulingService_create';


import { Schedule_delete } from 'dtps/commands/Schedule_delete';


import { Schedule_create } from 'dtps/commands/Schedule_create';


import { SimulationService_delete } from 'dtps/commands/SimulationService_delete';


import { SimulationService_create } from 'dtps/commands/SimulationService_create';


import { SimMachineResult_delete } from 'dtps/commands/SimMachineResult_delete';


import { SimMachineResult_create } from 'dtps/commands/SimMachineResult_create';


import { SimHighBay_delete } from 'dtps/commands/SimHighBay_delete';


import { SimHighBay_create } from 'dtps/commands/SimHighBay_create';


import { SimMultiProcessing_delete } from 'dtps/commands/SimMultiProcessing_delete';


import { SimMultiProcessing_create } from 'dtps/commands/SimMultiProcessing_create';


import { SimConveyorBelt_delete } from 'dtps/commands/SimConveyorBelt_delete';


import { SimConveyorBelt_create } from 'dtps/commands/SimConveyorBelt_create';


import { SimVacuumGripper_delete } from 'dtps/commands/SimVacuumGripper_delete';


import { SimVacuumGripper_create } from 'dtps/commands/SimVacuumGripper_create';


import { SimSortingLine_delete } from 'dtps/commands/SimSortingLine_delete';


import { SimSortingLine_create } from 'dtps/commands/SimSortingLine_create';


import { SimConfig_delete } from 'dtps/commands/SimConfig_delete';


import { SimConfig_create } from 'dtps/commands/SimConfig_create';


import { Simulation_delete } from 'dtps/commands/Simulation_delete';


import { Simulation_create } from 'dtps/commands/Simulation_create';


import { MonitoringHighBay_delete } from 'dtps/commands/MonitoringHighBay_delete';


import { MonitoringHighBay_create } from 'dtps/commands/MonitoringHighBay_create';


import { MonitoringMultiProcessing_delete } from 'dtps/commands/MonitoringMultiProcessing_delete';


import { MonitoringMultiProcessing_create } from 'dtps/commands/MonitoringMultiProcessing_create';


import { MonitoringConveyorBelt_delete } from 'dtps/commands/MonitoringConveyorBelt_delete';


import { MonitoringConveyorBelt_create } from 'dtps/commands/MonitoringConveyorBelt_create';


import { MonitoringVacuumGripper_delete } from 'dtps/commands/MonitoringVacuumGripper_delete';


import { MonitoringVacuumGripper_create } from 'dtps/commands/MonitoringVacuumGripper_create';


import { MonitoringSortingLine_delete } from 'dtps/commands/MonitoringSortingLine_delete';


import { MonitoringSortingLine_create } from 'dtps/commands/MonitoringSortingLine_create';


import { GlobalStats_delete } from 'dtps/commands/GlobalStats_delete';


import { GlobalStats_create } from 'dtps/commands/GlobalStats_create';


import { SimulationService } from 'dtps/SimulationService';


import { Simulation } from 'dtps/Simulation';


import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimHighBay } from 'dtps/SimHighBay';


import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimConfig } from 'dtps/SimConfig';


import { SchedulingService } from 'dtps/SchedulingService';


import { Schedule } from 'dtps/Schedule';


import { MonitoringVacuumGripper } from 'dtps/MonitoringVacuumGripper';


import { MonitoringSortingLine } from 'dtps/MonitoringSortingLine';


import { MonitoringMultiProcessing } from 'dtps/MonitoringMultiProcessing';


import { MonitoringHighBay } from 'dtps/MonitoringHighBay';


import { MonitoringConveyorBelt } from 'dtps/MonitoringConveyorBelt';


import { GlobalStats } from 'dtps/GlobalStats';


import { DtpsObserver } from 'dtps/DtpsObserver';

