/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimHighBayObserver extends SimMachineObserver {
    notifySetItemOnCantilever(simHighBay: SimHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetItemOnCantilever(simHighBay: SimHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCranePosition(simHighBay: SimHighBay, oldValue: SimCranePosition, o: SimCranePosition);

    maybeNotifySetCranePosition(simHighBay: SimHighBay, oldValue: SimCranePosition, o: SimCranePosition, scope: NotificationScope);

    notifySetStoredItems(simHighBay: SimHighBay, oldValue: number, o: number);

    maybeNotifySetStoredItems(simHighBay: SimHighBay, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simHighBay?: any);

    maybeNotifyBuild(simHighBay?: any, scope?: any);
}



import { SimHighBay } from 'dtps/SimHighBay';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimCranePosition } from 'dtps/SimCranePosition';


import { SimConfig } from 'dtps/SimConfig';

