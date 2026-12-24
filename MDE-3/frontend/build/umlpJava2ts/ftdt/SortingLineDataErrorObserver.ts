/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SortingLineDataErrorObserver {
    notifyConveyorRunningInvalid(sortingLineData: SortingLineData, msg: string);

    notifyColorPresentInvalid(sortingLineData: SortingLineData, msg: string);

    notifyEjectedToBranchInvalid(sortingLineData: SortingLineData, msg: string);

    notifyMachineNameInvalid(sortingLineData: SortingLineData, msg: string);

    notifyStateInvalid(sortingLineData: SortingLineData, msg: string);

    notifyTimestampInvalid(sortingLineData: SortingLineData, msg: string);
}



import { SortingLineData } from 'ftdt/SortingLineData';

