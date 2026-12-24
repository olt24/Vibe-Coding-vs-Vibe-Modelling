/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SortingLineDataObserver extends MachineDataObserver {
    notifySetConveyorRunning(sortingLineData: SortingLineData, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorRunning(sortingLineData: SortingLineData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetColorPresent(sortingLineData: SortingLineData, oldValue: Colour, o: Colour);

    maybeNotifySetColorPresent(sortingLineData: SortingLineData, oldValue: Colour, o: Colour, scope: NotificationScope);

    notifySetEjectedToBranch(sortingLineData: SortingLineData, oldValue: Branch, o: Branch);

    maybeNotifySetEjectedToBranch(sortingLineData: SortingLineData, oldValue: Branch, o: Branch, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(sortingLineData?: any);

    maybeNotifyBuild(sortingLineData?: any, scope?: any);
}



import { SortingLineData } from 'ftdt/SortingLineData';


import { MachineState } from 'ftdt/MachineState';


import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MachineData } from 'ftdt/MachineData';


import { Colour } from 'ftdt/Colour';


import { Branch } from 'ftdt/Branch';

