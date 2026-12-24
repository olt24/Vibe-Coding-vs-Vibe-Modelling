

import { ComponentObserverManager, GemIdentifiable } from "@umlp/commonj2ts";
  import { DtpsManager } from "dtps/DtpsManager";

import { GlobalStatsAllObserver } from "dtps/GlobalStatsAllObserver";
import { MonitoringMachineAllObserver } from "dtps/MonitoringMachineAllObserver";
import { MonitoringSortingLineAllObserver } from "dtps/MonitoringSortingLineAllObserver";
import { MonitoringVacuumGripperAllObserver } from "dtps/MonitoringVacuumGripperAllObserver";
import { MonitoringConveyorBeltAllObserver } from "dtps/MonitoringConveyorBeltAllObserver";
import { MonitoringMultiProcessingAllObserver } from "dtps/MonitoringMultiProcessingAllObserver";
import { MonitoringHighBayAllObserver } from "dtps/MonitoringHighBayAllObserver";
import { SimulationAllObserver } from "dtps/SimulationAllObserver";
import { SimConfigAllObserver } from "dtps/SimConfigAllObserver";
import { SimMachineAllObserver } from "dtps/SimMachineAllObserver";
import { SimSortingLineAllObserver } from "dtps/SimSortingLineAllObserver";
import { SimVacuumGripperAllObserver } from "dtps/SimVacuumGripperAllObserver";
import { SimConveyorBeltAllObserver } from "dtps/SimConveyorBeltAllObserver";
import { SimMultiProcessingAllObserver } from "dtps/SimMultiProcessingAllObserver";
import { SimHighBayAllObserver } from "dtps/SimHighBayAllObserver";
import { SimMachineResultAllObserver } from "dtps/SimMachineResultAllObserver";
import { SimulationServiceAllObserver } from "dtps/SimulationServiceAllObserver";
import { ScheduleAllObserver } from "dtps/ScheduleAllObserver";
import { SchedulingServiceAllObserver } from "dtps/SchedulingServiceAllObserver";

export class DtpsComponentObserverManager extends ComponentObserverManager {

  public static init(): void {
    ComponentObserverManager.initMe(new DtpsComponentObserverManager());
  }

  // Domain-specific mapping from a type name to a function that create an AllObserver for that type
  private observerFactory: Map<string, ((update: () => void) => any)> = new Map;

  // Domain-specific mapping from a type name to a function that gets an object of that type
  private objectGetterFactory: Map<string, ((gemId: number) => Promise<GemIdentifiable>)> = new Map();

  constructor() {
    super();
    // AllObserver factory
    this.observerFactory.set("GlobalStats", (update) => new GlobalStatsAllObserver(update));
    this.observerFactory.set("MonitoringMachine", (update) => new MonitoringMachineAllObserver(update));
    this.observerFactory.set("MonitoringSortingLine", (update) => new MonitoringSortingLineAllObserver(update));
    this.observerFactory.set("MonitoringVacuumGripper", (update) => new MonitoringVacuumGripperAllObserver(update));
    this.observerFactory.set("MonitoringConveyorBelt", (update) => new MonitoringConveyorBeltAllObserver(update));
    this.observerFactory.set("MonitoringMultiProcessing", (update) => new MonitoringMultiProcessingAllObserver(update));
    this.observerFactory.set("MonitoringHighBay", (update) => new MonitoringHighBayAllObserver(update));
    this.observerFactory.set("Simulation", (update) => new SimulationAllObserver(update));
    this.observerFactory.set("SimConfig", (update) => new SimConfigAllObserver(update));
    this.observerFactory.set("SimMachine", (update) => new SimMachineAllObserver(update));
    this.observerFactory.set("SimSortingLine", (update) => new SimSortingLineAllObserver(update));
    this.observerFactory.set("SimVacuumGripper", (update) => new SimVacuumGripperAllObserver(update));
    this.observerFactory.set("SimConveyorBelt", (update) => new SimConveyorBeltAllObserver(update));
    this.observerFactory.set("SimMultiProcessing", (update) => new SimMultiProcessingAllObserver(update));
    this.observerFactory.set("SimHighBay", (update) => new SimHighBayAllObserver(update));
    this.observerFactory.set("SimMachineResult", (update) => new SimMachineResultAllObserver(update));
    this.observerFactory.set("SimulationService", (update) => new SimulationServiceAllObserver(update));
    this.observerFactory.set("Schedule", (update) => new ScheduleAllObserver(update));
    this.observerFactory.set("SchedulingService", (update) => new SchedulingServiceAllObserver(update));
    // domain object getter factory
    this.objectGetterFactory.set("GlobalStats", (gemId) => Promise.resolve(DtpsManager.globalStatsOpt(gemId)));
    this.objectGetterFactory.set("MonitoringMachine", (gemId) => Promise.resolve(DtpsManager.monitoringMachineOpt(gemId)));
    this.objectGetterFactory.set("MonitoringSortingLine", (gemId) => Promise.resolve(DtpsManager.monitoringSortingLineOpt(gemId)));
    this.objectGetterFactory.set("MonitoringVacuumGripper", (gemId) => Promise.resolve(DtpsManager.monitoringVacuumGripperOpt(gemId)));
    this.objectGetterFactory.set("MonitoringConveyorBelt", (gemId) => Promise.resolve(DtpsManager.monitoringConveyorBeltOpt(gemId)));
    this.objectGetterFactory.set("MonitoringMultiProcessing", (gemId) => Promise.resolve(DtpsManager.monitoringMultiProcessingOpt(gemId)));
    this.objectGetterFactory.set("MonitoringHighBay", (gemId) => Promise.resolve(DtpsManager.monitoringHighBayOpt(gemId)));
    this.objectGetterFactory.set("Simulation", (gemId) => Promise.resolve(DtpsManager.simulationOpt(gemId)));
    this.objectGetterFactory.set("SimConfig", (gemId) => Promise.resolve(DtpsManager.simConfigOpt(gemId)));
    this.objectGetterFactory.set("SimMachine", (gemId) => Promise.resolve(DtpsManager.simMachineOpt(gemId)));
    this.objectGetterFactory.set("SimSortingLine", (gemId) => Promise.resolve(DtpsManager.simSortingLineOpt(gemId)));
    this.objectGetterFactory.set("SimVacuumGripper", (gemId) => Promise.resolve(DtpsManager.simVacuumGripperOpt(gemId)));
    this.objectGetterFactory.set("SimConveyorBelt", (gemId) => Promise.resolve(DtpsManager.simConveyorBeltOpt(gemId)));
    this.objectGetterFactory.set("SimMultiProcessing", (gemId) => Promise.resolve(DtpsManager.simMultiProcessingOpt(gemId)));
    this.objectGetterFactory.set("SimHighBay", (gemId) => Promise.resolve(DtpsManager.simHighBayOpt(gemId)));
    this.objectGetterFactory.set("SimMachineResult", (gemId) => Promise.resolve(DtpsManager.simMachineResultOpt(gemId)));
    this.objectGetterFactory.set("SimulationService", (gemId) => Promise.resolve(DtpsManager.simulationServiceOpt(gemId)));
    this.objectGetterFactory.set("Schedule", (gemId) => Promise.resolve(DtpsManager.scheduleOpt(gemId)));
    this.objectGetterFactory.set("SchedulingService", (gemId) => Promise.resolve(DtpsManager.schedulingServiceOpt(gemId)));
  }

  protected getObserverFactory(): Map<string, ((update: () => void) => any)> {
    return this.observerFactory;
  }

  protected getObjectGetterFactory(): Map<string, ((gemId: number) => Promise<GemIdentifiable>)> {
    return this.objectGetterFactory;
  }
}
