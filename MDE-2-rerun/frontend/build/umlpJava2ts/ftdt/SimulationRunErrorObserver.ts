/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulationRunErrorObserver {
    notifyNameInvalid(simulationRun: SimulationRun, msg: string);

    notifyTimeCreatedInvalid(simulationRun: SimulationRun, msg: string);

    notifyTimeEndedInvalid(simulationRun: SimulationRun, msg: string);

    notifyDurationInvalid(simulationRun: SimulationRun, msg: string);

    notifyVectorGInvalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMSortingLine01Invalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMVacuumGripper02Invalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMConveyorBelt01Invalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMVacuumGripper01Invalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMMultiProcessing01Invalid(simulationRun: SimulationRun, msg: string);

    notifyVectorMHighBay01Invalid(simulationRun: SimulationRun, msg: string);

    notifyExpectedPackagesInvalid(simulationRun: SimulationRun, msg: string);

    notifyGeneratedPackagesInvalid(simulationRun: SimulationRun, msg: string);

    notifyEstimatedThroughputInvalid(simulationRun: SimulationRun, msg: string);

    notifyRealThroughputInvalid(simulationRun: SimulationRun, msg: string);

    notifyEstimatedTimePerPackageInvalid(simulationRun: SimulationRun, msg: string);

    notifyRealTimePerPackageInvalid(simulationRun: SimulationRun, msg: string);

    notifyPackagesPerHourInvalid(simulationRun: SimulationRun, msg: string);

    notifyTotalEnergyInvalid(simulationRun: SimulationRun, msg: string);

    notifyEnergySeriesInvalid(simulationRun: SimulationRun, msg: string);

    notifyEnergySeriesMinutesInvalid(simulationRun: SimulationRun, msg: string);

    notifyRunningInvalid(simulationRun: SimulationRun, msg: string);

    notifyParamsInvalid(simulationRun: SimulationRun, msg: string);

    notifyResultsInvalid(simulationRun: SimulationRun, msg: string);
}



import { SimulationRun } from 'ftdt/SimulationRun';

