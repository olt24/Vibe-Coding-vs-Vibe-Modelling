/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface SimPackageErrorObserver {
    notifyPackageIdInvalid(simPackage: SimPackage, msg: string);

    notifyColourInvalid(simPackage: SimPackage, msg: string);

    notifyMachineNameInvalid(simPackage: SimPackage, msg: string);

    notifyProgressPercentInvalid(simPackage: SimPackage, msg: string);

    notifyCompletedInvalid(simPackage: SimPackage, msg: string);
}



import { SimPackage } from 'ftdt/SimPackage';

