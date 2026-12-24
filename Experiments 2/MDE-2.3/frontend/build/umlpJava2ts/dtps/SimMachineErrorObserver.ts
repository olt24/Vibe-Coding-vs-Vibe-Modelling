/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimMachineErrorObserver {
    notifyNameInvalid(simMachine: SimMachine, msg: string);

    notifyCurrentStateInvalid(simMachine: SimMachine, msg: string);

    notifyRunningInvalid(simMachine: SimMachine, msg: string);

    notifyActionLogInvalid(simMachine: SimMachine, msg: string);

    notifyConfigInvalid(simMachine: SimMachine, msg: string);

    notifyResultInvalid(simMachine: SimMachine, msg: string);
}



import { SimMachine } from 'dtps/SimMachine';

