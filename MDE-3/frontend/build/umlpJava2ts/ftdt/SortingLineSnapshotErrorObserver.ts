/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SortingLineSnapshotErrorObserver {
    notifyConveyorRunningInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);

    notifyColorPresentInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);

    notifyEjectedToBranchInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);

    notifyMachineNameInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);

    notifyStateInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);

    notifyTimestampInvalid(sortingLineSnapshot: SortingLineSnapshot, msg: string);
}



import { SortingLineSnapshot } from 'ftdt/SortingLineSnapshot';

