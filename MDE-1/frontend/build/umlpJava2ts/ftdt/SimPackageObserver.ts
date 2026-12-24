/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface SimPackageObserver {
    notifySetPackageId(simPackage: SimPackage, oldValue: number, o: number);

    maybeNotifySetPackageId(simPackage: SimPackage, oldValue: number, o: number, scope: NotificationScope);

    notifySetColour(simPackage: SimPackage, oldValue: Colour, o: Colour);

    maybeNotifySetColour(simPackage: SimPackage, oldValue: Colour, o: Colour, scope: NotificationScope);

    notifySetMachineName(simPackage: SimPackage, oldValue: string, o: string);

    maybeNotifySetMachineName(simPackage: SimPackage, oldValue: string, o: string, scope: NotificationScope);

    notifySetProgressPercent(simPackage: SimPackage, oldValue: number, o: number);

    maybeNotifySetProgressPercent(simPackage: SimPackage, oldValue: number, o: number, scope: NotificationScope);

    notifySetCompleted(simPackage: SimPackage, oldValue: boolean, o: boolean);

    maybeNotifySetCompleted(simPackage: SimPackage, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(simPackage: SimPackage);

    maybeNotifyBuild(simPackage: SimPackage, scope: NotificationScope);
}



import { SimPackage } from 'ftdt/SimPackage';


import { Colour } from 'ftdt/Colour';

