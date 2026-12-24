/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface HighBaySnapshotObserver extends HighBayDataObserver {
    getScope(): NotificationScope;

    notifyBuild(highBaySnapshot?: any);

    maybeNotifyBuild(highBaySnapshot?: any, scope?: any);
}



import { HighBaySnapshot } from 'ftdt/HighBaySnapshot';


import { MachineState } from 'ftdt/MachineState';


import { HighBayDataObserver } from 'ftdt/HighBayDataObserver';


import { HighBayData } from 'ftdt/HighBayData';

