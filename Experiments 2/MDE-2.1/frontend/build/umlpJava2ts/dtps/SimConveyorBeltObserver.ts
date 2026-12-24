/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimConveyorBeltObserver extends SimMachineObserver {
    getScope(): NotificationScope;

    notifyBuild(simConveyorBelt?: any);

    maybeNotifyBuild(simConveyorBelt?: any, scope?: any);
}



import { SimConveyorBelt } from 'dtps/SimConveyorBelt';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

