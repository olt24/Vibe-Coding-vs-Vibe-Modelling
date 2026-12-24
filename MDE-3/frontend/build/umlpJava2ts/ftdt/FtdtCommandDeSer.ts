/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { AggregatedCommandDeSer } from '@umlp/commonj2ts';

export class FtdtCommandDeSer extends AggregatedCommandDeSer {
    public constructor() {
        super();
        /* put */this.deSerMap.set("ftdt.commands.GetFreeGemIdRequest", new GetFreeGemIdRequestDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_create", new SortingLineTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_create", new SortingLineSnapshot_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_create", new VacuumGripperTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_create", new VacuumGripperSnapshot_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_create", new ConveyorBeltTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_create", new ConveyorBeltSnapshot_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_create", new MultiProcessingTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_create", new MultiProcessingSnapshot_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_create", new HighBayTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_create", new HighBaySnapshot_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_create", new ActivitySample_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_create", new SimulationRun_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_create", new SimulationParameters_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_create", new MachineResult_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_create", new SimulatedTwin_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_create", new SimulatedSample_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_create", new SimPackage_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_create", new SimulationService_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_create", new OptimizationRequest_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_create", new Suggestion_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_create", new OptimizationService_createDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_delete", new SortingLineTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_delete", new SortingLineSnapshot_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_delete", new VacuumGripperTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_delete", new VacuumGripperSnapshot_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_delete", new ConveyorBeltTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_delete", new ConveyorBeltSnapshot_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_delete", new MultiProcessingTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_delete", new MultiProcessingSnapshot_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_delete", new HighBayTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_delete", new HighBaySnapshot_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_delete", new ActivitySample_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_delete", new SimulationRun_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_delete", new SimulationParameters_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_delete", new MachineResult_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_delete", new SimulatedTwin_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_delete", new SimulatedSample_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_delete", new SimPackage_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_delete", new SimulationService_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_delete", new OptimizationRequest_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_delete", new Suggestion_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_delete", new OptimizationService_deleteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineData_get", new MachineData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineData_get", new SortingLineData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperData_get", new VacuumGripperData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltData_get", new ConveyorBeltData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingData_get", new MultiProcessingData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayData_get", new HighBayData_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_get", new SortingLineTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_get", new SortingLineSnapshot_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_get", new VacuumGripperTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_get", new VacuumGripperSnapshot_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_get", new ConveyorBeltTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_get", new ConveyorBeltSnapshot_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_get", new MultiProcessingTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_get", new MultiProcessingSnapshot_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_get", new HighBayTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_get", new HighBaySnapshot_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_get", new ActivitySample_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_get", new SimulationRun_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_get", new SimulationParameters_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_get", new MachineResult_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_get", new SimulatedTwin_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_get", new SimulatedSample_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_get", new SimPackage_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_get", new SimulationService_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_get", new OptimizationRequest_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_get", new Suggestion_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_get", new OptimizationService_getDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllMachineDataWithIDs", new LoadAllMachineDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSortingLineDataWithIDs", new LoadAllSortingLineDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllVacuumGripperDataWithIDs", new LoadAllVacuumGripperDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllConveyorBeltDataWithIDs", new LoadAllConveyorBeltDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllMultiProcessingDataWithIDs", new LoadAllMultiProcessingDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllHighBayDataWithIDs", new LoadAllHighBayDataWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSortingLineTwinWithIDs", new LoadAllSortingLineTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSortingLineSnapshotWithIDs", new LoadAllSortingLineSnapshotWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllVacuumGripperTwinWithIDs", new LoadAllVacuumGripperTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllVacuumGripperSnapshotWithIDs", new LoadAllVacuumGripperSnapshotWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllConveyorBeltTwinWithIDs", new LoadAllConveyorBeltTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllConveyorBeltSnapshotWithIDs", new LoadAllConveyorBeltSnapshotWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllMultiProcessingTwinWithIDs", new LoadAllMultiProcessingTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllMultiProcessingSnapshotWithIDs", new LoadAllMultiProcessingSnapshotWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllHighBayTwinWithIDs", new LoadAllHighBayTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllHighBaySnapshotWithIDs", new LoadAllHighBaySnapshotWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllActivitySampleWithIDs", new LoadAllActivitySampleWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimulationRunWithIDs", new LoadAllSimulationRunWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimulationParametersWithIDs", new LoadAllSimulationParametersWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllMachineResultWithIDs", new LoadAllMachineResultWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimulatedTwinWithIDs", new LoadAllSimulatedTwinWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimulatedSampleWithIDs", new LoadAllSimulatedSampleWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimPackageWithIDs", new LoadAllSimPackageWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSimulationServiceWithIDs", new LoadAllSimulationServiceWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllOptimizationRequestWithIDs", new LoadAllOptimizationRequestWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllSuggestionWithIDs", new LoadAllSuggestionWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.LoadAllOptimizationServiceWithIDs", new LoadAllOptimizationServiceWithIDsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setConveyorRunning", new SortingLineTwin_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setColorPresent", new SortingLineTwin_setColorPresentDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setEjectedToBranch", new SortingLineTwin_setEjectedToBranchDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setMachineName", new SortingLineTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setState", new SortingLineTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_setTimestamp", new SortingLineTwin_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setConveyorRunning", new SortingLineSnapshot_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setColorPresent", new SortingLineSnapshot_setColorPresentDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setEjectedToBranch", new SortingLineSnapshot_setEjectedToBranchDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setMachineName", new SortingLineSnapshot_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setState", new SortingLineSnapshot_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_setTimestamp", new SortingLineSnapshot_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setRotation", new VacuumGripperTwin_setRotationDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setHeight", new VacuumGripperTwin_setHeightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setForward", new VacuumGripperTwin_setForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setMachineName", new VacuumGripperTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setState", new VacuumGripperTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_setTimestamp", new VacuumGripperTwin_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setRotation", new VacuumGripperSnapshot_setRotationDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setHeight", new VacuumGripperSnapshot_setHeightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setForward", new VacuumGripperSnapshot_setForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setMachineName", new VacuumGripperSnapshot_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setState", new VacuumGripperSnapshot_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_setTimestamp", new VacuumGripperSnapshot_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_setForward", new ConveyorBeltTwin_setForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_setConveyorRunning", new ConveyorBeltTwin_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_setMachineName", new ConveyorBeltTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_setState", new ConveyorBeltTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_setTimestamp", new ConveyorBeltTwin_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_setForward", new ConveyorBeltSnapshot_setForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_setConveyorRunning", new ConveyorBeltSnapshot_setConveyorRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_setMachineName", new ConveyorBeltSnapshot_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_setState", new ConveyorBeltSnapshot_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_setTimestamp", new ConveyorBeltSnapshot_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setGripperPosition", new MultiProcessingTwin_setGripperPositionDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setTurntablePosVacuum", new MultiProcessingTwin_setTurntablePosVacuumDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setTurntablePosBelt", new MultiProcessingTwin_setTurntablePosBeltDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setTurntablePosSaw", new MultiProcessingTwin_setTurntablePosSawDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setSensOven", new MultiProcessingTwin_setSensOvenDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setOvenLight", new MultiProcessingTwin_setOvenLightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setCompressorOn", new MultiProcessingTwin_setCompressorOnDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setMachineName", new MultiProcessingTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setState", new MultiProcessingTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_setTimestamp", new MultiProcessingTwin_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setGripperPosition", new MultiProcessingSnapshot_setGripperPositionDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setTurntablePosVacuum", new MultiProcessingSnapshot_setTurntablePosVacuumDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setTurntablePosBelt", new MultiProcessingSnapshot_setTurntablePosBeltDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setTurntablePosSaw", new MultiProcessingSnapshot_setTurntablePosSawDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setSensOven", new MultiProcessingSnapshot_setSensOvenDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setOvenLight", new MultiProcessingSnapshot_setOvenLightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setCompressorOn", new MultiProcessingSnapshot_setCompressorOnDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setMachineName", new MultiProcessingSnapshot_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setState", new MultiProcessingSnapshot_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_setTimestamp", new MultiProcessingSnapshot_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setCantileverForward", new HighBayTwin_setCantileverForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setCantileverBackward", new HighBayTwin_setCantileverBackwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setCantileverUp", new HighBayTwin_setCantileverUpDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setCantileverDown", new HighBayTwin_setCantileverDownDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setConveyorForward", new HighBayTwin_setConveyorForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setConveyorBackward", new HighBayTwin_setConveyorBackwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setHorizontal", new HighBayTwin_setHorizontalDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setHeight", new HighBayTwin_setHeightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setMachineName", new HighBayTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setState", new HighBayTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_setTimestamp", new HighBayTwin_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setCantileverForward", new HighBaySnapshot_setCantileverForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setCantileverBackward", new HighBaySnapshot_setCantileverBackwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setCantileverUp", new HighBaySnapshot_setCantileverUpDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setCantileverDown", new HighBaySnapshot_setCantileverDownDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setConveyorForward", new HighBaySnapshot_setConveyorForwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setConveyorBackward", new HighBaySnapshot_setConveyorBackwardDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setHorizontal", new HighBaySnapshot_setHorizontalDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setHeight", new HighBaySnapshot_setHeightDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setMachineName", new HighBaySnapshot_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setState", new HighBaySnapshot_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_setTimestamp", new HighBaySnapshot_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_setMachineName", new ActivitySample_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_setTimestamp", new ActivitySample_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_setRunning", new ActivitySample_setRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setName", new SimulationRun_setNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setTimeCreated", new SimulationRun_setTimeCreatedDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setTimeEnded", new SimulationRun_setTimeEndedDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setDuration", new SimulationRun_setDurationDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorG", new SimulationRun_setVectorGDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMSortingLine01", new SimulationRun_setVectorMSortingLine01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMVacuumGripper02", new SimulationRun_setVectorMVacuumGripper02DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMConveyorBelt01", new SimulationRun_setVectorMConveyorBelt01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMVacuumGripper01", new SimulationRun_setVectorMVacuumGripper01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMMultiProcessing01", new SimulationRun_setVectorMMultiProcessing01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setVectorMHighBay01", new SimulationRun_setVectorMHighBay01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setExpectedPackages", new SimulationRun_setExpectedPackagesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setGeneratedPackages", new SimulationRun_setGeneratedPackagesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setEstimatedThroughput", new SimulationRun_setEstimatedThroughputDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setRealThroughput", new SimulationRun_setRealThroughputDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setEstimatedTimePerPackage", new SimulationRun_setEstimatedTimePerPackageDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setRealTimePerPackage", new SimulationRun_setRealTimePerPackageDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setTotalEnergy", new SimulationRun_setTotalEnergyDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setRunning", new SimulationRun_setRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_setParams", new SimulationRun_setParamsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_setSimulationDays", new SimulationParameters_setSimulationDaysDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_setSimulationHours", new SimulationParameters_setSimulationHoursDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_setSimulationMinutes", new SimulationParameters_setSimulationMinutesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_setSpeedMultiplier", new SimulationParameters_setSpeedMultiplierDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_setPackageGenerationInterval", new SimulationParameters_setPackageGenerationIntervalDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_setMachineName", new MachineResult_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_setEnergy", new MachineResult_setEnergyDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_setOverheatingCounter", new MachineResult_setOverheatingCounterDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_setProcessedSteps", new MachineResult_setProcessedStepsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setMachineName", new SimulatedTwin_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setState", new SimulatedTwin_setStateDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setStateName", new SimulatedTwin_setStateNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setHeatLevel", new SimulatedTwin_setHeatLevelDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setOverloadPercent", new SimulatedTwin_setOverloadPercentDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_setOverheatingCounter", new SimulatedTwin_setOverheatingCounterDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_setMachineName", new SimulatedSample_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_setTimestamp", new SimulatedSample_setTimestampDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_setRunning", new SimulatedSample_setRunningDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_setPackageId", new SimPackage_setPackageIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_setColour", new SimPackage_setColourDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_setMachineName", new SimPackage_setMachineNameDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_setProgressPercent", new SimPackage_setProgressPercentDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_setCompleted", new SimPackage_setCompletedDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setRunActive", new SimulationService_setRunActiveDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setActiveRunId", new SimulationService_setActiveRunIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setStatusMessage", new SimulationService_setStatusMessageDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setElapsedSimSeconds", new SimulationService_setElapsedSimSecondsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setTotalSimSeconds", new SimulationService_setTotalSimSecondsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setExpectedPackages", new SimulationService_setExpectedPackagesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setGeneratedPackages", new SimulationService_setGeneratedPackagesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setCompletedPackages", new SimulationService_setCompletedPackagesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setOverheatingEvents", new SimulationService_setOverheatingEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setPackagesRed", new SimulationService_setPackagesRedDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setPackagesBlue", new SimulationService_setPackagesBlueDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setPackagesWhite", new SimulationService_setPackagesWhiteDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setAverageLeadTimeSeconds", new SimulationService_setAverageLeadTimeSecondsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setRealThroughput", new SimulationService_setRealThroughputDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_setLastEndedRunId", new SimulationService_setLastEndedRunIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setRunId", new OptimizationRequest_setRunIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixG", new OptimizationRequest_setFixGDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMSortingLine01", new OptimizationRequest_setFixMSortingLine01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMVacuumGripper02", new OptimizationRequest_setFixMVacuumGripper02DeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMConveyorBelt01", new OptimizationRequest_setFixMConveyorBelt01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMVacuumGripper01", new OptimizationRequest_setFixMVacuumGripper01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMMultiProcessing01", new OptimizationRequest_setFixMMultiProcessing01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_setFixMHighBay01", new OptimizationRequest_setFixMHighBay01DeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setGoal", new Suggestion_setGoalDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setSimulationDays", new Suggestion_setSimulationDaysDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setSimulationHours", new Suggestion_setSimulationHoursDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setSimulationMinutes", new Suggestion_setSimulationMinutesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setSpeedMultiplier", new Suggestion_setSpeedMultiplierDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setPackageGenerationInterval", new Suggestion_setPackageGenerationIntervalDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_setRequestId", new Suggestion_setRequestIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_setLastRequestId", new OptimizationService_setLastRequestIdDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_addPackagesPerHour", new SimulationRun_addPackagesPerHourDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_addEnergySeries", new SimulationRun_addEnergySeriesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_addResults", new SimulationRun_addResultsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_addMachinePowerMultipliers", new SimulationParameters_addMachinePowerMultipliersDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_addSuggestions", new OptimizationRequest_addSuggestionsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_addMachinePowerMultipliers", new Suggestion_addMachinePowerMultipliersDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_removePackagesPerHour", new SimulationRun_removePackagesPerHourDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_removeEnergySeries", new SimulationRun_removeEnergySeriesDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_removeResults", new SimulationRun_removeResultsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_removeMachinePowerMultipliers", new SimulationParameters_removeMachinePowerMultipliersDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_removeSuggestions", new OptimizationRequest_removeSuggestionsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_removeMachinePowerMultipliers", new Suggestion_removeMachinePowerMultipliersDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineData_get_filtered", new MachineData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineData_get_filtered", new SortingLineData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperData_get_filtered", new VacuumGripperData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltData_get_filtered", new ConveyorBeltData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingData_get_filtered", new MultiProcessingData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayData_get_filtered", new HighBayData_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_get_filtered", new SortingLineTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_get_filtered", new SortingLineSnapshot_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_get_filtered", new VacuumGripperTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_get_filtered", new VacuumGripperSnapshot_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_get_filtered", new ConveyorBeltTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_get_filtered", new ConveyorBeltSnapshot_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_get_filtered", new MultiProcessingTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_get_filtered", new MultiProcessingSnapshot_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_get_filtered", new HighBayTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_get_filtered", new HighBaySnapshot_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_get_filtered", new ActivitySample_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_get_filtered", new SimulationRun_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_get_filtered", new SimulationParameters_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_get_filtered", new MachineResult_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_get_filtered", new SimulatedTwin_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_get_filtered", new SimulatedSample_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_get_filtered", new SimPackage_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_get_filtered", new SimulationService_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_get_filtered", new OptimizationRequest_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_get_filtered", new Suggestion_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_get_filtered", new OptimizationService_get_filteredDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineData_subscribeManagerEvents", new MachineData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineData_subscribeManagerEvents", new SortingLineData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperData_subscribeManagerEvents", new VacuumGripperData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltData_subscribeManagerEvents", new ConveyorBeltData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingData_subscribeManagerEvents", new MultiProcessingData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayData_subscribeManagerEvents", new HighBayData_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineTwin_subscribeManagerEvents", new SortingLineTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SortingLineSnapshot_subscribeManagerEvents", new SortingLineSnapshot_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperTwin_subscribeManagerEvents", new VacuumGripperTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.VacuumGripperSnapshot_subscribeManagerEvents", new VacuumGripperSnapshot_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltTwin_subscribeManagerEvents", new ConveyorBeltTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ConveyorBeltSnapshot_subscribeManagerEvents", new ConveyorBeltSnapshot_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingTwin_subscribeManagerEvents", new MultiProcessingTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MultiProcessingSnapshot_subscribeManagerEvents", new MultiProcessingSnapshot_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBayTwin_subscribeManagerEvents", new HighBayTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.HighBaySnapshot_subscribeManagerEvents", new HighBaySnapshot_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.ActivitySample_subscribeManagerEvents", new ActivitySample_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationRun_subscribeManagerEvents", new SimulationRun_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationParameters_subscribeManagerEvents", new SimulationParameters_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.MachineResult_subscribeManagerEvents", new MachineResult_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedTwin_subscribeManagerEvents", new SimulatedTwin_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulatedSample_subscribeManagerEvents", new SimulatedSample_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimPackage_subscribeManagerEvents", new SimPackage_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.SimulationService_subscribeManagerEvents", new SimulationService_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationRequest_subscribeManagerEvents", new OptimizationRequest_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.Suggestion_subscribeManagerEvents", new Suggestion_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.OptimizationService_subscribeManagerEvents", new OptimizationService_subscribeManagerEventsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.StartRun", new StartRunDeSer());
        /* put */this.deSerMap.set("ftdt.commands.StopRun", new StopRunDeSer());
        /* put */this.deSerMap.set("ftdt.commands.RequestSuggestions", new RequestSuggestionsDeSer());
        /* put */this.deSerMap.set("ftdt.commands.DiscardRequest", new DiscardRequestDeSer());
    }
}
FtdtCommandDeSer["__class"] = "ftdt.FtdtCommandDeSer";




import { DiscardRequestDeSer } from 'ftdt/commands/DiscardRequestDeSer';


import { RequestSuggestionsDeSer } from 'ftdt/commands/RequestSuggestionsDeSer';


import { StopRunDeSer } from 'ftdt/commands/StopRunDeSer';


import { StartRunDeSer } from 'ftdt/commands/StartRunDeSer';


import { OptimizationService_subscribeManagerEventsDeSer } from 'ftdt/commands/OptimizationService_subscribeManagerEventsDeSer';


import { Suggestion_subscribeManagerEventsDeSer } from 'ftdt/commands/Suggestion_subscribeManagerEventsDeSer';


import { OptimizationRequest_subscribeManagerEventsDeSer } from 'ftdt/commands/OptimizationRequest_subscribeManagerEventsDeSer';


import { SimulationService_subscribeManagerEventsDeSer } from 'ftdt/commands/SimulationService_subscribeManagerEventsDeSer';


import { SimPackage_subscribeManagerEventsDeSer } from 'ftdt/commands/SimPackage_subscribeManagerEventsDeSer';


import { SimulatedSample_subscribeManagerEventsDeSer } from 'ftdt/commands/SimulatedSample_subscribeManagerEventsDeSer';


import { SimulatedTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/SimulatedTwin_subscribeManagerEventsDeSer';


import { MachineResult_subscribeManagerEventsDeSer } from 'ftdt/commands/MachineResult_subscribeManagerEventsDeSer';


import { SimulationParameters_subscribeManagerEventsDeSer } from 'ftdt/commands/SimulationParameters_subscribeManagerEventsDeSer';


import { SimulationRun_subscribeManagerEventsDeSer } from 'ftdt/commands/SimulationRun_subscribeManagerEventsDeSer';


import { ActivitySample_subscribeManagerEventsDeSer } from 'ftdt/commands/ActivitySample_subscribeManagerEventsDeSer';


import { HighBaySnapshot_subscribeManagerEventsDeSer } from 'ftdt/commands/HighBaySnapshot_subscribeManagerEventsDeSer';


import { HighBayTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/HighBayTwin_subscribeManagerEventsDeSer';


import { MultiProcessingSnapshot_subscribeManagerEventsDeSer } from 'ftdt/commands/MultiProcessingSnapshot_subscribeManagerEventsDeSer';


import { MultiProcessingTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/MultiProcessingTwin_subscribeManagerEventsDeSer';


import { ConveyorBeltSnapshot_subscribeManagerEventsDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_subscribeManagerEventsDeSer';


import { ConveyorBeltTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/ConveyorBeltTwin_subscribeManagerEventsDeSer';


import { VacuumGripperSnapshot_subscribeManagerEventsDeSer } from 'ftdt/commands/VacuumGripperSnapshot_subscribeManagerEventsDeSer';


import { VacuumGripperTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/VacuumGripperTwin_subscribeManagerEventsDeSer';


import { SortingLineSnapshot_subscribeManagerEventsDeSer } from 'ftdt/commands/SortingLineSnapshot_subscribeManagerEventsDeSer';


import { SortingLineTwin_subscribeManagerEventsDeSer } from 'ftdt/commands/SortingLineTwin_subscribeManagerEventsDeSer';


import { HighBayData_subscribeManagerEventsDeSer } from 'ftdt/commands/HighBayData_subscribeManagerEventsDeSer';


import { MultiProcessingData_subscribeManagerEventsDeSer } from 'ftdt/commands/MultiProcessingData_subscribeManagerEventsDeSer';


import { ConveyorBeltData_subscribeManagerEventsDeSer } from 'ftdt/commands/ConveyorBeltData_subscribeManagerEventsDeSer';


import { VacuumGripperData_subscribeManagerEventsDeSer } from 'ftdt/commands/VacuumGripperData_subscribeManagerEventsDeSer';


import { SortingLineData_subscribeManagerEventsDeSer } from 'ftdt/commands/SortingLineData_subscribeManagerEventsDeSer';


import { MachineData_subscribeManagerEventsDeSer } from 'ftdt/commands/MachineData_subscribeManagerEventsDeSer';


import { OptimizationService_get_filteredDeSer } from 'ftdt/commands/OptimizationService_get_filteredDeSer';


import { Suggestion_get_filteredDeSer } from 'ftdt/commands/Suggestion_get_filteredDeSer';


import { OptimizationRequest_get_filteredDeSer } from 'ftdt/commands/OptimizationRequest_get_filteredDeSer';


import { SimulationService_get_filteredDeSer } from 'ftdt/commands/SimulationService_get_filteredDeSer';


import { SimPackage_get_filteredDeSer } from 'ftdt/commands/SimPackage_get_filteredDeSer';


import { SimulatedSample_get_filteredDeSer } from 'ftdt/commands/SimulatedSample_get_filteredDeSer';


import { SimulatedTwin_get_filteredDeSer } from 'ftdt/commands/SimulatedTwin_get_filteredDeSer';


import { MachineResult_get_filteredDeSer } from 'ftdt/commands/MachineResult_get_filteredDeSer';


import { SimulationParameters_get_filteredDeSer } from 'ftdt/commands/SimulationParameters_get_filteredDeSer';


import { SimulationRun_get_filteredDeSer } from 'ftdt/commands/SimulationRun_get_filteredDeSer';


import { ActivitySample_get_filteredDeSer } from 'ftdt/commands/ActivitySample_get_filteredDeSer';


import { HighBaySnapshot_get_filteredDeSer } from 'ftdt/commands/HighBaySnapshot_get_filteredDeSer';


import { HighBayTwin_get_filteredDeSer } from 'ftdt/commands/HighBayTwin_get_filteredDeSer';


import { MultiProcessingSnapshot_get_filteredDeSer } from 'ftdt/commands/MultiProcessingSnapshot_get_filteredDeSer';


import { MultiProcessingTwin_get_filteredDeSer } from 'ftdt/commands/MultiProcessingTwin_get_filteredDeSer';


import { ConveyorBeltSnapshot_get_filteredDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_get_filteredDeSer';


import { ConveyorBeltTwin_get_filteredDeSer } from 'ftdt/commands/ConveyorBeltTwin_get_filteredDeSer';


import { VacuumGripperSnapshot_get_filteredDeSer } from 'ftdt/commands/VacuumGripperSnapshot_get_filteredDeSer';


import { VacuumGripperTwin_get_filteredDeSer } from 'ftdt/commands/VacuumGripperTwin_get_filteredDeSer';


import { SortingLineSnapshot_get_filteredDeSer } from 'ftdt/commands/SortingLineSnapshot_get_filteredDeSer';


import { SortingLineTwin_get_filteredDeSer } from 'ftdt/commands/SortingLineTwin_get_filteredDeSer';


import { HighBayData_get_filteredDeSer } from 'ftdt/commands/HighBayData_get_filteredDeSer';


import { MultiProcessingData_get_filteredDeSer } from 'ftdt/commands/MultiProcessingData_get_filteredDeSer';


import { ConveyorBeltData_get_filteredDeSer } from 'ftdt/commands/ConveyorBeltData_get_filteredDeSer';


import { VacuumGripperData_get_filteredDeSer } from 'ftdt/commands/VacuumGripperData_get_filteredDeSer';


import { SortingLineData_get_filteredDeSer } from 'ftdt/commands/SortingLineData_get_filteredDeSer';


import { MachineData_get_filteredDeSer } from 'ftdt/commands/MachineData_get_filteredDeSer';


import { Suggestion_removeMachinePowerMultipliersDeSer } from 'ftdt/commands/Suggestion_removeMachinePowerMultipliersDeSer';


import { OptimizationRequest_removeSuggestionsDeSer } from 'ftdt/commands/OptimizationRequest_removeSuggestionsDeSer';


import { SimulationParameters_removeMachinePowerMultipliersDeSer } from 'ftdt/commands/SimulationParameters_removeMachinePowerMultipliersDeSer';


import { SimulationRun_removeResultsDeSer } from 'ftdt/commands/SimulationRun_removeResultsDeSer';


import { SimulationRun_removeEnergySeriesDeSer } from 'ftdt/commands/SimulationRun_removeEnergySeriesDeSer';


import { SimulationRun_removePackagesPerHourDeSer } from 'ftdt/commands/SimulationRun_removePackagesPerHourDeSer';


import { Suggestion_addMachinePowerMultipliersDeSer } from 'ftdt/commands/Suggestion_addMachinePowerMultipliersDeSer';


import { OptimizationRequest_addSuggestionsDeSer } from 'ftdt/commands/OptimizationRequest_addSuggestionsDeSer';


import { SimulationParameters_addMachinePowerMultipliersDeSer } from 'ftdt/commands/SimulationParameters_addMachinePowerMultipliersDeSer';


import { SimulationRun_addResultsDeSer } from 'ftdt/commands/SimulationRun_addResultsDeSer';


import { SimulationRun_addEnergySeriesDeSer } from 'ftdt/commands/SimulationRun_addEnergySeriesDeSer';


import { SimulationRun_addPackagesPerHourDeSer } from 'ftdt/commands/SimulationRun_addPackagesPerHourDeSer';


import { OptimizationService_setLastRequestIdDeSer } from 'ftdt/commands/OptimizationService_setLastRequestIdDeSer';


import { Suggestion_setRequestIdDeSer } from 'ftdt/commands/Suggestion_setRequestIdDeSer';


import { Suggestion_setPackageGenerationIntervalDeSer } from 'ftdt/commands/Suggestion_setPackageGenerationIntervalDeSer';


import { Suggestion_setSpeedMultiplierDeSer } from 'ftdt/commands/Suggestion_setSpeedMultiplierDeSer';


import { Suggestion_setSimulationMinutesDeSer } from 'ftdt/commands/Suggestion_setSimulationMinutesDeSer';


import { Suggestion_setSimulationHoursDeSer } from 'ftdt/commands/Suggestion_setSimulationHoursDeSer';


import { Suggestion_setSimulationDaysDeSer } from 'ftdt/commands/Suggestion_setSimulationDaysDeSer';


import { Suggestion_setGoalDeSer } from 'ftdt/commands/Suggestion_setGoalDeSer';


import { OptimizationRequest_setFixMHighBay01DeSer } from 'ftdt/commands/OptimizationRequest_setFixMHighBay01DeSer';


import { OptimizationRequest_setFixMMultiProcessing01DeSer } from 'ftdt/commands/OptimizationRequest_setFixMMultiProcessing01DeSer';


import { OptimizationRequest_setFixMVacuumGripper01DeSer } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper01DeSer';


import { OptimizationRequest_setFixMConveyorBelt01DeSer } from 'ftdt/commands/OptimizationRequest_setFixMConveyorBelt01DeSer';


import { OptimizationRequest_setFixMVacuumGripper02DeSer } from 'ftdt/commands/OptimizationRequest_setFixMVacuumGripper02DeSer';


import { OptimizationRequest_setFixMSortingLine01DeSer } from 'ftdt/commands/OptimizationRequest_setFixMSortingLine01DeSer';


import { OptimizationRequest_setFixGDeSer } from 'ftdt/commands/OptimizationRequest_setFixGDeSer';


import { OptimizationRequest_setRunIdDeSer } from 'ftdt/commands/OptimizationRequest_setRunIdDeSer';


import { SimulationService_setLastEndedRunIdDeSer } from 'ftdt/commands/SimulationService_setLastEndedRunIdDeSer';


import { SimulationService_setRealThroughputDeSer } from 'ftdt/commands/SimulationService_setRealThroughputDeSer';


import { SimulationService_setAverageLeadTimeSecondsDeSer } from 'ftdt/commands/SimulationService_setAverageLeadTimeSecondsDeSer';


import { SimulationService_setPackagesWhiteDeSer } from 'ftdt/commands/SimulationService_setPackagesWhiteDeSer';


import { SimulationService_setPackagesBlueDeSer } from 'ftdt/commands/SimulationService_setPackagesBlueDeSer';


import { SimulationService_setPackagesRedDeSer } from 'ftdt/commands/SimulationService_setPackagesRedDeSer';


import { SimulationService_setOverheatingEventsDeSer } from 'ftdt/commands/SimulationService_setOverheatingEventsDeSer';


import { SimulationService_setCompletedPackagesDeSer } from 'ftdt/commands/SimulationService_setCompletedPackagesDeSer';


import { SimulationService_setGeneratedPackagesDeSer } from 'ftdt/commands/SimulationService_setGeneratedPackagesDeSer';


import { SimulationService_setExpectedPackagesDeSer } from 'ftdt/commands/SimulationService_setExpectedPackagesDeSer';


import { SimulationService_setTotalSimSecondsDeSer } from 'ftdt/commands/SimulationService_setTotalSimSecondsDeSer';


import { SimulationService_setElapsedSimSecondsDeSer } from 'ftdt/commands/SimulationService_setElapsedSimSecondsDeSer';


import { SimulationService_setStatusMessageDeSer } from 'ftdt/commands/SimulationService_setStatusMessageDeSer';


import { SimulationService_setActiveRunIdDeSer } from 'ftdt/commands/SimulationService_setActiveRunIdDeSer';


import { SimulationService_setRunActiveDeSer } from 'ftdt/commands/SimulationService_setRunActiveDeSer';


import { SimPackage_setCompletedDeSer } from 'ftdt/commands/SimPackage_setCompletedDeSer';


import { SimPackage_setProgressPercentDeSer } from 'ftdt/commands/SimPackage_setProgressPercentDeSer';


import { SimPackage_setMachineNameDeSer } from 'ftdt/commands/SimPackage_setMachineNameDeSer';


import { SimPackage_setColourDeSer } from 'ftdt/commands/SimPackage_setColourDeSer';


import { SimPackage_setPackageIdDeSer } from 'ftdt/commands/SimPackage_setPackageIdDeSer';


import { SimulatedSample_setRunningDeSer } from 'ftdt/commands/SimulatedSample_setRunningDeSer';


import { SimulatedSample_setTimestampDeSer } from 'ftdt/commands/SimulatedSample_setTimestampDeSer';


import { SimulatedSample_setMachineNameDeSer } from 'ftdt/commands/SimulatedSample_setMachineNameDeSer';


import { SimulatedTwin_setOverheatingCounterDeSer } from 'ftdt/commands/SimulatedTwin_setOverheatingCounterDeSer';


import { SimulatedTwin_setOverloadPercentDeSer } from 'ftdt/commands/SimulatedTwin_setOverloadPercentDeSer';


import { SimulatedTwin_setHeatLevelDeSer } from 'ftdt/commands/SimulatedTwin_setHeatLevelDeSer';


import { SimulatedTwin_setStateNameDeSer } from 'ftdt/commands/SimulatedTwin_setStateNameDeSer';


import { SimulatedTwin_setStateDeSer } from 'ftdt/commands/SimulatedTwin_setStateDeSer';


import { SimulatedTwin_setMachineNameDeSer } from 'ftdt/commands/SimulatedTwin_setMachineNameDeSer';


import { MachineResult_setProcessedStepsDeSer } from 'ftdt/commands/MachineResult_setProcessedStepsDeSer';


import { MachineResult_setOverheatingCounterDeSer } from 'ftdt/commands/MachineResult_setOverheatingCounterDeSer';


import { MachineResult_setEnergyDeSer } from 'ftdt/commands/MachineResult_setEnergyDeSer';


import { MachineResult_setMachineNameDeSer } from 'ftdt/commands/MachineResult_setMachineNameDeSer';


import { SimulationParameters_setPackageGenerationIntervalDeSer } from 'ftdt/commands/SimulationParameters_setPackageGenerationIntervalDeSer';


import { SimulationParameters_setSpeedMultiplierDeSer } from 'ftdt/commands/SimulationParameters_setSpeedMultiplierDeSer';


import { SimulationParameters_setSimulationMinutesDeSer } from 'ftdt/commands/SimulationParameters_setSimulationMinutesDeSer';


import { SimulationParameters_setSimulationHoursDeSer } from 'ftdt/commands/SimulationParameters_setSimulationHoursDeSer';


import { SimulationParameters_setSimulationDaysDeSer } from 'ftdt/commands/SimulationParameters_setSimulationDaysDeSer';


import { SimulationRun_setParamsDeSer } from 'ftdt/commands/SimulationRun_setParamsDeSer';


import { SimulationRun_setRunningDeSer } from 'ftdt/commands/SimulationRun_setRunningDeSer';


import { SimulationRun_setTotalEnergyDeSer } from 'ftdt/commands/SimulationRun_setTotalEnergyDeSer';


import { SimulationRun_setRealTimePerPackageDeSer } from 'ftdt/commands/SimulationRun_setRealTimePerPackageDeSer';


import { SimulationRun_setEstimatedTimePerPackageDeSer } from 'ftdt/commands/SimulationRun_setEstimatedTimePerPackageDeSer';


import { SimulationRun_setRealThroughputDeSer } from 'ftdt/commands/SimulationRun_setRealThroughputDeSer';


import { SimulationRun_setEstimatedThroughputDeSer } from 'ftdt/commands/SimulationRun_setEstimatedThroughputDeSer';


import { SimulationRun_setGeneratedPackagesDeSer } from 'ftdt/commands/SimulationRun_setGeneratedPackagesDeSer';


import { SimulationRun_setExpectedPackagesDeSer } from 'ftdt/commands/SimulationRun_setExpectedPackagesDeSer';


import { SimulationRun_setVectorMHighBay01DeSer } from 'ftdt/commands/SimulationRun_setVectorMHighBay01DeSer';


import { SimulationRun_setVectorMMultiProcessing01DeSer } from 'ftdt/commands/SimulationRun_setVectorMMultiProcessing01DeSer';


import { SimulationRun_setVectorMVacuumGripper01DeSer } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper01DeSer';


import { SimulationRun_setVectorMConveyorBelt01DeSer } from 'ftdt/commands/SimulationRun_setVectorMConveyorBelt01DeSer';


import { SimulationRun_setVectorMVacuumGripper02DeSer } from 'ftdt/commands/SimulationRun_setVectorMVacuumGripper02DeSer';


import { SimulationRun_setVectorMSortingLine01DeSer } from 'ftdt/commands/SimulationRun_setVectorMSortingLine01DeSer';


import { SimulationRun_setVectorGDeSer } from 'ftdt/commands/SimulationRun_setVectorGDeSer';


import { SimulationRun_setDurationDeSer } from 'ftdt/commands/SimulationRun_setDurationDeSer';


import { SimulationRun_setTimeEndedDeSer } from 'ftdt/commands/SimulationRun_setTimeEndedDeSer';


import { SimulationRun_setTimeCreatedDeSer } from 'ftdt/commands/SimulationRun_setTimeCreatedDeSer';


import { SimulationRun_setNameDeSer } from 'ftdt/commands/SimulationRun_setNameDeSer';


import { ActivitySample_setRunningDeSer } from 'ftdt/commands/ActivitySample_setRunningDeSer';


import { ActivitySample_setTimestampDeSer } from 'ftdt/commands/ActivitySample_setTimestampDeSer';


import { ActivitySample_setMachineNameDeSer } from 'ftdt/commands/ActivitySample_setMachineNameDeSer';


import { HighBaySnapshot_setTimestampDeSer } from 'ftdt/commands/HighBaySnapshot_setTimestampDeSer';


import { HighBaySnapshot_setStateDeSer } from 'ftdt/commands/HighBaySnapshot_setStateDeSer';


import { HighBaySnapshot_setMachineNameDeSer } from 'ftdt/commands/HighBaySnapshot_setMachineNameDeSer';


import { HighBaySnapshot_setHeightDeSer } from 'ftdt/commands/HighBaySnapshot_setHeightDeSer';


import { HighBaySnapshot_setHorizontalDeSer } from 'ftdt/commands/HighBaySnapshot_setHorizontalDeSer';


import { HighBaySnapshot_setConveyorBackwardDeSer } from 'ftdt/commands/HighBaySnapshot_setConveyorBackwardDeSer';


import { HighBaySnapshot_setConveyorForwardDeSer } from 'ftdt/commands/HighBaySnapshot_setConveyorForwardDeSer';


import { HighBaySnapshot_setCantileverDownDeSer } from 'ftdt/commands/HighBaySnapshot_setCantileverDownDeSer';


import { HighBaySnapshot_setCantileverUpDeSer } from 'ftdt/commands/HighBaySnapshot_setCantileverUpDeSer';


import { HighBaySnapshot_setCantileverBackwardDeSer } from 'ftdt/commands/HighBaySnapshot_setCantileverBackwardDeSer';


import { HighBaySnapshot_setCantileverForwardDeSer } from 'ftdt/commands/HighBaySnapshot_setCantileverForwardDeSer';


import { HighBayTwin_setTimestampDeSer } from 'ftdt/commands/HighBayTwin_setTimestampDeSer';


import { HighBayTwin_setStateDeSer } from 'ftdt/commands/HighBayTwin_setStateDeSer';


import { HighBayTwin_setMachineNameDeSer } from 'ftdt/commands/HighBayTwin_setMachineNameDeSer';


import { HighBayTwin_setHeightDeSer } from 'ftdt/commands/HighBayTwin_setHeightDeSer';


import { HighBayTwin_setHorizontalDeSer } from 'ftdt/commands/HighBayTwin_setHorizontalDeSer';


import { HighBayTwin_setConveyorBackwardDeSer } from 'ftdt/commands/HighBayTwin_setConveyorBackwardDeSer';


import { HighBayTwin_setConveyorForwardDeSer } from 'ftdt/commands/HighBayTwin_setConveyorForwardDeSer';


import { HighBayTwin_setCantileverDownDeSer } from 'ftdt/commands/HighBayTwin_setCantileverDownDeSer';


import { HighBayTwin_setCantileverUpDeSer } from 'ftdt/commands/HighBayTwin_setCantileverUpDeSer';


import { HighBayTwin_setCantileverBackwardDeSer } from 'ftdt/commands/HighBayTwin_setCantileverBackwardDeSer';


import { HighBayTwin_setCantileverForwardDeSer } from 'ftdt/commands/HighBayTwin_setCantileverForwardDeSer';


import { MultiProcessingSnapshot_setTimestampDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setTimestampDeSer';


import { MultiProcessingSnapshot_setStateDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setStateDeSer';


import { MultiProcessingSnapshot_setMachineNameDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setMachineNameDeSer';


import { MultiProcessingSnapshot_setCompressorOnDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setCompressorOnDeSer';


import { MultiProcessingSnapshot_setOvenLightDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setOvenLightDeSer';


import { MultiProcessingSnapshot_setSensOvenDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setSensOvenDeSer';


import { MultiProcessingSnapshot_setTurntablePosSawDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosSawDeSer';


import { MultiProcessingSnapshot_setTurntablePosBeltDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosBeltDeSer';


import { MultiProcessingSnapshot_setTurntablePosVacuumDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setTurntablePosVacuumDeSer';


import { MultiProcessingSnapshot_setGripperPositionDeSer } from 'ftdt/commands/MultiProcessingSnapshot_setGripperPositionDeSer';


import { MultiProcessingTwin_setTimestampDeSer } from 'ftdt/commands/MultiProcessingTwin_setTimestampDeSer';


import { MultiProcessingTwin_setStateDeSer } from 'ftdt/commands/MultiProcessingTwin_setStateDeSer';


import { MultiProcessingTwin_setMachineNameDeSer } from 'ftdt/commands/MultiProcessingTwin_setMachineNameDeSer';


import { MultiProcessingTwin_setCompressorOnDeSer } from 'ftdt/commands/MultiProcessingTwin_setCompressorOnDeSer';


import { MultiProcessingTwin_setOvenLightDeSer } from 'ftdt/commands/MultiProcessingTwin_setOvenLightDeSer';


import { MultiProcessingTwin_setSensOvenDeSer } from 'ftdt/commands/MultiProcessingTwin_setSensOvenDeSer';


import { MultiProcessingTwin_setTurntablePosSawDeSer } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosSawDeSer';


import { MultiProcessingTwin_setTurntablePosBeltDeSer } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosBeltDeSer';


import { MultiProcessingTwin_setTurntablePosVacuumDeSer } from 'ftdt/commands/MultiProcessingTwin_setTurntablePosVacuumDeSer';


import { MultiProcessingTwin_setGripperPositionDeSer } from 'ftdt/commands/MultiProcessingTwin_setGripperPositionDeSer';


import { ConveyorBeltSnapshot_setTimestampDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_setTimestampDeSer';


import { ConveyorBeltSnapshot_setStateDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_setStateDeSer';


import { ConveyorBeltSnapshot_setMachineNameDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_setMachineNameDeSer';


import { ConveyorBeltSnapshot_setConveyorRunningDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_setConveyorRunningDeSer';


import { ConveyorBeltSnapshot_setForwardDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_setForwardDeSer';


import { ConveyorBeltTwin_setTimestampDeSer } from 'ftdt/commands/ConveyorBeltTwin_setTimestampDeSer';


import { ConveyorBeltTwin_setStateDeSer } from 'ftdt/commands/ConveyorBeltTwin_setStateDeSer';


import { ConveyorBeltTwin_setMachineNameDeSer } from 'ftdt/commands/ConveyorBeltTwin_setMachineNameDeSer';


import { ConveyorBeltTwin_setConveyorRunningDeSer } from 'ftdt/commands/ConveyorBeltTwin_setConveyorRunningDeSer';


import { ConveyorBeltTwin_setForwardDeSer } from 'ftdt/commands/ConveyorBeltTwin_setForwardDeSer';


import { VacuumGripperSnapshot_setTimestampDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setTimestampDeSer';


import { VacuumGripperSnapshot_setStateDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setStateDeSer';


import { VacuumGripperSnapshot_setMachineNameDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setMachineNameDeSer';


import { VacuumGripperSnapshot_setForwardDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setForwardDeSer';


import { VacuumGripperSnapshot_setHeightDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setHeightDeSer';


import { VacuumGripperSnapshot_setRotationDeSer } from 'ftdt/commands/VacuumGripperSnapshot_setRotationDeSer';


import { VacuumGripperTwin_setTimestampDeSer } from 'ftdt/commands/VacuumGripperTwin_setTimestampDeSer';


import { VacuumGripperTwin_setStateDeSer } from 'ftdt/commands/VacuumGripperTwin_setStateDeSer';


import { VacuumGripperTwin_setMachineNameDeSer } from 'ftdt/commands/VacuumGripperTwin_setMachineNameDeSer';


import { VacuumGripperTwin_setForwardDeSer } from 'ftdt/commands/VacuumGripperTwin_setForwardDeSer';


import { VacuumGripperTwin_setHeightDeSer } from 'ftdt/commands/VacuumGripperTwin_setHeightDeSer';


import { VacuumGripperTwin_setRotationDeSer } from 'ftdt/commands/VacuumGripperTwin_setRotationDeSer';


import { SortingLineSnapshot_setTimestampDeSer } from 'ftdt/commands/SortingLineSnapshot_setTimestampDeSer';


import { SortingLineSnapshot_setStateDeSer } from 'ftdt/commands/SortingLineSnapshot_setStateDeSer';


import { SortingLineSnapshot_setMachineNameDeSer } from 'ftdt/commands/SortingLineSnapshot_setMachineNameDeSer';


import { SortingLineSnapshot_setEjectedToBranchDeSer } from 'ftdt/commands/SortingLineSnapshot_setEjectedToBranchDeSer';


import { SortingLineSnapshot_setColorPresentDeSer } from 'ftdt/commands/SortingLineSnapshot_setColorPresentDeSer';


import { SortingLineSnapshot_setConveyorRunningDeSer } from 'ftdt/commands/SortingLineSnapshot_setConveyorRunningDeSer';


import { SortingLineTwin_setTimestampDeSer } from 'ftdt/commands/SortingLineTwin_setTimestampDeSer';


import { SortingLineTwin_setStateDeSer } from 'ftdt/commands/SortingLineTwin_setStateDeSer';


import { SortingLineTwin_setMachineNameDeSer } from 'ftdt/commands/SortingLineTwin_setMachineNameDeSer';


import { SortingLineTwin_setEjectedToBranchDeSer } from 'ftdt/commands/SortingLineTwin_setEjectedToBranchDeSer';


import { SortingLineTwin_setColorPresentDeSer } from 'ftdt/commands/SortingLineTwin_setColorPresentDeSer';


import { SortingLineTwin_setConveyorRunningDeSer } from 'ftdt/commands/SortingLineTwin_setConveyorRunningDeSer';


import { LoadAllOptimizationServiceWithIDsDeSer } from 'ftdt/commands/LoadAllOptimizationServiceWithIDsDeSer';


import { LoadAllSuggestionWithIDsDeSer } from 'ftdt/commands/LoadAllSuggestionWithIDsDeSer';


import { LoadAllOptimizationRequestWithIDsDeSer } from 'ftdt/commands/LoadAllOptimizationRequestWithIDsDeSer';


import { LoadAllSimulationServiceWithIDsDeSer } from 'ftdt/commands/LoadAllSimulationServiceWithIDsDeSer';


import { LoadAllSimPackageWithIDsDeSer } from 'ftdt/commands/LoadAllSimPackageWithIDsDeSer';


import { LoadAllSimulatedSampleWithIDsDeSer } from 'ftdt/commands/LoadAllSimulatedSampleWithIDsDeSer';


import { LoadAllSimulatedTwinWithIDsDeSer } from 'ftdt/commands/LoadAllSimulatedTwinWithIDsDeSer';


import { LoadAllMachineResultWithIDsDeSer } from 'ftdt/commands/LoadAllMachineResultWithIDsDeSer';


import { LoadAllSimulationParametersWithIDsDeSer } from 'ftdt/commands/LoadAllSimulationParametersWithIDsDeSer';


import { LoadAllSimulationRunWithIDsDeSer } from 'ftdt/commands/LoadAllSimulationRunWithIDsDeSer';


import { LoadAllActivitySampleWithIDsDeSer } from 'ftdt/commands/LoadAllActivitySampleWithIDsDeSer';


import { LoadAllHighBaySnapshotWithIDsDeSer } from 'ftdt/commands/LoadAllHighBaySnapshotWithIDsDeSer';


import { LoadAllHighBayTwinWithIDsDeSer } from 'ftdt/commands/LoadAllHighBayTwinWithIDsDeSer';


import { LoadAllMultiProcessingSnapshotWithIDsDeSer } from 'ftdt/commands/LoadAllMultiProcessingSnapshotWithIDsDeSer';


import { LoadAllMultiProcessingTwinWithIDsDeSer } from 'ftdt/commands/LoadAllMultiProcessingTwinWithIDsDeSer';


import { LoadAllConveyorBeltSnapshotWithIDsDeSer } from 'ftdt/commands/LoadAllConveyorBeltSnapshotWithIDsDeSer';


import { LoadAllConveyorBeltTwinWithIDsDeSer } from 'ftdt/commands/LoadAllConveyorBeltTwinWithIDsDeSer';


import { LoadAllVacuumGripperSnapshotWithIDsDeSer } from 'ftdt/commands/LoadAllVacuumGripperSnapshotWithIDsDeSer';


import { LoadAllVacuumGripperTwinWithIDsDeSer } from 'ftdt/commands/LoadAllVacuumGripperTwinWithIDsDeSer';


import { LoadAllSortingLineSnapshotWithIDsDeSer } from 'ftdt/commands/LoadAllSortingLineSnapshotWithIDsDeSer';


import { LoadAllSortingLineTwinWithIDsDeSer } from 'ftdt/commands/LoadAllSortingLineTwinWithIDsDeSer';


import { LoadAllHighBayDataWithIDsDeSer } from 'ftdt/commands/LoadAllHighBayDataWithIDsDeSer';


import { LoadAllMultiProcessingDataWithIDsDeSer } from 'ftdt/commands/LoadAllMultiProcessingDataWithIDsDeSer';


import { LoadAllConveyorBeltDataWithIDsDeSer } from 'ftdt/commands/LoadAllConveyorBeltDataWithIDsDeSer';


import { LoadAllVacuumGripperDataWithIDsDeSer } from 'ftdt/commands/LoadAllVacuumGripperDataWithIDsDeSer';


import { LoadAllSortingLineDataWithIDsDeSer } from 'ftdt/commands/LoadAllSortingLineDataWithIDsDeSer';


import { LoadAllMachineDataWithIDsDeSer } from 'ftdt/commands/LoadAllMachineDataWithIDsDeSer';


import { OptimizationService_getDeSer } from 'ftdt/commands/OptimizationService_getDeSer';


import { Suggestion_getDeSer } from 'ftdt/commands/Suggestion_getDeSer';


import { OptimizationRequest_getDeSer } from 'ftdt/commands/OptimizationRequest_getDeSer';


import { SimulationService_getDeSer } from 'ftdt/commands/SimulationService_getDeSer';


import { SimPackage_getDeSer } from 'ftdt/commands/SimPackage_getDeSer';


import { SimulatedSample_getDeSer } from 'ftdt/commands/SimulatedSample_getDeSer';


import { SimulatedTwin_getDeSer } from 'ftdt/commands/SimulatedTwin_getDeSer';


import { MachineResult_getDeSer } from 'ftdt/commands/MachineResult_getDeSer';


import { SimulationParameters_getDeSer } from 'ftdt/commands/SimulationParameters_getDeSer';


import { SimulationRun_getDeSer } from 'ftdt/commands/SimulationRun_getDeSer';


import { ActivitySample_getDeSer } from 'ftdt/commands/ActivitySample_getDeSer';


import { HighBaySnapshot_getDeSer } from 'ftdt/commands/HighBaySnapshot_getDeSer';


import { HighBayTwin_getDeSer } from 'ftdt/commands/HighBayTwin_getDeSer';


import { MultiProcessingSnapshot_getDeSer } from 'ftdt/commands/MultiProcessingSnapshot_getDeSer';


import { MultiProcessingTwin_getDeSer } from 'ftdt/commands/MultiProcessingTwin_getDeSer';


import { ConveyorBeltSnapshot_getDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_getDeSer';


import { ConveyorBeltTwin_getDeSer } from 'ftdt/commands/ConveyorBeltTwin_getDeSer';


import { VacuumGripperSnapshot_getDeSer } from 'ftdt/commands/VacuumGripperSnapshot_getDeSer';


import { VacuumGripperTwin_getDeSer } from 'ftdt/commands/VacuumGripperTwin_getDeSer';


import { SortingLineSnapshot_getDeSer } from 'ftdt/commands/SortingLineSnapshot_getDeSer';


import { SortingLineTwin_getDeSer } from 'ftdt/commands/SortingLineTwin_getDeSer';


import { HighBayData_getDeSer } from 'ftdt/commands/HighBayData_getDeSer';


import { MultiProcessingData_getDeSer } from 'ftdt/commands/MultiProcessingData_getDeSer';


import { ConveyorBeltData_getDeSer } from 'ftdt/commands/ConveyorBeltData_getDeSer';


import { VacuumGripperData_getDeSer } from 'ftdt/commands/VacuumGripperData_getDeSer';


import { SortingLineData_getDeSer } from 'ftdt/commands/SortingLineData_getDeSer';


import { MachineData_getDeSer } from 'ftdt/commands/MachineData_getDeSer';


import { OptimizationService_deleteDeSer } from 'ftdt/commands/OptimizationService_deleteDeSer';


import { Suggestion_deleteDeSer } from 'ftdt/commands/Suggestion_deleteDeSer';


import { OptimizationRequest_deleteDeSer } from 'ftdt/commands/OptimizationRequest_deleteDeSer';


import { SimulationService_deleteDeSer } from 'ftdt/commands/SimulationService_deleteDeSer';


import { SimPackage_deleteDeSer } from 'ftdt/commands/SimPackage_deleteDeSer';


import { SimulatedSample_deleteDeSer } from 'ftdt/commands/SimulatedSample_deleteDeSer';


import { SimulatedTwin_deleteDeSer } from 'ftdt/commands/SimulatedTwin_deleteDeSer';


import { MachineResult_deleteDeSer } from 'ftdt/commands/MachineResult_deleteDeSer';


import { SimulationParameters_deleteDeSer } from 'ftdt/commands/SimulationParameters_deleteDeSer';


import { SimulationRun_deleteDeSer } from 'ftdt/commands/SimulationRun_deleteDeSer';


import { ActivitySample_deleteDeSer } from 'ftdt/commands/ActivitySample_deleteDeSer';


import { HighBaySnapshot_deleteDeSer } from 'ftdt/commands/HighBaySnapshot_deleteDeSer';


import { HighBayTwin_deleteDeSer } from 'ftdt/commands/HighBayTwin_deleteDeSer';


import { MultiProcessingSnapshot_deleteDeSer } from 'ftdt/commands/MultiProcessingSnapshot_deleteDeSer';


import { MultiProcessingTwin_deleteDeSer } from 'ftdt/commands/MultiProcessingTwin_deleteDeSer';


import { ConveyorBeltSnapshot_deleteDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_deleteDeSer';


import { ConveyorBeltTwin_deleteDeSer } from 'ftdt/commands/ConveyorBeltTwin_deleteDeSer';


import { VacuumGripperSnapshot_deleteDeSer } from 'ftdt/commands/VacuumGripperSnapshot_deleteDeSer';


import { VacuumGripperTwin_deleteDeSer } from 'ftdt/commands/VacuumGripperTwin_deleteDeSer';


import { SortingLineSnapshot_deleteDeSer } from 'ftdt/commands/SortingLineSnapshot_deleteDeSer';


import { SortingLineTwin_deleteDeSer } from 'ftdt/commands/SortingLineTwin_deleteDeSer';


import { OptimizationService_createDeSer } from 'ftdt/commands/OptimizationService_createDeSer';


import { Suggestion_createDeSer } from 'ftdt/commands/Suggestion_createDeSer';


import { OptimizationRequest_createDeSer } from 'ftdt/commands/OptimizationRequest_createDeSer';


import { SimulationService_createDeSer } from 'ftdt/commands/SimulationService_createDeSer';


import { SimPackage_createDeSer } from 'ftdt/commands/SimPackage_createDeSer';


import { SimulatedSample_createDeSer } from 'ftdt/commands/SimulatedSample_createDeSer';


import { SimulatedTwin_createDeSer } from 'ftdt/commands/SimulatedTwin_createDeSer';


import { MachineResult_createDeSer } from 'ftdt/commands/MachineResult_createDeSer';


import { SimulationParameters_createDeSer } from 'ftdt/commands/SimulationParameters_createDeSer';


import { SimulationRun_createDeSer } from 'ftdt/commands/SimulationRun_createDeSer';


import { ActivitySample_createDeSer } from 'ftdt/commands/ActivitySample_createDeSer';


import { HighBaySnapshot_createDeSer } from 'ftdt/commands/HighBaySnapshot_createDeSer';


import { HighBayTwin_createDeSer } from 'ftdt/commands/HighBayTwin_createDeSer';


import { MultiProcessingSnapshot_createDeSer } from 'ftdt/commands/MultiProcessingSnapshot_createDeSer';


import { MultiProcessingTwin_createDeSer } from 'ftdt/commands/MultiProcessingTwin_createDeSer';


import { ConveyorBeltSnapshot_createDeSer } from 'ftdt/commands/ConveyorBeltSnapshot_createDeSer';


import { ConveyorBeltTwin_createDeSer } from 'ftdt/commands/ConveyorBeltTwin_createDeSer';


import { VacuumGripperSnapshot_createDeSer } from 'ftdt/commands/VacuumGripperSnapshot_createDeSer';


import { VacuumGripperTwin_createDeSer } from 'ftdt/commands/VacuumGripperTwin_createDeSer';


import { SortingLineSnapshot_createDeSer } from 'ftdt/commands/SortingLineSnapshot_createDeSer';


import { SortingLineTwin_createDeSer } from 'ftdt/commands/SortingLineTwin_createDeSer';


import { GetFreeGemIdRequestDeSer } from 'ftdt/commands/GetFreeGemIdRequestDeSer';

