/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulationParametersErrorObserver {
    notifySimulationDaysInvalid(simulationParameters: SimulationParameters, msg: string);

    notifySimulationHoursInvalid(simulationParameters: SimulationParameters, msg: string);

    notifySimulationMinutesInvalid(simulationParameters: SimulationParameters, msg: string);

    notifySpeedMultiplierInvalid(simulationParameters: SimulationParameters, msg: string);

    notifyPackageGenerationIntervalInvalid(simulationParameters: SimulationParameters, msg: string);

    notifyMachinePowerMultipliersInvalid(simulationParameters: SimulationParameters, msg: string);
}



import { SimulationParameters } from 'ftdt/SimulationParameters';

