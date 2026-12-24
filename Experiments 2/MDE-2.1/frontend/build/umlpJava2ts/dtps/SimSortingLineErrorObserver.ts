/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimSortingLineErrorObserver {
    notifyNameInvalid(simSortingLine: SimSortingLine, msg: string);

    notifyCurrentStateInvalid(simSortingLine: SimSortingLine, msg: string);

    notifyRunningInvalid(simSortingLine: SimSortingLine, msg: string);

    notifyActionLogInvalid(simSortingLine: SimSortingLine, msg: string);

    notifyConfigInvalid(simSortingLine: SimSortingLine, msg: string);

    notifyResultInvalid(simSortingLine: SimSortingLine, msg: string);
}



import { SimSortingLine } from 'dtps/SimSortingLine';

