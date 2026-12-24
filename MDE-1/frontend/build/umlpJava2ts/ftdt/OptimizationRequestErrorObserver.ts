/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface OptimizationRequestErrorObserver {
    notifyRunIdInvalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixGInvalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMSortingLine01Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMVacuumGripper02Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMConveyorBelt01Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMVacuumGripper01Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMMultiProcessing01Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifyFixMHighBay01Invalid(optimizationRequest: OptimizationRequest, msg: string);

    notifySuggestionsInvalid(optimizationRequest: OptimizationRequest, msg: string);
}



import { OptimizationRequest } from 'ftdt/OptimizationRequest';

