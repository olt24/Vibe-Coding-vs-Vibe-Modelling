/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimMultiProcessingErrorObserver {
    notifyOvenLightInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyItemInOvenInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifySawRunningInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyTurntablePositionInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyNameInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyCurrentStateInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyRunningInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyActionLogInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyConfigInvalid(simMultiProcessing: SimMultiProcessing, msg: string);

    notifyResultInvalid(simMultiProcessing: SimMultiProcessing, msg: string);
}



import { SimMultiProcessing } from 'dtps/SimMultiProcessing';

