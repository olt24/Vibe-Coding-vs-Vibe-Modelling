/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class FtdtEventSendingObserver implements FtdtObserver {
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySortingLineTwinAdded(sortingLineTwin: SortingLineTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySortingLineTwinAdded(sortingLineTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySortingLineTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySortingLineTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyVacuumGripperTwinAdded(vacuumGripperTwin: VacuumGripperTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyVacuumGripperTwinAdded(vacuumGripperTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyVacuumGripperTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyVacuumGripperTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyConveyorBeltTwinAdded(conveyorBeltTwin: ConveyorBeltTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyConveyorBeltTwinAdded(conveyorBeltTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyConveyorBeltTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyConveyorBeltTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMultiProcessingTwinAdded(multiProcessingTwin: MultiProcessingTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMultiProcessingTwinAdded(multiProcessingTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMultiProcessingTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMultiProcessingTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyHighBayTwinAdded(highBayTwin: HighBayTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyHighBayTwinAdded(highBayTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyHighBayTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyHighBayTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySortingLineSnapshotAdded(sortingLineSnapshot: SortingLineSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySortingLineSnapshotAdded(sortingLineSnapshot);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySortingLineSnapshotDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySortingLineSnapshotDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyVacuumGripperSnapshotAdded(vacuumGripperSnapshot: VacuumGripperSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyVacuumGripperSnapshotAdded(vacuumGripperSnapshot);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyVacuumGripperSnapshotDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyVacuumGripperSnapshotDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyConveyorBeltSnapshotAdded(conveyorBeltSnapshot: ConveyorBeltSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyConveyorBeltSnapshotAdded(conveyorBeltSnapshot);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyConveyorBeltSnapshotDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyConveyorBeltSnapshotDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMultiProcessingSnapshotAdded(multiProcessingSnapshot: MultiProcessingSnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMultiProcessingSnapshotAdded(multiProcessingSnapshot);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMultiProcessingSnapshotDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMultiProcessingSnapshotDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyHighBaySnapshotAdded(highBaySnapshot: HighBaySnapshot, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyHighBaySnapshotAdded(highBaySnapshot);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyHighBaySnapshotDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyHighBaySnapshotDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyActivitySampleAdded(activitySample: ActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyActivitySampleAdded(activitySample);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyActivitySampleDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyActivitySampleDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationRunAdded(simulationRun: SimulationRun, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationRunAdded(simulationRun);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationRunDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationRunDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationParametersAdded(simulationParameters: SimulationParameters, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationParametersAdded(simulationParameters);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationParametersDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationParametersDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMachineResultAdded(machineResult: MachineResult, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMachineResultAdded(machineResult);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyMachineResultDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyMachineResultDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimPackageAdded(simPackage: SimPackage, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimPackageAdded(simPackage);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimPackageDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimPackageDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulatedTwinAdded(simulatedTwin: SimulatedTwin, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulatedTwinAdded(simulatedTwin);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulatedTwinDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulatedTwinDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulatedActivitySampleAdded(simulatedActivitySample: SimulatedActivitySample, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulatedActivitySampleAdded(simulatedActivitySample);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulatedActivitySampleDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulatedActivitySampleDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyOptimizationRequestAdded(optimizationRequest: OptimizationRequest, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyOptimizationRequestAdded(optimizationRequest);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyOptimizationRequestDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyOptimizationRequestDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySuggestionAdded(suggestion: Suggestion, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySuggestionAdded(suggestion);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySuggestionDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySuggestionDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyOptimizationServiceAdded(optimizationService: OptimizationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyOptimizationServiceAdded(optimizationService);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifyOptimizationServiceDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyOptimizationServiceDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationServiceAdded(simulationService: SimulationService, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationServiceAdded(simulationService);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    async maybeNotifySimulationServiceDeleted(gemId: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySimulationServiceDeleted(gemId);
        }
    }
    /* Default method injected from ftdt.FtdtObserver */
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }
    public async notifySortingLineTwinAdded(o: SortingLineTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_create(o));
    }

    public async notifySortingLineTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineTwin_delete(gemId));
    }

    public async notifyVacuumGripperTwinAdded(o: VacuumGripperTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_create(o));
    }

    public async notifyVacuumGripperTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperTwin_delete(gemId));
    }

    public async notifyConveyorBeltTwinAdded(o: ConveyorBeltTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_create(o));
    }

    public async notifyConveyorBeltTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltTwin_delete(gemId));
    }

    public async notifyMultiProcessingTwinAdded(o: MultiProcessingTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_create(o));
    }

    public async notifyMultiProcessingTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingTwin_delete(gemId));
    }

    public async notifyHighBayTwinAdded(o: HighBayTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_create(o));
    }

    public async notifyHighBayTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBayTwin_delete(gemId));
    }

    public async notifySortingLineSnapshotAdded(o: SortingLineSnapshot) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineSnapshot_create(o));
    }

    public async notifySortingLineSnapshotDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SortingLineSnapshot_delete(gemId));
    }

    public async notifyVacuumGripperSnapshotAdded(o: VacuumGripperSnapshot) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_create(o));
    }

    public async notifyVacuumGripperSnapshotDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new VacuumGripperSnapshot_delete(gemId));
    }

    public async notifyConveyorBeltSnapshotAdded(o: ConveyorBeltSnapshot) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_create(o));
    }

    public async notifyConveyorBeltSnapshotDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new ConveyorBeltSnapshot_delete(gemId));
    }

    public async notifyMultiProcessingSnapshotAdded(o: MultiProcessingSnapshot) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingSnapshot_create(o));
    }

    public async notifyMultiProcessingSnapshotDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MultiProcessingSnapshot_delete(gemId));
    }

    public async notifyHighBaySnapshotAdded(o: HighBaySnapshot) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_create(o));
    }

    public async notifyHighBaySnapshotDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new HighBaySnapshot_delete(gemId));
    }

    public async notifyActivitySampleAdded(o: ActivitySample) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_create(o));
    }

    public async notifyActivitySampleDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new ActivitySample_delete(gemId));
    }

    public async notifySimulationRunAdded(o: SimulationRun) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_create(o));
    }

    public async notifySimulationRunDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationRun_delete(gemId));
    }

    public async notifySimulationParametersAdded(o: SimulationParameters) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_create(o));
    }

    public async notifySimulationParametersDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationParameters_delete(gemId));
    }

    public async notifyMachineResultAdded(o: MachineResult) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_create(o));
    }

    public async notifyMachineResultDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new MachineResult_delete(gemId));
    }

    public async notifySimPackageAdded(o: SimPackage) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_create(o));
    }

    public async notifySimPackageDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimPackage_delete(gemId));
    }

    public async notifySimulatedTwinAdded(o: SimulatedTwin) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_create(o));
    }

    public async notifySimulatedTwinDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedTwin_delete(gemId));
    }

    public async notifySimulatedActivitySampleAdded(o: SimulatedActivitySample) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedActivitySample_create(o));
    }

    public async notifySimulatedActivitySampleDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulatedActivitySample_delete(gemId));
    }

    public async notifyOptimizationRequestAdded(o: OptimizationRequest) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_create(o));
    }

    public async notifyOptimizationRequestDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationRequest_delete(gemId));
    }

    public async notifySuggestionAdded(o: Suggestion) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_create(o));
    }

    public async notifySuggestionDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Suggestion_delete(gemId));
    }

    public async notifyOptimizationServiceAdded(o: OptimizationService) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationService_create(o));
    }

    public async notifyOptimizationServiceDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new OptimizationService_delete(gemId));
    }

    public async notifySimulationServiceAdded(o: SimulationService) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_create(o));
    }

    public async notifySimulationServiceDeleted(gemId: number) {
        await CommandManager.sendCommandToSubscribers<any>(new SimulationService_delete(gemId));
    }

    constructor() {
    }
}
FtdtEventSendingObserver["__class"] = "ftdt.commands.FtdtEventSendingObserver";
FtdtEventSendingObserver["__interfaces"] = ["ftdt.FtdtObserver"];





import { SimulationService_delete } from 'ftdt/commands/SimulationService_delete';


import { SimulationService_create } from 'ftdt/commands/SimulationService_create';


import { OptimizationService_delete } from 'ftdt/commands/OptimizationService_delete';


import { OptimizationService_create } from 'ftdt/commands/OptimizationService_create';


import { Suggestion_delete } from 'ftdt/commands/Suggestion_delete';


import { Suggestion_create } from 'ftdt/commands/Suggestion_create';


import { OptimizationRequest_delete } from 'ftdt/commands/OptimizationRequest_delete';


import { OptimizationRequest_create } from 'ftdt/commands/OptimizationRequest_create';


import { SimulatedActivitySample_delete } from 'ftdt/commands/SimulatedActivitySample_delete';


import { SimulatedActivitySample_create } from 'ftdt/commands/SimulatedActivitySample_create';


import { SimulatedTwin_delete } from 'ftdt/commands/SimulatedTwin_delete';


import { SimulatedTwin_create } from 'ftdt/commands/SimulatedTwin_create';


import { SimPackage_delete } from 'ftdt/commands/SimPackage_delete';


import { SimPackage_create } from 'ftdt/commands/SimPackage_create';


import { MachineResult_delete } from 'ftdt/commands/MachineResult_delete';


import { MachineResult_create } from 'ftdt/commands/MachineResult_create';


import { SimulationParameters_delete } from 'ftdt/commands/SimulationParameters_delete';


import { SimulationParameters_create } from 'ftdt/commands/SimulationParameters_create';


import { SimulationRun_delete } from 'ftdt/commands/SimulationRun_delete';


import { SimulationRun_create } from 'ftdt/commands/SimulationRun_create';


import { ActivitySample_delete } from 'ftdt/commands/ActivitySample_delete';


import { ActivitySample_create } from 'ftdt/commands/ActivitySample_create';


import { HighBaySnapshot_delete } from 'ftdt/commands/HighBaySnapshot_delete';


import { HighBaySnapshot_create } from 'ftdt/commands/HighBaySnapshot_create';


import { MultiProcessingSnapshot_delete } from 'ftdt/commands/MultiProcessingSnapshot_delete';


import { MultiProcessingSnapshot_create } from 'ftdt/commands/MultiProcessingSnapshot_create';


import { ConveyorBeltSnapshot_delete } from 'ftdt/commands/ConveyorBeltSnapshot_delete';


import { ConveyorBeltSnapshot_create } from 'ftdt/commands/ConveyorBeltSnapshot_create';


import { VacuumGripperSnapshot_delete } from 'ftdt/commands/VacuumGripperSnapshot_delete';


import { VacuumGripperSnapshot_create } from 'ftdt/commands/VacuumGripperSnapshot_create';


import { SortingLineSnapshot_delete } from 'ftdt/commands/SortingLineSnapshot_delete';


import { SortingLineSnapshot_create } from 'ftdt/commands/SortingLineSnapshot_create';


import { HighBayTwin_delete } from 'ftdt/commands/HighBayTwin_delete';


import { HighBayTwin_create } from 'ftdt/commands/HighBayTwin_create';


import { MultiProcessingTwin_delete } from 'ftdt/commands/MultiProcessingTwin_delete';


import { MultiProcessingTwin_create } from 'ftdt/commands/MultiProcessingTwin_create';


import { ConveyorBeltTwin_delete } from 'ftdt/commands/ConveyorBeltTwin_delete';


import { ConveyorBeltTwin_create } from 'ftdt/commands/ConveyorBeltTwin_create';


import { VacuumGripperTwin_delete } from 'ftdt/commands/VacuumGripperTwin_delete';


import { VacuumGripperTwin_create } from 'ftdt/commands/VacuumGripperTwin_create';


import { SortingLineTwin_delete } from 'ftdt/commands/SortingLineTwin_delete';


import { SortingLineTwin_create } from 'ftdt/commands/SortingLineTwin_create';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { Suggestion } from 'ftdt/Suggestion';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SimulationService } from 'ftdt/SimulationService';


import { SimulationRun } from 'ftdt/SimulationRun';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimPackage } from 'ftdt/SimPackage';


import { OptimizationService } from 'ftdt/OptimizationService';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { MachineResult } from 'ftdt/MachineResult';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { FtdtObserver } from 'ftdt/FtdtObserver';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { ActivitySample } from 'ftdt/ActivitySample';

