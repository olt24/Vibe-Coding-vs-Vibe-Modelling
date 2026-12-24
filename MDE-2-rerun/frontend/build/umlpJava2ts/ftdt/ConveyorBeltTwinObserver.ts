/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface ConveyorBeltTwinObserver extends ConveyorBeltDataObserver {
    getScope(): NotificationScope;

    notifyBuild(conveyorBeltTwin?: any);

    maybeNotifyBuild(conveyorBeltTwin?: any, scope?: any);
}



import { ConveyorBeltTwin } from 'ftdt/ConveyorBeltTwin';


import { MachineState } from 'ftdt/MachineState';


import { ConveyorBeltDataObserver } from 'ftdt/ConveyorBeltDataObserver';


import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';

