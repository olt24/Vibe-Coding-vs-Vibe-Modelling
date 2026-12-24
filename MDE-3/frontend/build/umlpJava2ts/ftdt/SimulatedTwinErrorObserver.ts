/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimulatedTwinErrorObserver {
    notifyMachineNameInvalid(simulatedTwin: SimulatedTwin, msg: string);

    notifyStateInvalid(simulatedTwin: SimulatedTwin, msg: string);

    notifyStateNameInvalid(simulatedTwin: SimulatedTwin, msg: string);

    notifyHeatLevelInvalid(simulatedTwin: SimulatedTwin, msg: string);

    notifyOverloadPercentInvalid(simulatedTwin: SimulatedTwin, msg: string);

    notifyOverheatingCounterInvalid(simulatedTwin: SimulatedTwin, msg: string);
}



import { SimulatedTwin } from 'ftdt/SimulatedTwin';

