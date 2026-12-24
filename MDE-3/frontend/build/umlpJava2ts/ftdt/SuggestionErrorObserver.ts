/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SuggestionErrorObserver {
    notifyGoalInvalid(suggestion: Suggestion, msg: string);

    notifySimulationDaysInvalid(suggestion: Suggestion, msg: string);

    notifySimulationHoursInvalid(suggestion: Suggestion, msg: string);

    notifySimulationMinutesInvalid(suggestion: Suggestion, msg: string);

    notifySpeedMultiplierInvalid(suggestion: Suggestion, msg: string);

    notifyPackageGenerationIntervalInvalid(suggestion: Suggestion, msg: string);

    notifyMachinePowerMultipliersInvalid(suggestion: Suggestion, msg: string);

    notifyRequestIdInvalid(suggestion: Suggestion, msg: string);
}



import { Suggestion } from 'ftdt/Suggestion';

