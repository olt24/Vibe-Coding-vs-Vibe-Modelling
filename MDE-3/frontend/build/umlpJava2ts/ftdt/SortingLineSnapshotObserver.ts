/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SortingLineSnapshotObserver extends SortingLineDataObserver {
    getScope(): NotificationScope;

    notifyBuild(sortingLineSnapshot?: any);

    maybeNotifyBuild(sortingLineSnapshot?: any, scope?: any);
}



import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';


import { SortingLineDataObserver } from 'ftdt/SortingLineDataObserver';


import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

