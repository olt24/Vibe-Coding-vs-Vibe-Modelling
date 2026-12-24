/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimVacuumGripperObserver extends SimMachineObserver {
    notifySetItemGrabbed(simVacuumGripper: SimVacuumGripper, oldValue: boolean, o: boolean);

    maybeNotifySetItemGrabbed(simVacuumGripper: SimVacuumGripper, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simVacuumGripper?: any);

    maybeNotifyBuild(simVacuumGripper?: any, scope?: any);
}



import { SimVacuumGripper } from 'dtps/SimVacuumGripper';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

