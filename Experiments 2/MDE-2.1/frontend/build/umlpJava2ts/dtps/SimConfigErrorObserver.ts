/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimConfigErrorObserver {
    notifySpeedModifierInvalid(simConfig: SimConfig, msg: string);

    notifyErrorChanceInvalid(simConfig: SimConfig, msg: string);

    notifyNonRecoverableErrorChanceInvalid(simConfig: SimConfig, msg: string);

    notifyMaxRetriesPerPackageInvalid(simConfig: SimConfig, msg: string);

    notifyErrorRecoveryTimeMsInvalid(simConfig: SimConfig, msg: string);

    notifyRandomSeedInvalid(simConfig: SimConfig, msg: string);

    notifyRedPackagesCountInvalid(simConfig: SimConfig, msg: string);

    notifyBluePackagesCountInvalid(simConfig: SimConfig, msg: string);

    notifyPackageOrderInvalid(simConfig: SimConfig, msg: string);

    notifyVerboseLogInvalid(simConfig: SimConfig, msg: string);

    notifyProcessNameInvalid(simConfig: SimConfig, msg: string);
}



import { SimConfig } from 'dtps/SimConfig';

