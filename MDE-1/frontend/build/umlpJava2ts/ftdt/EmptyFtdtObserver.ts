/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class EmptyFtdtObserver implements FtdtObserver {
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
    public async notifySortingLineTwinAdded(sortingLineTwin: SortingLineTwin) {
    }

    public async notifySortingLineTwinDeleted(gemId: number) {
    }

    public async notifyVacuumGripperTwinAdded(vacuumGripperTwin: VacuumGripperTwin) {
    }

    public async notifyVacuumGripperTwinDeleted(gemId: number) {
    }

    public async notifyConveyorBeltTwinAdded(conveyorBeltTwin: ConveyorBeltTwin) {
    }

    public async notifyConveyorBeltTwinDeleted(gemId: number) {
    }

    public async notifyMultiProcessingTwinAdded(multiProcessingTwin: MultiProcessingTwin) {
    }

    public async notifyMultiProcessingTwinDeleted(gemId: number) {
    }

    public async notifyHighBayTwinAdded(highBayTwin: HighBayTwin) {
    }

    public async notifyHighBayTwinDeleted(gemId: number) {
    }

    public async notifySortingLineSnapshotAdded(sortingLineSnapshot: SortingLineSnapshot) {
    }

    public async notifySortingLineSnapshotDeleted(gemId: number) {
    }

    public async notifyVacuumGripperSnapshotAdded(vacuumGripperSnapshot: VacuumGripperSnapshot) {
    }

    public async notifyVacuumGripperSnapshotDeleted(gemId: number) {
    }

    public async notifyConveyorBeltSnapshotAdded(conveyorBeltSnapshot: ConveyorBeltSnapshot) {
    }

    public async notifyConveyorBeltSnapshotDeleted(gemId: number) {
    }

    public async notifyMultiProcessingSnapshotAdded(multiProcessingSnapshot: MultiProcessingSnapshot) {
    }

    public async notifyMultiProcessingSnapshotDeleted(gemId: number) {
    }

    public async notifyHighBaySnapshotAdded(highBaySnapshot: HighBaySnapshot) {
    }

    public async notifyHighBaySnapshotDeleted(gemId: number) {
    }

    public async notifyActivitySampleAdded(activitySample: ActivitySample) {
    }

    public async notifyActivitySampleDeleted(gemId: number) {
    }

    public async notifySimulationRunAdded(simulationRun: SimulationRun) {
    }

    public async notifySimulationRunDeleted(gemId: number) {
    }

    public async notifySimulationParametersAdded(simulationParameters: SimulationParameters) {
    }

    public async notifySimulationParametersDeleted(gemId: number) {
    }

    public async notifyMachineResultAdded(machineResult: MachineResult) {
    }

    public async notifyMachineResultDeleted(gemId: number) {
    }

    public async notifySimPackageAdded(simPackage: SimPackage) {
    }

    public async notifySimPackageDeleted(gemId: number) {
    }

    public async notifySimulatedTwinAdded(simulatedTwin: SimulatedTwin) {
    }

    public async notifySimulatedTwinDeleted(gemId: number) {
    }

    public async notifySimulatedActivitySampleAdded(simulatedActivitySample: SimulatedActivitySample) {
    }

    public async notifySimulatedActivitySampleDeleted(gemId: number) {
    }

    public async notifyOptimizationRequestAdded(optimizationRequest: OptimizationRequest) {
    }

    public async notifyOptimizationRequestDeleted(gemId: number) {
    }

    public async notifySuggestionAdded(suggestion: Suggestion) {
    }

    public async notifySuggestionDeleted(gemId: number) {
    }

    public async notifyOptimizationServiceAdded(optimizationService: OptimizationService) {
    }

    public async notifyOptimizationServiceDeleted(gemId: number) {
    }

    public async notifySimulationServiceAdded(simulationService: SimulationService) {
    }

    public async notifySimulationServiceDeleted(gemId: number) {
    }

    constructor() {
    }
}
EmptyFtdtObserver["__class"] = "ftdt.EmptyFtdtObserver";
EmptyFtdtObserver["__interfaces"] = ["ftdt.FtdtObserver"];





import { SimulationService } from 'ftdt/SimulationService';


import { OptimizationService } from 'ftdt/OptimizationService';


import { Suggestion } from 'ftdt/Suggestion';


import { OptimizationRequest } from 'ftdt/OptimizationRequest';


import { SimulatedActivitySample } from 'ftdt/SimulatedActivitySample';


import { SimulatedTwin } from 'ftdt/SimulatedTwin';


import { SimPackage } from 'ftdt/SimPackage';


import { MachineResult } from 'ftdt/MachineResult';


import { SimulationParameters } from 'ftdt/SimulationParameters';


import { SimulationRun } from 'ftdt/SimulationRun';


import { ActivitySample } from 'ftdt/ActivitySample';


import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { MultiProcessingSnapshot } from 'ftdt/MultiProcessingSnapshot';


import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { HighBayTwin } from 'ftdt/HighBayTwin';


import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { SortingLineTwin } from 'ftdt/SortingLineTwin';


import { FtdtObserver } from 'ftdt/FtdtObserver';

