/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimHighBayErrorObserver {
    notifyItemOnCantileverInvalid(simHighBay: SimHighBay, msg: string);

    notifyCranePositionInvalid(simHighBay: SimHighBay, msg: string);

    notifyStoredItemsInvalid(simHighBay: SimHighBay, msg: string);

    notifyNameInvalid(simHighBay: SimHighBay, msg: string);

    notifyCurrentStateInvalid(simHighBay: SimHighBay, msg: string);

    notifyRunningInvalid(simHighBay: SimHighBay, msg: string);

    notifyActionLogInvalid(simHighBay: SimHighBay, msg: string);

    notifyConfigInvalid(simHighBay: SimHighBay, msg: string);

    notifyResultInvalid(simHighBay: SimHighBay, msg: string);
}



import { SimHighBay } from 'dtps/SimHighBay';

