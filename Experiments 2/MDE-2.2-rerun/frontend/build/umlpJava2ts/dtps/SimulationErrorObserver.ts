/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulationErrorObserver {
    notifySimulationIdInvalid(simulation: Simulation, msg: string);

    notifyNameInvalid(simulation: Simulation, msg: string);

    notifyStateInvalid(simulation: Simulation, msg: string);

    notifyFailureReasonInvalid(simulation: Simulation, msg: string);

    notifyFullSimulationInvalid(simulation: Simulation, msg: string);

    notifyMachineKeysInvalid(simulation: Simulation, msg: string);

    notifyStartTimeInvalid(simulation: Simulation, msg: string);

    notifyDurationInvalid(simulation: Simulation, msg: string);

    notifyTotalConsumptionInvalid(simulation: Simulation, msg: string);

    notifyAvgConsumptionInvalid(simulation: Simulation, msg: string);

    notifyCountMachinesInvalid(simulation: Simulation, msg: string);

    notifyConfigInvalid(simulation: Simulation, msg: string);

    notifySlotsInvalid(simulation: Simulation, msg: string);
}



import { Simulation } from 'dtps/Simulation';

