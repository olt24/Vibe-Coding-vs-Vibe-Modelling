/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimConveyorBeltErrorObserver {
    notifyNameInvalid(simConveyorBelt: SimConveyorBelt, msg: string);

    notifyCurrentStateInvalid(simConveyorBelt: SimConveyorBelt, msg: string);

    notifyRunningInvalid(simConveyorBelt: SimConveyorBelt, msg: string);

    notifyActionLogInvalid(simConveyorBelt: SimConveyorBelt, msg: string);

    notifyConfigInvalid(simConveyorBelt: SimConveyorBelt, msg: string);

    notifyResultInvalid(simConveyorBelt: SimConveyorBelt, msg: string);
}



import { SimConveyorBelt } from 'dtps/SimConveyorBelt';

