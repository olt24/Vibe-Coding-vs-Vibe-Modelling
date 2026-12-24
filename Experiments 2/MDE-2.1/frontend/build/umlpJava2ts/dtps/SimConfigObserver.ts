/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimConfigObserver {
    notifySetSpeedModifier(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetSpeedModifier(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetErrorChance(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetErrorChance(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetNonRecoverableErrorChance(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetNonRecoverableErrorChance(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetMaxRetriesPerPackage(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetMaxRetriesPerPackage(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetErrorRecoveryTimeMs(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetErrorRecoveryTimeMs(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetRandomSeed(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetRandomSeed(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetRedPackagesCount(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetRedPackagesCount(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetBluePackagesCount(simConfig: SimConfig, oldValue: number, o: number);

    maybeNotifySetBluePackagesCount(simConfig: SimConfig, oldValue: number, o: number, scope: NotificationScope);

    notifySetPackageOrder(simConfig: SimConfig, oldValue: SimPackageOrder, o: SimPackageOrder);

    maybeNotifySetPackageOrder(simConfig: SimConfig, oldValue: SimPackageOrder, o: SimPackageOrder, scope: NotificationScope);

    notifySetVerboseLog(simConfig: SimConfig, oldValue: boolean, o: boolean);

    maybeNotifySetVerboseLog(simConfig: SimConfig, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetProcessName(simConfig: SimConfig, oldValue: string, o: string);

    maybeNotifySetProcessName(simConfig: SimConfig, oldValue: string, o: string, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simConfig: SimConfig);

    maybeNotifyBuild(simConfig: SimConfig, scope: NotificationScope);
}



import { SimConfig } from 'dtps/SimConfig';


import { SimPackageOrder } from 'dtps/SimPackageOrder';

