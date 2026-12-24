/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface ConveyorBeltSnapshotObserver extends ConveyorBeltDataObserver {
    getScope(): NotificationScope;

    notifyBuild(conveyorBeltSnapshot?: any);

    maybeNotifyBuild(conveyorBeltSnapshot?: any, scope?: any);
}



import { ConveyorBeltSnapshot } from 'ftdt/ConveyorBeltSnapshot';


import { MachineState } from 'ftdt/MachineState';


import { ConveyorBeltDataObserver } from 'ftdt/ConveyorBeltDataObserver';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

