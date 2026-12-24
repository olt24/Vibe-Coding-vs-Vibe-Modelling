/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimMultiProcessingObserver extends SimMachineObserver {
    notifySetOvenLight(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetOvenLight(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetItemInOven(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetItemInOven(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetSawRunning(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean);

    maybeNotifySetSawRunning(simMultiProcessing: SimMultiProcessing, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetTurntablePosition(simMultiProcessing: SimMultiProcessing, oldValue: SimTurntablePosition, o: SimTurntablePosition);

    maybeNotifySetTurntablePosition(simMultiProcessing: SimMultiProcessing, oldValue: SimTurntablePosition, o: SimTurntablePosition, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simMultiProcessing?: any);

    maybeNotifyBuild(simMultiProcessing?: any, scope?: any);
}



import { SimMultiProcessing } from 'dtps/SimMultiProcessing';


import { SimTurntablePosition } from 'dtps/SimTurntablePosition';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

