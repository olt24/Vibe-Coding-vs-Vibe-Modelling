/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { AggregatedCommandDeSer } from '@umlp/commonj2ts';

export class DtpsCommandDeSer extends AggregatedCommandDeSer {
    public constructor() {
        super();
        /* put */this.deSerMap.set("dtps.commands.GetFreeGemIdRequest", new GetFreeGemIdRequestDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_create", new GlobalStats_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_create", new MonitoringSortingLine_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_create", new MonitoringVacuumGripper_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_create", new MonitoringConveyorBelt_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_create", new MonitoringMultiProcessing_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_create", new MonitoringHighBay_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_create", new Simulation_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_create", new SimConfig_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_create", new SimSortingLine_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_create", new SimVacuumGripper_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_create", new SimConveyorBelt_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_create", new SimMultiProcessing_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_create", new SimHighBay_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_create", new SimMachineResult_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_create", new Schedule_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SchedulingService_create", new SchedulingService_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimulationService_create", new SimulationService_createDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_delete", new GlobalStats_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_delete", new MonitoringSortingLine_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_delete", new MonitoringVacuumGripper_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_delete", new MonitoringConveyorBelt_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_delete", new MonitoringMultiProcessing_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_delete", new MonitoringHighBay_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_delete", new Simulation_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_delete", new SimConfig_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_delete", new SimSortingLine_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_delete", new SimVacuumGripper_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_delete", new SimConveyorBelt_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_delete", new SimMultiProcessing_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_delete", new SimHighBay_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_delete", new SimMachineResult_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_delete", new Schedule_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SchedulingService_delete", new SchedulingService_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimulationService_delete", new SimulationService_deleteDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_get", new GlobalStats_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMachine_get", new MonitoringMachine_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_get", new MonitoringSortingLine_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_get", new MonitoringVacuumGripper_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_get", new MonitoringConveyorBelt_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_get", new MonitoringMultiProcessing_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_get", new MonitoringHighBay_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_get", new Simulation_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_get", new SimConfig_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachine_get", new SimMachine_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_get", new SimSortingLine_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_get", new SimVacuumGripper_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_get", new SimConveyorBelt_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_get", new SimMultiProcessing_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_get", new SimHighBay_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_get", new SimMachineResult_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_get", new Schedule_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SchedulingService_get", new SchedulingService_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimulationService_get", new SimulationService_getDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllGlobalStatsWithIDs", new LoadAllGlobalStatsWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringMachineWithIDs", new LoadAllMonitoringMachineWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringSortingLineWithIDs", new LoadAllMonitoringSortingLineWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringVacuumGripperWithIDs", new LoadAllMonitoringVacuumGripperWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringConveyorBeltWithIDs", new LoadAllMonitoringConveyorBeltWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringMultiProcessingWithIDs", new LoadAllMonitoringMultiProcessingWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllMonitoringHighBayWithIDs", new LoadAllMonitoringHighBayWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimulationWithIDs", new LoadAllSimulationWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimConfigWithIDs", new LoadAllSimConfigWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimMachineWithIDs", new LoadAllSimMachineWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimSortingLineWithIDs", new LoadAllSimSortingLineWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimVacuumGripperWithIDs", new LoadAllSimVacuumGripperWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimConveyorBeltWithIDs", new LoadAllSimConveyorBeltWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimMultiProcessingWithIDs", new LoadAllSimMultiProcessingWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimHighBayWithIDs", new LoadAllSimHighBayWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimMachineResultWithIDs", new LoadAllSimMachineResultWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllScheduleWithIDs", new LoadAllScheduleWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSchedulingServiceWithIDs", new LoadAllSchedulingServiceWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.LoadAllSimulationServiceWithIDs", new LoadAllSimulationServiceWithIDsDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_setHealthScore", new GlobalStats_setHealthScoreDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_setTotalCo2Emissions", new GlobalStats_setTotalCo2EmissionsDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_setTotalEnergyConsumption", new GlobalStats_setTotalEnergyConsumptionDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setConveyorRunning", new MonitoringSortingLine_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setCompressorRunning", new MonitoringSortingLine_setCompressorRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setActRedEjector", new MonitoringSortingLine_setActRedEjectorDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setName", new MonitoringSortingLine_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setDisplayName", new MonitoringSortingLine_setDisplayNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setMqttTopic", new MonitoringSortingLine_setMqttTopicDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setState", new MonitoringSortingLine_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setTemperature", new MonitoringSortingLine_setTemperatureDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setRpm", new MonitoringSortingLine_setRpmDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setCo2PerEvent", new MonitoringSortingLine_setCo2PerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setElectricityKwhPerEvent", new MonitoringSortingLine_setElectricityKwhPerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setLastMaintenance", new MonitoringSortingLine_setLastMaintenanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setMaintenanceDue", new MonitoringSortingLine_setMaintenanceDueDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setRegistrationIndex", new MonitoringSortingLine_setRegistrationIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_setLineIndex", new MonitoringSortingLine_setLineIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActVerticalUp", new MonitoringVacuumGripper_setActVerticalUpDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActVerticalDown", new MonitoringVacuumGripper_setActVerticalDownDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActRotRight", new MonitoringVacuumGripper_setActRotRightDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActRotLeft", new MonitoringVacuumGripper_setActRotLeftDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActArmOut", new MonitoringVacuumGripper_setActArmOutDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setActArmIn", new MonitoringVacuumGripper_setActArmInDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setCompressorOn", new MonitoringVacuumGripper_setCompressorOnDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setValve", new MonitoringVacuumGripper_setValveDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setRotation", new MonitoringVacuumGripper_setRotationDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setHeight", new MonitoringVacuumGripper_setHeightDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setForward", new MonitoringVacuumGripper_setForwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setName", new MonitoringVacuumGripper_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setDisplayName", new MonitoringVacuumGripper_setDisplayNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setMqttTopic", new MonitoringVacuumGripper_setMqttTopicDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setState", new MonitoringVacuumGripper_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setTemperature", new MonitoringVacuumGripper_setTemperatureDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setRpm", new MonitoringVacuumGripper_setRpmDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setCo2PerEvent", new MonitoringVacuumGripper_setCo2PerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setElectricityKwhPerEvent", new MonitoringVacuumGripper_setElectricityKwhPerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setLastMaintenance", new MonitoringVacuumGripper_setLastMaintenanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setMaintenanceDue", new MonitoringVacuumGripper_setMaintenanceDueDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setRegistrationIndex", new MonitoringVacuumGripper_setRegistrationIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_setLineIndex", new MonitoringVacuumGripper_setLineIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setForward", new MonitoringConveyorBelt_setForwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setConveyorRunning", new MonitoringConveyorBelt_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setName", new MonitoringConveyorBelt_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setDisplayName", new MonitoringConveyorBelt_setDisplayNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setMqttTopic", new MonitoringConveyorBelt_setMqttTopicDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setState", new MonitoringConveyorBelt_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setTemperature", new MonitoringConveyorBelt_setTemperatureDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setRpm", new MonitoringConveyorBelt_setRpmDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setCo2PerEvent", new MonitoringConveyorBelt_setCo2PerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setElectricityKwhPerEvent", new MonitoringConveyorBelt_setElectricityKwhPerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setLastMaintenance", new MonitoringConveyorBelt_setLastMaintenanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setMaintenanceDue", new MonitoringConveyorBelt_setMaintenanceDueDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setRegistrationIndex", new MonitoringConveyorBelt_setRegistrationIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_setLineIndex", new MonitoringConveyorBelt_setLineIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setConveyorRunning", new MonitoringMultiProcessing_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setActOvenInward", new MonitoringMultiProcessing_setActOvenInwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setSensOven", new MonitoringMultiProcessing_setSensOvenDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setOvenLight", new MonitoringMultiProcessing_setOvenLightDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setActGripperToOven", new MonitoringMultiProcessing_setActGripperToOvenDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setSensTurntablePosVacuum", new MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setActRotClockwise", new MonitoringMultiProcessing_setActRotClockwiseDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setSensTurntablePosSaw", new MonitoringMultiProcessing_setSensTurntablePosSawDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setActSaw", new MonitoringMultiProcessing_setActSawDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setConveyorForward", new MonitoringMultiProcessing_setConveyorForwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setCompressor", new MonitoringMultiProcessing_setCompressorDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setName", new MonitoringMultiProcessing_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setDisplayName", new MonitoringMultiProcessing_setDisplayNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setMqttTopic", new MonitoringMultiProcessing_setMqttTopicDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setState", new MonitoringMultiProcessing_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setTemperature", new MonitoringMultiProcessing_setTemperatureDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setRpm", new MonitoringMultiProcessing_setRpmDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setCo2PerEvent", new MonitoringMultiProcessing_setCo2PerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setElectricityKwhPerEvent", new MonitoringMultiProcessing_setElectricityKwhPerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setLastMaintenance", new MonitoringMultiProcessing_setLastMaintenanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setMaintenanceDue", new MonitoringMultiProcessing_setMaintenanceDueDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setRegistrationIndex", new MonitoringMultiProcessing_setRegistrationIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_setLineIndex", new MonitoringMultiProcessing_setLineIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setActDown", new MonitoringHighBay_setActDownDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setActUp", new MonitoringHighBay_setActUpDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setActCantileverForward", new MonitoringHighBay_setActCantileverForwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setActCantileverBackward", new MonitoringHighBay_setActCantileverBackwardDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setName", new MonitoringHighBay_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setDisplayName", new MonitoringHighBay_setDisplayNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setMqttTopic", new MonitoringHighBay_setMqttTopicDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setState", new MonitoringHighBay_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setTemperature", new MonitoringHighBay_setTemperatureDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setRpm", new MonitoringHighBay_setRpmDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setCo2PerEvent", new MonitoringHighBay_setCo2PerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setElectricityKwhPerEvent", new MonitoringHighBay_setElectricityKwhPerEventDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setLastMaintenance", new MonitoringHighBay_setLastMaintenanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setMaintenanceDue", new MonitoringHighBay_setMaintenanceDueDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setRegistrationIndex", new MonitoringHighBay_setRegistrationIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_setLineIndex", new MonitoringHighBay_setLineIndexDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setSimulationId", new Simulation_setSimulationIdDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setName", new Simulation_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setState", new Simulation_setStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setFailureReason", new Simulation_setFailureReasonDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setFullSimulation", new Simulation_setFullSimulationDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setMachineKeys", new Simulation_setMachineKeysDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setStartTime", new Simulation_setStartTimeDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setDuration", new Simulation_setDurationDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setTotalConsumption", new Simulation_setTotalConsumptionDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setAvgConsumption", new Simulation_setAvgConsumptionDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setCountMachines", new Simulation_setCountMachinesDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_setConfig", new Simulation_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setSpeedModifier", new SimConfig_setSpeedModifierDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setErrorChance", new SimConfig_setErrorChanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setNonRecoverableErrorChance", new SimConfig_setNonRecoverableErrorChanceDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setMaxRetriesPerPackage", new SimConfig_setMaxRetriesPerPackageDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setErrorRecoveryTimeMs", new SimConfig_setErrorRecoveryTimeMsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setRandomSeed", new SimConfig_setRandomSeedDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setRedPackagesCount", new SimConfig_setRedPackagesCountDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setBluePackagesCount", new SimConfig_setBluePackagesCountDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setPackageOrder", new SimConfig_setPackageOrderDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setVerboseLog", new SimConfig_setVerboseLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_setProcessName", new SimConfig_setProcessNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setName", new SimSortingLine_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setCurrentState", new SimSortingLine_setCurrentStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setRunning", new SimSortingLine_setRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setActionLog", new SimSortingLine_setActionLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setConfig", new SimSortingLine_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_setResult", new SimSortingLine_setResultDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setItemGrabbed", new SimVacuumGripper_setItemGrabbedDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setName", new SimVacuumGripper_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setCurrentState", new SimVacuumGripper_setCurrentStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setRunning", new SimVacuumGripper_setRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setActionLog", new SimVacuumGripper_setActionLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setConfig", new SimVacuumGripper_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_setResult", new SimVacuumGripper_setResultDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setName", new SimConveyorBelt_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setCurrentState", new SimConveyorBelt_setCurrentStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setRunning", new SimConveyorBelt_setRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setActionLog", new SimConveyorBelt_setActionLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setConfig", new SimConveyorBelt_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_setResult", new SimConveyorBelt_setResultDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setOvenLight", new SimMultiProcessing_setOvenLightDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setItemInOven", new SimMultiProcessing_setItemInOvenDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setSawRunning", new SimMultiProcessing_setSawRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setTurntablePosition", new SimMultiProcessing_setTurntablePositionDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setName", new SimMultiProcessing_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setCurrentState", new SimMultiProcessing_setCurrentStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setRunning", new SimMultiProcessing_setRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setActionLog", new SimMultiProcessing_setActionLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setConfig", new SimMultiProcessing_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_setResult", new SimMultiProcessing_setResultDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setItemOnCantilever", new SimHighBay_setItemOnCantileverDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setCranePosition", new SimHighBay_setCranePositionDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setStoredItems", new SimHighBay_setStoredItemsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setName", new SimHighBay_setNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setCurrentState", new SimHighBay_setCurrentStateDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setRunning", new SimHighBay_setRunningDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setActionLog", new SimHighBay_setActionLogDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setConfig", new SimHighBay_setConfigDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_setResult", new SimHighBay_setResultDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setSimMachineResultId", new SimMachineResult_setSimMachineResultIdDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setMachineName", new SimMachineResult_setMachineNameDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setProcessedPackagesCount", new SimMachineResult_setProcessedPackagesCountDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setErrorCount", new SimMachineResult_setErrorCountDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setDowntimeMs", new SimMachineResult_setDowntimeMsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setSimulatedDurationMs", new SimMachineResult_setSimulatedDurationMsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setRealDurationMs", new SimMachineResult_setRealDurationMsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setDuration", new SimMachineResult_setDurationDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setConsumption", new SimMachineResult_setConsumptionDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_setThroughput", new SimMachineResult_setThroughputDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setDescription", new Schedule_setDescriptionDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setMachine", new Schedule_setMachineDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setDuration", new Schedule_setDurationDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setDurationUnit", new Schedule_setDurationUnitDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setRepeatEvery", new Schedule_setRepeatEveryDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setRepeatUnit", new Schedule_setRepeatUnitDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setStartTime", new Schedule_setStartTimeDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setExactTimeSpecified", new Schedule_setExactTimeSpecifiedDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_setApplyToMonitoring", new Schedule_setApplyToMonitoringDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_addSlots", new Simulation_addSlotsDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_removeSlots", new Simulation_removeSlotsDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_get_filtered", new GlobalStats_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMachine_get_filtered", new MonitoringMachine_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_get_filtered", new MonitoringSortingLine_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_get_filtered", new MonitoringVacuumGripper_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_get_filtered", new MonitoringConveyorBelt_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_get_filtered", new MonitoringMultiProcessing_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_get_filtered", new MonitoringHighBay_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_get_filtered", new Simulation_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_get_filtered", new SimConfig_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachine_get_filtered", new SimMachine_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_get_filtered", new SimSortingLine_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_get_filtered", new SimVacuumGripper_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_get_filtered", new SimConveyorBelt_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_get_filtered", new SimMultiProcessing_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_get_filtered", new SimHighBay_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_get_filtered", new SimMachineResult_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_get_filtered", new Schedule_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SchedulingService_get_filtered", new SchedulingService_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimulationService_get_filtered", new SimulationService_get_filteredDeSer());
        /* put */this.deSerMap.set("dtps.commands.GlobalStats_subscribeManagerEvents", new GlobalStats_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMachine_subscribeManagerEvents", new MonitoringMachine_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringSortingLine_subscribeManagerEvents", new MonitoringSortingLine_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringVacuumGripper_subscribeManagerEvents", new MonitoringVacuumGripper_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringConveyorBelt_subscribeManagerEvents", new MonitoringConveyorBelt_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringMultiProcessing_subscribeManagerEvents", new MonitoringMultiProcessing_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.MonitoringHighBay_subscribeManagerEvents", new MonitoringHighBay_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.Simulation_subscribeManagerEvents", new Simulation_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConfig_subscribeManagerEvents", new SimConfig_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachine_subscribeManagerEvents", new SimMachine_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimSortingLine_subscribeManagerEvents", new SimSortingLine_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimVacuumGripper_subscribeManagerEvents", new SimVacuumGripper_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimConveyorBelt_subscribeManagerEvents", new SimConveyorBelt_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMultiProcessing_subscribeManagerEvents", new SimMultiProcessing_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimHighBay_subscribeManagerEvents", new SimHighBay_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimMachineResult_subscribeManagerEvents", new SimMachineResult_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.Schedule_subscribeManagerEvents", new Schedule_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SchedulingService_subscribeManagerEvents", new SchedulingService_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.SimulationService_subscribeManagerEvents", new SimulationService_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("dtps.commands.CreateSchedule", new CreateScheduleDeSer());
        /* put */this.deSerMap.set("dtps.commands.SaveSchedule", new SaveScheduleDeSer());
        /* put */this.deSerMap.set("dtps.commands.DeleteSchedule", new DeleteScheduleDeSer());
        /* put */this.deSerMap.set("dtps.commands.StartSimulation", new StartSimulationDeSer());
        /* put */this.deSerMap.set("dtps.commands.StopSimulation", new StopSimulationDeSer());
        /* put */this.deSerMap.set("dtps.commands.RestartSimulation", new RestartSimulationDeSer());
    }
}
DtpsCommandDeSer["__class"] = "dtps.DtpsCommandDeSer";




import { RestartSimulationDeSer } from 'dtps/commands/RestartSimulationDeSer';


import { StopSimulationDeSer } from 'dtps/commands/StopSimulationDeSer';


import { StartSimulationDeSer } from 'dtps/commands/StartSimulationDeSer';


import { DeleteScheduleDeSer } from 'dtps/commands/DeleteScheduleDeSer';


import { SaveScheduleDeSer } from 'dtps/commands/SaveScheduleDeSer';


import { CreateScheduleDeSer } from 'dtps/commands/CreateScheduleDeSer';


import { SimulationService_subscribeManagerEventsDeSer } from 'dtps/commands/SimulationService_subscribeManagerEventsDeSer';


import { SchedulingService_subscribeManagerEventsDeSer } from 'dtps/commands/SchedulingService_subscribeManagerEventsDeSer';


import { Schedule_subscribeManagerEventsDeSer } from 'dtps/commands/Schedule_subscribeManagerEventsDeSer';


import { SimMachineResult_subscribeManagerEventsDeSer } from 'dtps/commands/SimMachineResult_subscribeManagerEventsDeSer';


import { SimHighBay_subscribeManagerEventsDeSer } from 'dtps/commands/SimHighBay_subscribeManagerEventsDeSer';


import { SimMultiProcessing_subscribeManagerEventsDeSer } from 'dtps/commands/SimMultiProcessing_subscribeManagerEventsDeSer';


import { SimConveyorBelt_subscribeManagerEventsDeSer } from 'dtps/commands/SimConveyorBelt_subscribeManagerEventsDeSer';


import { SimVacuumGripper_subscribeManagerEventsDeSer } from 'dtps/commands/SimVacuumGripper_subscribeManagerEventsDeSer';


import { SimSortingLine_subscribeManagerEventsDeSer } from 'dtps/commands/SimSortingLine_subscribeManagerEventsDeSer';


import { SimMachine_subscribeManagerEventsDeSer } from 'dtps/commands/SimMachine_subscribeManagerEventsDeSer';


import { SimConfig_subscribeManagerEventsDeSer } from 'dtps/commands/SimConfig_subscribeManagerEventsDeSer';


import { Simulation_subscribeManagerEventsDeSer } from 'dtps/commands/Simulation_subscribeManagerEventsDeSer';


import { MonitoringHighBay_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringHighBay_subscribeManagerEventsDeSer';


import { MonitoringMultiProcessing_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringMultiProcessing_subscribeManagerEventsDeSer';


import { MonitoringConveyorBelt_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringConveyorBelt_subscribeManagerEventsDeSer';


import { MonitoringVacuumGripper_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringVacuumGripper_subscribeManagerEventsDeSer';


import { MonitoringSortingLine_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringSortingLine_subscribeManagerEventsDeSer';


import { MonitoringMachine_subscribeManagerEventsDeSer } from 'dtps/commands/MonitoringMachine_subscribeManagerEventsDeSer';


import { GlobalStats_subscribeManagerEventsDeSer } from 'dtps/commands/GlobalStats_subscribeManagerEventsDeSer';


import { SimulationService_get_filteredDeSer } from 'dtps/commands/SimulationService_get_filteredDeSer';


import { SchedulingService_get_filteredDeSer } from 'dtps/commands/SchedulingService_get_filteredDeSer';


import { Schedule_get_filteredDeSer } from 'dtps/commands/Schedule_get_filteredDeSer';


import { SimMachineResult_get_filteredDeSer } from 'dtps/commands/SimMachineResult_get_filteredDeSer';


import { SimHighBay_get_filteredDeSer } from 'dtps/commands/SimHighBay_get_filteredDeSer';


import { SimMultiProcessing_get_filteredDeSer } from 'dtps/commands/SimMultiProcessing_get_filteredDeSer';


import { SimConveyorBelt_get_filteredDeSer } from 'dtps/commands/SimConveyorBelt_get_filteredDeSer';


import { SimVacuumGripper_get_filteredDeSer } from 'dtps/commands/SimVacuumGripper_get_filteredDeSer';


import { SimSortingLine_get_filteredDeSer } from 'dtps/commands/SimSortingLine_get_filteredDeSer';


import { SimMachine_get_filteredDeSer } from 'dtps/commands/SimMachine_get_filteredDeSer';


import { SimConfig_get_filteredDeSer } from 'dtps/commands/SimConfig_get_filteredDeSer';


import { Simulation_get_filteredDeSer } from 'dtps/commands/Simulation_get_filteredDeSer';


import { MonitoringHighBay_get_filteredDeSer } from 'dtps/commands/MonitoringHighBay_get_filteredDeSer';


import { MonitoringMultiProcessing_get_filteredDeSer } from 'dtps/commands/MonitoringMultiProcessing_get_filteredDeSer';


import { MonitoringConveyorBelt_get_filteredDeSer } from 'dtps/commands/MonitoringConveyorBelt_get_filteredDeSer';


import { MonitoringVacuumGripper_get_filteredDeSer } from 'dtps/commands/MonitoringVacuumGripper_get_filteredDeSer';


import { MonitoringSortingLine_get_filteredDeSer } from 'dtps/commands/MonitoringSortingLine_get_filteredDeSer';


import { MonitoringMachine_get_filteredDeSer } from 'dtps/commands/MonitoringMachine_get_filteredDeSer';


import { GlobalStats_get_filteredDeSer } from 'dtps/commands/GlobalStats_get_filteredDeSer';


import { Simulation_removeSlotsDeSer } from 'dtps/commands/Simulation_removeSlotsDeSer';


import { Simulation_addSlotsDeSer } from 'dtps/commands/Simulation_addSlotsDeSer';


import { Schedule_setApplyToMonitoringDeSer } from 'dtps/commands/Schedule_setApplyToMonitoringDeSer';


import { Schedule_setExactTimeSpecifiedDeSer } from 'dtps/commands/Schedule_setExactTimeSpecifiedDeSer';


import { Schedule_setStartTimeDeSer } from 'dtps/commands/Schedule_setStartTimeDeSer';


import { Schedule_setRepeatUnitDeSer } from 'dtps/commands/Schedule_setRepeatUnitDeSer';


import { Schedule_setRepeatEveryDeSer } from 'dtps/commands/Schedule_setRepeatEveryDeSer';


import { Schedule_setDurationUnitDeSer } from 'dtps/commands/Schedule_setDurationUnitDeSer';


import { Schedule_setDurationDeSer } from 'dtps/commands/Schedule_setDurationDeSer';


import { Schedule_setMachineDeSer } from 'dtps/commands/Schedule_setMachineDeSer';


import { Schedule_setDescriptionDeSer } from 'dtps/commands/Schedule_setDescriptionDeSer';


import { SimMachineResult_setThroughputDeSer } from 'dtps/commands/SimMachineResult_setThroughputDeSer';


import { SimMachineResult_setConsumptionDeSer } from 'dtps/commands/SimMachineResult_setConsumptionDeSer';


import { SimMachineResult_setDurationDeSer } from 'dtps/commands/SimMachineResult_setDurationDeSer';


import { SimMachineResult_setRealDurationMsDeSer } from 'dtps/commands/SimMachineResult_setRealDurationMsDeSer';


import { SimMachineResult_setSimulatedDurationMsDeSer } from 'dtps/commands/SimMachineResult_setSimulatedDurationMsDeSer';


import { SimMachineResult_setDowntimeMsDeSer } from 'dtps/commands/SimMachineResult_setDowntimeMsDeSer';


import { SimMachineResult_setErrorCountDeSer } from 'dtps/commands/SimMachineResult_setErrorCountDeSer';


import { SimMachineResult_setProcessedPackagesCountDeSer } from 'dtps/commands/SimMachineResult_setProcessedPackagesCountDeSer';


import { SimMachineResult_setMachineNameDeSer } from 'dtps/commands/SimMachineResult_setMachineNameDeSer';


import { SimMachineResult_setSimMachineResultIdDeSer } from 'dtps/commands/SimMachineResult_setSimMachineResultIdDeSer';


import { SimHighBay_setResultDeSer } from 'dtps/commands/SimHighBay_setResultDeSer';


import { SimHighBay_setConfigDeSer } from 'dtps/commands/SimHighBay_setConfigDeSer';


import { SimHighBay_setActionLogDeSer } from 'dtps/commands/SimHighBay_setActionLogDeSer';


import { SimHighBay_setRunningDeSer } from 'dtps/commands/SimHighBay_setRunningDeSer';


import { SimHighBay_setCurrentStateDeSer } from 'dtps/commands/SimHighBay_setCurrentStateDeSer';


import { SimHighBay_setNameDeSer } from 'dtps/commands/SimHighBay_setNameDeSer';


import { SimHighBay_setStoredItemsDeSer } from 'dtps/commands/SimHighBay_setStoredItemsDeSer';


import { SimHighBay_setCranePositionDeSer } from 'dtps/commands/SimHighBay_setCranePositionDeSer';


import { SimHighBay_setItemOnCantileverDeSer } from 'dtps/commands/SimHighBay_setItemOnCantileverDeSer';


import { SimMultiProcessing_setResultDeSer } from 'dtps/commands/SimMultiProcessing_setResultDeSer';


import { SimMultiProcessing_setConfigDeSer } from 'dtps/commands/SimMultiProcessing_setConfigDeSer';


import { SimMultiProcessing_setActionLogDeSer } from 'dtps/commands/SimMultiProcessing_setActionLogDeSer';


import { SimMultiProcessing_setRunningDeSer } from 'dtps/commands/SimMultiProcessing_setRunningDeSer';


import { SimMultiProcessing_setCurrentStateDeSer } from 'dtps/commands/SimMultiProcessing_setCurrentStateDeSer';


import { SimMultiProcessing_setNameDeSer } from 'dtps/commands/SimMultiProcessing_setNameDeSer';


import { SimMultiProcessing_setTurntablePositionDeSer } from 'dtps/commands/SimMultiProcessing_setTurntablePositionDeSer';


import { SimMultiProcessing_setSawRunningDeSer } from 'dtps/commands/SimMultiProcessing_setSawRunningDeSer';


import { SimMultiProcessing_setItemInOvenDeSer } from 'dtps/commands/SimMultiProcessing_setItemInOvenDeSer';


import { SimMultiProcessing_setOvenLightDeSer } from 'dtps/commands/SimMultiProcessing_setOvenLightDeSer';


import { SimConveyorBelt_setResultDeSer } from 'dtps/commands/SimConveyorBelt_setResultDeSer';


import { SimConveyorBelt_setConfigDeSer } from 'dtps/commands/SimConveyorBelt_setConfigDeSer';


import { SimConveyorBelt_setActionLogDeSer } from 'dtps/commands/SimConveyorBelt_setActionLogDeSer';


import { SimConveyorBelt_setRunningDeSer } from 'dtps/commands/SimConveyorBelt_setRunningDeSer';


import { SimConveyorBelt_setCurrentStateDeSer } from 'dtps/commands/SimConveyorBelt_setCurrentStateDeSer';


import { SimConveyorBelt_setNameDeSer } from 'dtps/commands/SimConveyorBelt_setNameDeSer';


import { SimVacuumGripper_setResultDeSer } from 'dtps/commands/SimVacuumGripper_setResultDeSer';


import { SimVacuumGripper_setConfigDeSer } from 'dtps/commands/SimVacuumGripper_setConfigDeSer';


import { SimVacuumGripper_setActionLogDeSer } from 'dtps/commands/SimVacuumGripper_setActionLogDeSer';


import { SimVacuumGripper_setRunningDeSer } from 'dtps/commands/SimVacuumGripper_setRunningDeSer';


import { SimVacuumGripper_setCurrentStateDeSer } from 'dtps/commands/SimVacuumGripper_setCurrentStateDeSer';


import { SimVacuumGripper_setNameDeSer } from 'dtps/commands/SimVacuumGripper_setNameDeSer';


import { SimVacuumGripper_setItemGrabbedDeSer } from 'dtps/commands/SimVacuumGripper_setItemGrabbedDeSer';


import { SimSortingLine_setResultDeSer } from 'dtps/commands/SimSortingLine_setResultDeSer';


import { SimSortingLine_setConfigDeSer } from 'dtps/commands/SimSortingLine_setConfigDeSer';


import { SimSortingLine_setActionLogDeSer } from 'dtps/commands/SimSortingLine_setActionLogDeSer';


import { SimSortingLine_setRunningDeSer } from 'dtps/commands/SimSortingLine_setRunningDeSer';


import { SimSortingLine_setCurrentStateDeSer } from 'dtps/commands/SimSortingLine_setCurrentStateDeSer';


import { SimSortingLine_setNameDeSer } from 'dtps/commands/SimSortingLine_setNameDeSer';


import { SimConfig_setProcessNameDeSer } from 'dtps/commands/SimConfig_setProcessNameDeSer';


import { SimConfig_setVerboseLogDeSer } from 'dtps/commands/SimConfig_setVerboseLogDeSer';


import { SimConfig_setPackageOrderDeSer } from 'dtps/commands/SimConfig_setPackageOrderDeSer';


import { SimConfig_setBluePackagesCountDeSer } from 'dtps/commands/SimConfig_setBluePackagesCountDeSer';


import { SimConfig_setRedPackagesCountDeSer } from 'dtps/commands/SimConfig_setRedPackagesCountDeSer';


import { SimConfig_setRandomSeedDeSer } from 'dtps/commands/SimConfig_setRandomSeedDeSer';


import { SimConfig_setErrorRecoveryTimeMsDeSer } from 'dtps/commands/SimConfig_setErrorRecoveryTimeMsDeSer';


import { SimConfig_setMaxRetriesPerPackageDeSer } from 'dtps/commands/SimConfig_setMaxRetriesPerPackageDeSer';


import { SimConfig_setNonRecoverableErrorChanceDeSer } from 'dtps/commands/SimConfig_setNonRecoverableErrorChanceDeSer';


import { SimConfig_setErrorChanceDeSer } from 'dtps/commands/SimConfig_setErrorChanceDeSer';


import { SimConfig_setSpeedModifierDeSer } from 'dtps/commands/SimConfig_setSpeedModifierDeSer';


import { Simulation_setConfigDeSer } from 'dtps/commands/Simulation_setConfigDeSer';


import { Simulation_setCountMachinesDeSer } from 'dtps/commands/Simulation_setCountMachinesDeSer';


import { Simulation_setAvgConsumptionDeSer } from 'dtps/commands/Simulation_setAvgConsumptionDeSer';


import { Simulation_setTotalConsumptionDeSer } from 'dtps/commands/Simulation_setTotalConsumptionDeSer';


import { Simulation_setDurationDeSer } from 'dtps/commands/Simulation_setDurationDeSer';


import { Simulation_setStartTimeDeSer } from 'dtps/commands/Simulation_setStartTimeDeSer';


import { Simulation_setMachineKeysDeSer } from 'dtps/commands/Simulation_setMachineKeysDeSer';


import { Simulation_setFullSimulationDeSer } from 'dtps/commands/Simulation_setFullSimulationDeSer';


import { Simulation_setFailureReasonDeSer } from 'dtps/commands/Simulation_setFailureReasonDeSer';


import { Simulation_setStateDeSer } from 'dtps/commands/Simulation_setStateDeSer';


import { Simulation_setNameDeSer } from 'dtps/commands/Simulation_setNameDeSer';


import { Simulation_setSimulationIdDeSer } from 'dtps/commands/Simulation_setSimulationIdDeSer';


import { MonitoringHighBay_setLineIndexDeSer } from 'dtps/commands/MonitoringHighBay_setLineIndexDeSer';


import { MonitoringHighBay_setRegistrationIndexDeSer } from 'dtps/commands/MonitoringHighBay_setRegistrationIndexDeSer';


import { MonitoringHighBay_setMaintenanceDueDeSer } from 'dtps/commands/MonitoringHighBay_setMaintenanceDueDeSer';


import { MonitoringHighBay_setLastMaintenanceDeSer } from 'dtps/commands/MonitoringHighBay_setLastMaintenanceDeSer';


import { MonitoringHighBay_setElectricityKwhPerEventDeSer } from 'dtps/commands/MonitoringHighBay_setElectricityKwhPerEventDeSer';


import { MonitoringHighBay_setCo2PerEventDeSer } from 'dtps/commands/MonitoringHighBay_setCo2PerEventDeSer';


import { MonitoringHighBay_setRpmDeSer } from 'dtps/commands/MonitoringHighBay_setRpmDeSer';


import { MonitoringHighBay_setTemperatureDeSer } from 'dtps/commands/MonitoringHighBay_setTemperatureDeSer';


import { MonitoringHighBay_setStateDeSer } from 'dtps/commands/MonitoringHighBay_setStateDeSer';


import { MonitoringHighBay_setMqttTopicDeSer } from 'dtps/commands/MonitoringHighBay_setMqttTopicDeSer';


import { MonitoringHighBay_setDisplayNameDeSer } from 'dtps/commands/MonitoringHighBay_setDisplayNameDeSer';


import { MonitoringHighBay_setNameDeSer } from 'dtps/commands/MonitoringHighBay_setNameDeSer';


import { MonitoringHighBay_setActCantileverBackwardDeSer } from 'dtps/commands/MonitoringHighBay_setActCantileverBackwardDeSer';


import { MonitoringHighBay_setActCantileverForwardDeSer } from 'dtps/commands/MonitoringHighBay_setActCantileverForwardDeSer';


import { MonitoringHighBay_setActUpDeSer } from 'dtps/commands/MonitoringHighBay_setActUpDeSer';


import { MonitoringHighBay_setActDownDeSer } from 'dtps/commands/MonitoringHighBay_setActDownDeSer';


import { MonitoringMultiProcessing_setLineIndexDeSer } from 'dtps/commands/MonitoringMultiProcessing_setLineIndexDeSer';


import { MonitoringMultiProcessing_setRegistrationIndexDeSer } from 'dtps/commands/MonitoringMultiProcessing_setRegistrationIndexDeSer';


import { MonitoringMultiProcessing_setMaintenanceDueDeSer } from 'dtps/commands/MonitoringMultiProcessing_setMaintenanceDueDeSer';


import { MonitoringMultiProcessing_setLastMaintenanceDeSer } from 'dtps/commands/MonitoringMultiProcessing_setLastMaintenanceDeSer';


import { MonitoringMultiProcessing_setElectricityKwhPerEventDeSer } from 'dtps/commands/MonitoringMultiProcessing_setElectricityKwhPerEventDeSer';


import { MonitoringMultiProcessing_setCo2PerEventDeSer } from 'dtps/commands/MonitoringMultiProcessing_setCo2PerEventDeSer';


import { MonitoringMultiProcessing_setRpmDeSer } from 'dtps/commands/MonitoringMultiProcessing_setRpmDeSer';


import { MonitoringMultiProcessing_setTemperatureDeSer } from 'dtps/commands/MonitoringMultiProcessing_setTemperatureDeSer';


import { MonitoringMultiProcessing_setStateDeSer } from 'dtps/commands/MonitoringMultiProcessing_setStateDeSer';


import { MonitoringMultiProcessing_setMqttTopicDeSer } from 'dtps/commands/MonitoringMultiProcessing_setMqttTopicDeSer';


import { MonitoringMultiProcessing_setDisplayNameDeSer } from 'dtps/commands/MonitoringMultiProcessing_setDisplayNameDeSer';


import { MonitoringMultiProcessing_setNameDeSer } from 'dtps/commands/MonitoringMultiProcessing_setNameDeSer';


import { MonitoringMultiProcessing_setCompressorDeSer } from 'dtps/commands/MonitoringMultiProcessing_setCompressorDeSer';


import { MonitoringMultiProcessing_setConveyorForwardDeSer } from 'dtps/commands/MonitoringMultiProcessing_setConveyorForwardDeSer';


import { MonitoringMultiProcessing_setActSawDeSer } from 'dtps/commands/MonitoringMultiProcessing_setActSawDeSer';


import { MonitoringMultiProcessing_setSensTurntablePosSawDeSer } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosSawDeSer';


import { MonitoringMultiProcessing_setActRotClockwiseDeSer } from 'dtps/commands/MonitoringMultiProcessing_setActRotClockwiseDeSer';


import { MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer } from 'dtps/commands/MonitoringMultiProcessing_setSensTurntablePosVacuumDeSer';


import { MonitoringMultiProcessing_setActGripperToOvenDeSer } from 'dtps/commands/MonitoringMultiProcessing_setActGripperToOvenDeSer';


import { MonitoringMultiProcessing_setOvenLightDeSer } from 'dtps/commands/MonitoringMultiProcessing_setOvenLightDeSer';


import { MonitoringMultiProcessing_setSensOvenDeSer } from 'dtps/commands/MonitoringMultiProcessing_setSensOvenDeSer';


import { MonitoringMultiProcessing_setActOvenInwardDeSer } from 'dtps/commands/MonitoringMultiProcessing_setActOvenInwardDeSer';


import { MonitoringMultiProcessing_setConveyorRunningDeSer } from 'dtps/commands/MonitoringMultiProcessing_setConveyorRunningDeSer';


import { MonitoringConveyorBelt_setLineIndexDeSer } from 'dtps/commands/MonitoringConveyorBelt_setLineIndexDeSer';


import { MonitoringConveyorBelt_setRegistrationIndexDeSer } from 'dtps/commands/MonitoringConveyorBelt_setRegistrationIndexDeSer';


import { MonitoringConveyorBelt_setMaintenanceDueDeSer } from 'dtps/commands/MonitoringConveyorBelt_setMaintenanceDueDeSer';


import { MonitoringConveyorBelt_setLastMaintenanceDeSer } from 'dtps/commands/MonitoringConveyorBelt_setLastMaintenanceDeSer';


import { MonitoringConveyorBelt_setElectricityKwhPerEventDeSer } from 'dtps/commands/MonitoringConveyorBelt_setElectricityKwhPerEventDeSer';


import { MonitoringConveyorBelt_setCo2PerEventDeSer } from 'dtps/commands/MonitoringConveyorBelt_setCo2PerEventDeSer';


import { MonitoringConveyorBelt_setRpmDeSer } from 'dtps/commands/MonitoringConveyorBelt_setRpmDeSer';


import { MonitoringConveyorBelt_setTemperatureDeSer } from 'dtps/commands/MonitoringConveyorBelt_setTemperatureDeSer';


import { MonitoringConveyorBelt_setStateDeSer } from 'dtps/commands/MonitoringConveyorBelt_setStateDeSer';


import { MonitoringConveyorBelt_setMqttTopicDeSer } from 'dtps/commands/MonitoringConveyorBelt_setMqttTopicDeSer';


import { MonitoringConveyorBelt_setDisplayNameDeSer } from 'dtps/commands/MonitoringConveyorBelt_setDisplayNameDeSer';


import { MonitoringConveyorBelt_setNameDeSer } from 'dtps/commands/MonitoringConveyorBelt_setNameDeSer';


import { MonitoringConveyorBelt_setConveyorRunningDeSer } from 'dtps/commands/MonitoringConveyorBelt_setConveyorRunningDeSer';


import { MonitoringConveyorBelt_setForwardDeSer } from 'dtps/commands/MonitoringConveyorBelt_setForwardDeSer';


import { MonitoringVacuumGripper_setLineIndexDeSer } from 'dtps/commands/MonitoringVacuumGripper_setLineIndexDeSer';


import { MonitoringVacuumGripper_setRegistrationIndexDeSer } from 'dtps/commands/MonitoringVacuumGripper_setRegistrationIndexDeSer';


import { MonitoringVacuumGripper_setMaintenanceDueDeSer } from 'dtps/commands/MonitoringVacuumGripper_setMaintenanceDueDeSer';


import { MonitoringVacuumGripper_setLastMaintenanceDeSer } from 'dtps/commands/MonitoringVacuumGripper_setLastMaintenanceDeSer';


import { MonitoringVacuumGripper_setElectricityKwhPerEventDeSer } from 'dtps/commands/MonitoringVacuumGripper_setElectricityKwhPerEventDeSer';


import { MonitoringVacuumGripper_setCo2PerEventDeSer } from 'dtps/commands/MonitoringVacuumGripper_setCo2PerEventDeSer';


import { MonitoringVacuumGripper_setRpmDeSer } from 'dtps/commands/MonitoringVacuumGripper_setRpmDeSer';


import { MonitoringVacuumGripper_setTemperatureDeSer } from 'dtps/commands/MonitoringVacuumGripper_setTemperatureDeSer';


import { MonitoringVacuumGripper_setStateDeSer } from 'dtps/commands/MonitoringVacuumGripper_setStateDeSer';


import { MonitoringVacuumGripper_setMqttTopicDeSer } from 'dtps/commands/MonitoringVacuumGripper_setMqttTopicDeSer';


import { MonitoringVacuumGripper_setDisplayNameDeSer } from 'dtps/commands/MonitoringVacuumGripper_setDisplayNameDeSer';


import { MonitoringVacuumGripper_setNameDeSer } from 'dtps/commands/MonitoringVacuumGripper_setNameDeSer';


import { MonitoringVacuumGripper_setForwardDeSer } from 'dtps/commands/MonitoringVacuumGripper_setForwardDeSer';


import { MonitoringVacuumGripper_setHeightDeSer } from 'dtps/commands/MonitoringVacuumGripper_setHeightDeSer';


import { MonitoringVacuumGripper_setRotationDeSer } from 'dtps/commands/MonitoringVacuumGripper_setRotationDeSer';


import { MonitoringVacuumGripper_setValveDeSer } from 'dtps/commands/MonitoringVacuumGripper_setValveDeSer';


import { MonitoringVacuumGripper_setCompressorOnDeSer } from 'dtps/commands/MonitoringVacuumGripper_setCompressorOnDeSer';


import { MonitoringVacuumGripper_setActArmInDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActArmInDeSer';


import { MonitoringVacuumGripper_setActArmOutDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActArmOutDeSer';


import { MonitoringVacuumGripper_setActRotLeftDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActRotLeftDeSer';


import { MonitoringVacuumGripper_setActRotRightDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActRotRightDeSer';


import { MonitoringVacuumGripper_setActVerticalDownDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalDownDeSer';


import { MonitoringVacuumGripper_setActVerticalUpDeSer } from 'dtps/commands/MonitoringVacuumGripper_setActVerticalUpDeSer';


import { MonitoringSortingLine_setLineIndexDeSer } from 'dtps/commands/MonitoringSortingLine_setLineIndexDeSer';


import { MonitoringSortingLine_setRegistrationIndexDeSer } from 'dtps/commands/MonitoringSortingLine_setRegistrationIndexDeSer';


import { MonitoringSortingLine_setMaintenanceDueDeSer } from 'dtps/commands/MonitoringSortingLine_setMaintenanceDueDeSer';


import { MonitoringSortingLine_setLastMaintenanceDeSer } from 'dtps/commands/MonitoringSortingLine_setLastMaintenanceDeSer';


import { MonitoringSortingLine_setElectricityKwhPerEventDeSer } from 'dtps/commands/MonitoringSortingLine_setElectricityKwhPerEventDeSer';


import { MonitoringSortingLine_setCo2PerEventDeSer } from 'dtps/commands/MonitoringSortingLine_setCo2PerEventDeSer';


import { MonitoringSortingLine_setRpmDeSer } from 'dtps/commands/MonitoringSortingLine_setRpmDeSer';


import { MonitoringSortingLine_setTemperatureDeSer } from 'dtps/commands/MonitoringSortingLine_setTemperatureDeSer';


import { MonitoringSortingLine_setStateDeSer } from 'dtps/commands/MonitoringSortingLine_setStateDeSer';


import { MonitoringSortingLine_setMqttTopicDeSer } from 'dtps/commands/MonitoringSortingLine_setMqttTopicDeSer';


import { MonitoringSortingLine_setDisplayNameDeSer } from 'dtps/commands/MonitoringSortingLine_setDisplayNameDeSer';


import { MonitoringSortingLine_setNameDeSer } from 'dtps/commands/MonitoringSortingLine_setNameDeSer';


import { MonitoringSortingLine_setActRedEjectorDeSer } from 'dtps/commands/MonitoringSortingLine_setActRedEjectorDeSer';


import { MonitoringSortingLine_setCompressorRunningDeSer } from 'dtps/commands/MonitoringSortingLine_setCompressorRunningDeSer';


import { MonitoringSortingLine_setConveyorRunningDeSer } from 'dtps/commands/MonitoringSortingLine_setConveyorRunningDeSer';


import { GlobalStats_setTotalEnergyConsumptionDeSer } from 'dtps/commands/GlobalStats_setTotalEnergyConsumptionDeSer';


import { GlobalStats_setTotalCo2EmissionsDeSer } from 'dtps/commands/GlobalStats_setTotalCo2EmissionsDeSer';


import { GlobalStats_setHealthScoreDeSer } from 'dtps/commands/GlobalStats_setHealthScoreDeSer';


import { LoadAllSimulationServiceWithIDsDeSer } from 'dtps/commands/LoadAllSimulationServiceWithIDsDeSer';


import { LoadAllSchedulingServiceWithIDsDeSer } from 'dtps/commands/LoadAllSchedulingServiceWithIDsDeSer';


import { LoadAllScheduleWithIDsDeSer } from 'dtps/commands/LoadAllScheduleWithIDsDeSer';


import { LoadAllSimMachineResultWithIDsDeSer } from 'dtps/commands/LoadAllSimMachineResultWithIDsDeSer';


import { LoadAllSimHighBayWithIDsDeSer } from 'dtps/commands/LoadAllSimHighBayWithIDsDeSer';


import { LoadAllSimMultiProcessingWithIDsDeSer } from 'dtps/commands/LoadAllSimMultiProcessingWithIDsDeSer';


import { LoadAllSimConveyorBeltWithIDsDeSer } from 'dtps/commands/LoadAllSimConveyorBeltWithIDsDeSer';


import { LoadAllSimVacuumGripperWithIDsDeSer } from 'dtps/commands/LoadAllSimVacuumGripperWithIDsDeSer';


import { LoadAllSimSortingLineWithIDsDeSer } from 'dtps/commands/LoadAllSimSortingLineWithIDsDeSer';


import { LoadAllSimMachineWithIDsDeSer } from 'dtps/commands/LoadAllSimMachineWithIDsDeSer';


import { LoadAllSimConfigWithIDsDeSer } from 'dtps/commands/LoadAllSimConfigWithIDsDeSer';


import { LoadAllSimulationWithIDsDeSer } from 'dtps/commands/LoadAllSimulationWithIDsDeSer';


import { LoadAllMonitoringHighBayWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringHighBayWithIDsDeSer';


import { LoadAllMonitoringMultiProcessingWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringMultiProcessingWithIDsDeSer';


import { LoadAllMonitoringConveyorBeltWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringConveyorBeltWithIDsDeSer';


import { LoadAllMonitoringVacuumGripperWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringVacuumGripperWithIDsDeSer';


import { LoadAllMonitoringSortingLineWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringSortingLineWithIDsDeSer';


import { LoadAllMonitoringMachineWithIDsDeSer } from 'dtps/commands/LoadAllMonitoringMachineWithIDsDeSer';


import { LoadAllGlobalStatsWithIDsDeSer } from 'dtps/commands/LoadAllGlobalStatsWithIDsDeSer';


import { SimulationService_getDeSer } from 'dtps/commands/SimulationService_getDeSer';


import { SchedulingService_getDeSer } from 'dtps/commands/SchedulingService_getDeSer';


import { Schedule_getDeSer } from 'dtps/commands/Schedule_getDeSer';


import { SimMachineResult_getDeSer } from 'dtps/commands/SimMachineResult_getDeSer';


import { SimHighBay_getDeSer } from 'dtps/commands/SimHighBay_getDeSer';


import { SimMultiProcessing_getDeSer } from 'dtps/commands/SimMultiProcessing_getDeSer';


import { SimConveyorBelt_getDeSer } from 'dtps/commands/SimConveyorBelt_getDeSer';


import { SimVacuumGripper_getDeSer } from 'dtps/commands/SimVacuumGripper_getDeSer';


import { SimSortingLine_getDeSer } from 'dtps/commands/SimSortingLine_getDeSer';


import { SimMachine_getDeSer } from 'dtps/commands/SimMachine_getDeSer';


import { SimConfig_getDeSer } from 'dtps/commands/SimConfig_getDeSer';


import { Simulation_getDeSer } from 'dtps/commands/Simulation_getDeSer';


import { MonitoringHighBay_getDeSer } from 'dtps/commands/MonitoringHighBay_getDeSer';


import { MonitoringMultiProcessing_getDeSer } from 'dtps/commands/MonitoringMultiProcessing_getDeSer';


import { MonitoringConveyorBelt_getDeSer } from 'dtps/commands/MonitoringConveyorBelt_getDeSer';


import { MonitoringVacuumGripper_getDeSer } from 'dtps/commands/MonitoringVacuumGripper_getDeSer';


import { MonitoringSortingLine_getDeSer } from 'dtps/commands/MonitoringSortingLine_getDeSer';


import { MonitoringMachine_getDeSer } from 'dtps/commands/MonitoringMachine_getDeSer';


import { GlobalStats_getDeSer } from 'dtps/commands/GlobalStats_getDeSer';


import { SimulationService_deleteDeSer } from 'dtps/commands/SimulationService_deleteDeSer';


import { SchedulingService_deleteDeSer } from 'dtps/commands/SchedulingService_deleteDeSer';


import { Schedule_deleteDeSer } from 'dtps/commands/Schedule_deleteDeSer';


import { SimMachineResult_deleteDeSer } from 'dtps/commands/SimMachineResult_deleteDeSer';


import { SimHighBay_deleteDeSer } from 'dtps/commands/SimHighBay_deleteDeSer';


import { SimMultiProcessing_deleteDeSer } from 'dtps/commands/SimMultiProcessing_deleteDeSer';


import { SimConveyorBelt_deleteDeSer } from 'dtps/commands/SimConveyorBelt_deleteDeSer';


import { SimVacuumGripper_deleteDeSer } from 'dtps/commands/SimVacuumGripper_deleteDeSer';


import { SimSortingLine_deleteDeSer } from 'dtps/commands/SimSortingLine_deleteDeSer';


import { SimConfig_deleteDeSer } from 'dtps/commands/SimConfig_deleteDeSer';


import { Simulation_deleteDeSer } from 'dtps/commands/Simulation_deleteDeSer';


import { MonitoringHighBay_deleteDeSer } from 'dtps/commands/MonitoringHighBay_deleteDeSer';


import { MonitoringMultiProcessing_deleteDeSer } from 'dtps/commands/MonitoringMultiProcessing_deleteDeSer';


import { MonitoringConveyorBelt_deleteDeSer } from 'dtps/commands/MonitoringConveyorBelt_deleteDeSer';


import { MonitoringVacuumGripper_deleteDeSer } from 'dtps/commands/MonitoringVacuumGripper_deleteDeSer';


import { MonitoringSortingLine_deleteDeSer } from 'dtps/commands/MonitoringSortingLine_deleteDeSer';


import { GlobalStats_deleteDeSer } from 'dtps/commands/GlobalStats_deleteDeSer';


import { SimulationService_createDeSer } from 'dtps/commands/SimulationService_createDeSer';


import { SchedulingService_createDeSer } from 'dtps/commands/SchedulingService_createDeSer';


import { Schedule_createDeSer } from 'dtps/commands/Schedule_createDeSer';


import { SimMachineResult_createDeSer } from 'dtps/commands/SimMachineResult_createDeSer';


import { SimHighBay_createDeSer } from 'dtps/commands/SimHighBay_createDeSer';


import { SimMultiProcessing_createDeSer } from 'dtps/commands/SimMultiProcessing_createDeSer';


import { SimConveyorBelt_createDeSer } from 'dtps/commands/SimConveyorBelt_createDeSer';


import { SimVacuumGripper_createDeSer } from 'dtps/commands/SimVacuumGripper_createDeSer';


import { SimSortingLine_createDeSer } from 'dtps/commands/SimSortingLine_createDeSer';


import { SimConfig_createDeSer } from 'dtps/commands/SimConfig_createDeSer';


import { Simulation_createDeSer } from 'dtps/commands/Simulation_createDeSer';


import { MonitoringHighBay_createDeSer } from 'dtps/commands/MonitoringHighBay_createDeSer';


import { MonitoringMultiProcessing_createDeSer } from 'dtps/commands/MonitoringMultiProcessing_createDeSer';


import { MonitoringConveyorBelt_createDeSer } from 'dtps/commands/MonitoringConveyorBelt_createDeSer';


import { MonitoringVacuumGripper_createDeSer } from 'dtps/commands/MonitoringVacuumGripper_createDeSer';


import { MonitoringSortingLine_createDeSer } from 'dtps/commands/MonitoringSortingLine_createDeSer';


import { GlobalStats_createDeSer } from 'dtps/commands/GlobalStats_createDeSer';


import { GetFreeGemIdRequestDeSer } from 'dtps/commands/GetFreeGemIdRequestDeSer';

