

import { ComponentObserverManager, GemIdentifiable } from "@umlp/commonj2ts";
  import { FtdtManager } from "ftdt/FtdtManager";

import { MachineDataAllObserver } from "ftdt/MachineDataAllObserver";
import { SortingLineDataAllObserver } from "ftdt/SortingLineDataAllObserver";
import { VacuumGripperDataAllObserver } from "ftdt/VacuumGripperDataAllObserver";
import { ConveyorBeltDataAllObserver } from "ftdt/ConveyorBeltDataAllObserver";
import { MultiProcessingDataAllObserver } from "ftdt/MultiProcessingDataAllObserver";
import { HighBayDataAllObserver } from "ftdt/HighBayDataAllObserver";
import { SortingLineTwinAllObserver } from "ftdt/SortingLineTwinAllObserver";
import { VacuumGripperTwinAllObserver } from "ftdt/VacuumGripperTwinAllObserver";
import { ConveyorBeltTwinAllObserver } from "ftdt/ConveyorBeltTwinAllObserver";
import { MultiProcessingTwinAllObserver } from "ftdt/MultiProcessingTwinAllObserver";
import { HighBayTwinAllObserver } from "ftdt/HighBayTwinAllObserver";
import { SortingLineSnapshotAllObserver } from "ftdt/SortingLineSnapshotAllObserver";
import { VacuumGripperSnapshotAllObserver } from "ftdt/VacuumGripperSnapshotAllObserver";
import { ConveyorBeltSnapshotAllObserver } from "ftdt/ConveyorBeltSnapshotAllObserver";
import { MultiProcessingSnapshotAllObserver } from "ftdt/MultiProcessingSnapshotAllObserver";
import { HighBaySnapshotAllObserver } from "ftdt/HighBaySnapshotAllObserver";
import { ActivitySampleAllObserver } from "ftdt/ActivitySampleAllObserver";
import { SimulationRunAllObserver } from "ftdt/SimulationRunAllObserver";
import { SimulationParametersAllObserver } from "ftdt/SimulationParametersAllObserver";
import { MachineResultAllObserver } from "ftdt/MachineResultAllObserver";
import { SimPackageAllObserver } from "ftdt/SimPackageAllObserver";
import { SimulatedTwinAllObserver } from "ftdt/SimulatedTwinAllObserver";
import { SimulatedActivitySampleAllObserver } from "ftdt/SimulatedActivitySampleAllObserver";
import { OptimizationRequestAllObserver } from "ftdt/OptimizationRequestAllObserver";
import { SuggestionAllObserver } from "ftdt/SuggestionAllObserver";
import { OptimizationServiceAllObserver } from "ftdt/OptimizationServiceAllObserver";
import { SimulationServiceAllObserver } from "ftdt/SimulationServiceAllObserver";

export class FtdtComponentObserverManager extends ComponentObserverManager {

  public static init(): void {
    ComponentObserverManager.initMe(new FtdtComponentObserverManager());
  }

  // Domain-specific mapping from a type name to a function that create an AllObserver for that type
  private observerFactory: Map<string, ((update: () => void) => any)> = new Map;

  // Domain-specific mapping from a type name to a function that gets an object of that type
  private objectGetterFactory: Map<string, ((gemId: number) => Promise<GemIdentifiable>)> = new Map();

  constructor() {
    super();
    // AllObserver factory
    this.observerFactory.set("MachineData", (update) => new MachineDataAllObserver(update));
    this.observerFactory.set("SortingLineData", (update) => new SortingLineDataAllObserver(update));
    this.observerFactory.set("VacuumGripperData", (update) => new VacuumGripperDataAllObserver(update));
    this.observerFactory.set("ConveyorBeltData", (update) => new ConveyorBeltDataAllObserver(update));
    this.observerFactory.set("MultiProcessingData", (update) => new MultiProcessingDataAllObserver(update));
    this.observerFactory.set("HighBayData", (update) => new HighBayDataAllObserver(update));
    this.observerFactory.set("SortingLineTwin", (update) => new SortingLineTwinAllObserver(update));
    this.observerFactory.set("VacuumGripperTwin", (update) => new VacuumGripperTwinAllObserver(update));
    this.observerFactory.set("ConveyorBeltTwin", (update) => new ConveyorBeltTwinAllObserver(update));
    this.observerFactory.set("MultiProcessingTwin", (update) => new MultiProcessingTwinAllObserver(update));
    this.observerFactory.set("HighBayTwin", (update) => new HighBayTwinAllObserver(update));
    this.observerFactory.set("SortingLineSnapshot", (update) => new SortingLineSnapshotAllObserver(update));
    this.observerFactory.set("VacuumGripperSnapshot", (update) => new VacuumGripperSnapshotAllObserver(update));
    this.observerFactory.set("ConveyorBeltSnapshot", (update) => new ConveyorBeltSnapshotAllObserver(update));
    this.observerFactory.set("MultiProcessingSnapshot", (update) => new MultiProcessingSnapshotAllObserver(update));
    this.observerFactory.set("HighBaySnapshot", (update) => new HighBaySnapshotAllObserver(update));
    this.observerFactory.set("ActivitySample", (update) => new ActivitySampleAllObserver(update));
    this.observerFactory.set("SimulationRun", (update) => new SimulationRunAllObserver(update));
    this.observerFactory.set("SimulationParameters", (update) => new SimulationParametersAllObserver(update));
    this.observerFactory.set("MachineResult", (update) => new MachineResultAllObserver(update));
    this.observerFactory.set("SimPackage", (update) => new SimPackageAllObserver(update));
    this.observerFactory.set("SimulatedTwin", (update) => new SimulatedTwinAllObserver(update));
    this.observerFactory.set("SimulatedActivitySample", (update) => new SimulatedActivitySampleAllObserver(update));
    this.observerFactory.set("OptimizationRequest", (update) => new OptimizationRequestAllObserver(update));
    this.observerFactory.set("Suggestion", (update) => new SuggestionAllObserver(update));
    this.observerFactory.set("OptimizationService", (update) => new OptimizationServiceAllObserver(update));
    this.observerFactory.set("SimulationService", (update) => new SimulationServiceAllObserver(update));
    // domain object getter factory
    this.objectGetterFactory.set("MachineData", (gemId) => Promise.resolve(FtdtManager.machineDataOpt(gemId)));
    this.objectGetterFactory.set("SortingLineData", (gemId) => Promise.resolve(FtdtManager.sortingLineDataOpt(gemId)));
    this.objectGetterFactory.set("VacuumGripperData", (gemId) => Promise.resolve(FtdtManager.vacuumGripperDataOpt(gemId)));
    this.objectGetterFactory.set("ConveyorBeltData", (gemId) => Promise.resolve(FtdtManager.conveyorBeltDataOpt(gemId)));
    this.objectGetterFactory.set("MultiProcessingData", (gemId) => Promise.resolve(FtdtManager.multiProcessingDataOpt(gemId)));
    this.objectGetterFactory.set("HighBayData", (gemId) => Promise.resolve(FtdtManager.highBayDataOpt(gemId)));
    this.objectGetterFactory.set("SortingLineTwin", (gemId) => Promise.resolve(FtdtManager.sortingLineTwinOpt(gemId)));
    this.objectGetterFactory.set("VacuumGripperTwin", (gemId) => Promise.resolve(FtdtManager.vacuumGripperTwinOpt(gemId)));
    this.objectGetterFactory.set("ConveyorBeltTwin", (gemId) => Promise.resolve(FtdtManager.conveyorBeltTwinOpt(gemId)));
    this.objectGetterFactory.set("MultiProcessingTwin", (gemId) => Promise.resolve(FtdtManager.multiProcessingTwinOpt(gemId)));
    this.objectGetterFactory.set("HighBayTwin", (gemId) => Promise.resolve(FtdtManager.highBayTwinOpt(gemId)));
    this.objectGetterFactory.set("SortingLineSnapshot", (gemId) => Promise.resolve(FtdtManager.sortingLineSnapshotOpt(gemId)));
    this.objectGetterFactory.set("VacuumGripperSnapshot", (gemId) => Promise.resolve(FtdtManager.vacuumGripperSnapshotOpt(gemId)));
    this.objectGetterFactory.set("ConveyorBeltSnapshot", (gemId) => Promise.resolve(FtdtManager.conveyorBeltSnapshotOpt(gemId)));
    this.objectGetterFactory.set("MultiProcessingSnapshot", (gemId) => Promise.resolve(FtdtManager.multiProcessingSnapshotOpt(gemId)));
    this.objectGetterFactory.set("HighBaySnapshot", (gemId) => Promise.resolve(FtdtManager.highBaySnapshotOpt(gemId)));
    this.objectGetterFactory.set("ActivitySample", (gemId) => Promise.resolve(FtdtManager.activitySampleOpt(gemId)));
    this.objectGetterFactory.set("SimulationRun", (gemId) => Promise.resolve(FtdtManager.simulationRunOpt(gemId)));
    this.objectGetterFactory.set("SimulationParameters", (gemId) => Promise.resolve(FtdtManager.simulationParametersOpt(gemId)));
    this.objectGetterFactory.set("MachineResult", (gemId) => Promise.resolve(FtdtManager.machineResultOpt(gemId)));
    this.objectGetterFactory.set("SimPackage", (gemId) => Promise.resolve(FtdtManager.simPackageOpt(gemId)));
    this.objectGetterFactory.set("SimulatedTwin", (gemId) => Promise.resolve(FtdtManager.simulatedTwinOpt(gemId)));
    this.objectGetterFactory.set("SimulatedActivitySample", (gemId) => Promise.resolve(FtdtManager.simulatedActivitySampleOpt(gemId)));
    this.objectGetterFactory.set("OptimizationRequest", (gemId) => Promise.resolve(FtdtManager.optimizationRequestOpt(gemId)));
    this.objectGetterFactory.set("Suggestion", (gemId) => Promise.resolve(FtdtManager.suggestionOpt(gemId)));
    this.objectGetterFactory.set("OptimizationService", (gemId) => Promise.resolve(FtdtManager.optimizationServiceOpt(gemId)));
    this.objectGetterFactory.set("SimulationService", (gemId) => Promise.resolve(FtdtManager.simulationServiceOpt(gemId)));
  }

  protected getObserverFactory(): Map<string, ((update: () => void) => any)> {
    return this.observerFactory;
  }

  protected getObjectGetterFactory(): Map<string, ((gemId: number) => Promise<GemIdentifiable>)> {
    return this.objectGetterFactory;
  }
}
