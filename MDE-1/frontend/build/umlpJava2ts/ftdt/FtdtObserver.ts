/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface FtdtObserver {
    notifySortingLineTwinAdded(sortingLineTwin: SortingLineTwin);

    notifySortingLineTwinDeleted(gemId: number);

    maybeNotifySortingLineTwinAdded(sortingLineTwin: SortingLineTwin, scope: NotificationScope);

    maybeNotifySortingLineTwinDeleted(gemId: number, scope: NotificationScope);

    notifyVacuumGripperTwinAdded(vacuumGripperTwin: VacuumGripperTwin);

    notifyVacuumGripperTwinDeleted(gemId: number);

    maybeNotifyVacuumGripperTwinAdded(vacuumGripperTwin: VacuumGripperTwin, scope: NotificationScope);

    maybeNotifyVacuumGripperTwinDeleted(gemId: number, scope: NotificationScope);

    notifyConveyorBeltTwinAdded(conveyorBeltTwin: ConveyorBeltTwin);

    notifyConveyorBeltTwinDeleted(gemId: number);

    maybeNotifyConveyorBeltTwinAdded(conveyorBeltTwin: ConveyorBeltTwin, scope: NotificationScope);

    maybeNotifyConveyorBeltTwinDeleted(gemId: number, scope: NotificationScope);

    notifyMultiProcessingTwinAdded(multiProcessingTwin: MultiProcessingTwin);

    notifyMultiProcessingTwinDeleted(gemId: number);

    maybeNotifyMultiProcessingTwinAdded(multiProcessingTwin: MultiProcessingTwin, scope: NotificationScope);

    maybeNotifyMultiProcessingTwinDeleted(gemId: number, scope: NotificationScope);

    notifyHighBayTwinAdded(highBayTwin: HighBayTwin);

    notifyHighBayTwinDeleted(gemId: number);

    maybeNotifyHighBayTwinAdded(highBayTwin: HighBayTwin, scope: NotificationScope);

    maybeNotifyHighBayTwinDeleted(gemId: number, scope: NotificationScope);

    notifySortingLineSnapshotAdded(sortingLineSnapshot: SortingLineSnapshot);

    notifySortingLineSnapshotDeleted(gemId: number);

    maybeNotifySortingLineSnapshotAdded(sortingLineSnapshot: SortingLineSnapshot, scope: NotificationScope);

    maybeNotifySortingLineSnapshotDeleted(gemId: number, scope: NotificationScope);

    notifyVacuumGripperSnapshotAdded(vacuumGripperSnapshot: VacuumGripperSnapshot);

    notifyVacuumGripperSnapshotDeleted(gemId: number);

    maybeNotifyVacuumGripperSnapshotAdded(vacuumGripperSnapshot: VacuumGripperSnapshot, scope: NotificationScope);

    maybeNotifyVacuumGripperSnapshotDeleted(gemId: number, scope: NotificationScope);

    notifyConveyorBeltSnapshotAdded(conveyorBeltSnapshot: ConveyorBeltSnapshot);

    notifyConveyorBeltSnapshotDeleted(gemId: number);

    maybeNotifyConveyorBeltSnapshotAdded(conveyorBeltSnapshot: ConveyorBeltSnapshot, scope: NotificationScope);

    maybeNotifyConveyorBeltSnapshotDeleted(gemId: number, scope: NotificationScope);

    notifyMultiProcessingSnapshotAdded(multiProcessingSnapshot: MultiProcessingSnapshot);

    notifyMultiProcessingSnapshotDeleted(gemId: number);

    maybeNotifyMultiProcessingSnapshotAdded(multiProcessingSnapshot: MultiProcessingSnapshot, scope: NotificationScope);

    maybeNotifyMultiProcessingSnapshotDeleted(gemId: number, scope: NotificationScope);

    notifyHighBaySnapshotAdded(highBaySnapshot: HighBaySnapshot);

    notifyHighBaySnapshotDeleted(gemId: number);

    maybeNotifyHighBaySnapshotAdded(highBaySnapshot: HighBaySnapshot, scope: NotificationScope);

    maybeNotifyHighBaySnapshotDeleted(gemId: number, scope: NotificationScope);

    notifyActivitySampleAdded(activitySample: ActivitySample);

    notifyActivitySampleDeleted(gemId: number);

    maybeNotifyActivitySampleAdded(activitySample: ActivitySample, scope: NotificationScope);

    maybeNotifyActivitySampleDeleted(gemId: number, scope: NotificationScope);

    notifySimulationRunAdded(simulationRun: SimulationRun);

    notifySimulationRunDeleted(gemId: number);

    maybeNotifySimulationRunAdded(simulationRun: SimulationRun, scope: NotificationScope);

    maybeNotifySimulationRunDeleted(gemId: number, scope: NotificationScope);

    notifySimulationParametersAdded(simulationParameters: SimulationParameters);

    notifySimulationParametersDeleted(gemId: number);

    maybeNotifySimulationParametersAdded(simulationParameters: SimulationParameters, scope: NotificationScope);

    maybeNotifySimulationParametersDeleted(gemId: number, scope: NotificationScope);

    notifyMachineResultAdded(machineResult: MachineResult);

    notifyMachineResultDeleted(gemId: number);

    maybeNotifyMachineResultAdded(machineResult: MachineResult, scope: NotificationScope);

    maybeNotifyMachineResultDeleted(gemId: number, scope: NotificationScope);

    notifySimPackageAdded(simPackage: SimPackage);

    notifySimPackageDeleted(gemId: number);

    maybeNotifySimPackageAdded(simPackage: SimPackage, scope: NotificationScope);

    maybeNotifySimPackageDeleted(gemId: number, scope: NotificationScope);

    notifySimulatedTwinAdded(simulatedTwin: SimulatedTwin);

    notifySimulatedTwinDeleted(gemId: number);

    maybeNotifySimulatedTwinAdded(simulatedTwin: SimulatedTwin, scope: NotificationScope);

    maybeNotifySimulatedTwinDeleted(gemId: number, scope: NotificationScope);

    notifySimulatedActivitySampleAdded(simulatedActivitySample: SimulatedActivitySample);

    notifySimulatedActivitySampleDeleted(gemId: number);

    maybeNotifySimulatedActivitySampleAdded(simulatedActivitySample: SimulatedActivitySample, scope: NotificationScope);

    maybeNotifySimulatedActivitySampleDeleted(gemId: number, scope: NotificationScope);

    notifyOptimizationRequestAdded(optimizationRequest: OptimizationRequest);

    notifyOptimizationRequestDeleted(gemId: number);

    maybeNotifyOptimizationRequestAdded(optimizationRequest: OptimizationRequest, scope: NotificationScope);

    maybeNotifyOptimizationRequestDeleted(gemId: number, scope: NotificationScope);

    notifySuggestionAdded(suggestion: Suggestion);

    notifySuggestionDeleted(gemId: number);

    maybeNotifySuggestionAdded(suggestion: Suggestion, scope: NotificationScope);

    maybeNotifySuggestionDeleted(gemId: number, scope: NotificationScope);

    notifyOptimizationServiceAdded(optimizationService: OptimizationService);

    notifyOptimizationServiceDeleted(gemId: number);

    maybeNotifyOptimizationServiceAdded(optimizationService: OptimizationService, scope: NotificationScope);

    maybeNotifyOptimizationServiceDeleted(gemId: number, scope: NotificationScope);

    notifySimulationServiceAdded(simulationService: SimulationService);

    notifySimulationServiceDeleted(gemId: number);

    maybeNotifySimulationServiceAdded(simulationService: SimulationService, scope: NotificationScope);

    maybeNotifySimulationServiceDeleted(gemId: number, scope: NotificationScope);

    getScope(): NotificationScope;
}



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

