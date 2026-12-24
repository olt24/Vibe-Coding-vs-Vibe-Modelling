/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulationServiceErrorObserver {
    notifyRunActiveInvalid(simulationService: SimulationService, msg: string);

    notifyActiveRunIdInvalid(simulationService: SimulationService, msg: string);

    notifyStatusMessageInvalid(simulationService: SimulationService, msg: string);

    notifyElapsedSimSecondsInvalid(simulationService: SimulationService, msg: string);

    notifyTotalSimSecondsInvalid(simulationService: SimulationService, msg: string);

    notifyExpectedPackagesInvalid(simulationService: SimulationService, msg: string);

    notifyGeneratedPackagesInvalid(simulationService: SimulationService, msg: string);

    notifyCompletedPackagesInvalid(simulationService: SimulationService, msg: string);

    notifyOverheatingEventsInvalid(simulationService: SimulationService, msg: string);

    notifyPackagesRedInvalid(simulationService: SimulationService, msg: string);

    notifyPackagesBlueInvalid(simulationService: SimulationService, msg: string);

    notifyPackagesWhiteInvalid(simulationService: SimulationService, msg: string);

    notifyAverageLeadTimeSecondsInvalid(simulationService: SimulationService, msg: string);

    notifyRealThroughputInvalid(simulationService: SimulationService, msg: string);

    notifyLastEndedRunIdInvalid(simulationService: SimulationService, msg: string);
}



import { SimulationService } from 'ftdt/SimulationService';

