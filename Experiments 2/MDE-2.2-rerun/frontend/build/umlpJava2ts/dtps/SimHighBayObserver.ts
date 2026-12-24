/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimHighBayObserver extends SimMachineObserver {
    notifySetItemOnCantilever(simHighBay: SimHighBay, oldValue: boolean, o: boolean);

    maybeNotifySetItemOnCantilever(simHighBay: SimHighBay, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetCranePosition(simHighBay: SimHighBay, oldValue: CranePosition, o: CranePosition);

    maybeNotifySetCranePosition(simHighBay: SimHighBay, oldValue: CranePosition, o: CranePosition, scope: NotificationScope);

    notifySetStoredItems(simHighBay: SimHighBay, oldValue: number, o: number);

    maybeNotifySetStoredItems(simHighBay: SimHighBay, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simHighBay?: any);

    maybeNotifyBuild(simHighBay?: any, scope?: any);
}



import { SimHighBay } from 'dtps/SimHighBay';


import { SimSlotState } from 'dtps/SimSlotState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';


import { CranePosition } from 'dtps/CranePosition';

