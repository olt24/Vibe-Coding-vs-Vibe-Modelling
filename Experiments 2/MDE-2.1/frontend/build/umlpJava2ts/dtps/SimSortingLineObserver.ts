/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimSortingLineObserver extends SimMachineObserver {
    getScope(): NotificationScope;

    notifyBuild(simSortingLine?: any);

    maybeNotifyBuild(simSortingLine?: any, scope?: any);
}



import { SimSortingLine } from 'dtps/SimSortingLine';


import { SimMachineState } from 'dtps/SimMachineState';


import { SimMachineResult } from 'dtps/SimMachineResult';


import { SimMachineObserver } from 'dtps/SimMachineObserver';


import { SimMachine } from 'dtps/SimMachine';


import { SimConfig } from 'dtps/SimConfig';

