/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimVacuumGripperErrorObserver {
    notifyItemGrabbedInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyNameInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyCurrentStateInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyRunningInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyActionLogInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyConfigInvalid(simVacuumGripper: SimVacuumGripper, msg: string);

    notifyResultInvalid(simVacuumGripper: SimVacuumGripper, msg: string);
}



import { SimVacuumGripper } from 'dtps/SimVacuumGripper';

