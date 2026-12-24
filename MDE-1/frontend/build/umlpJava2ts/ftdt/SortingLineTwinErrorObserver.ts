/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SortingLineTwinErrorObserver {
    notifyConveyorRunningInvalid(sortingLineTwin: SortingLineTwin, msg: string);

    notifyColorPresentInvalid(sortingLineTwin: SortingLineTwin, msg: string);

    notifyEjectedToBranchInvalid(sortingLineTwin: SortingLineTwin, msg: string);

    notifyMachineNameInvalid(sortingLineTwin: SortingLineTwin, msg: string);

    notifyStateInvalid(sortingLineTwin: SortingLineTwin, msg: string);

    notifyTimestampInvalid(sortingLineTwin: SortingLineTwin, msg: string);
}



import { SortingLineTwin } from 'ftdt/SortingLineTwin';

