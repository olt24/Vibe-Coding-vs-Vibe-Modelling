/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface ConveyorBeltDataObserver extends MachineDataObserver {
    notifySetForward(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean);

    maybeNotifySetForward(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetConveyorRunning(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean);

    maybeNotifySetConveyorRunning(conveyorBeltData: ConveyorBeltData, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(conveyorBeltData?: any);

    maybeNotifyBuild(conveyorBeltData?: any, scope?: any);
}



import { ConveyorBeltData } from 'ftdt/ConveyorBeltData';


import { MachineState } from 'ftdt/MachineState';


import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MachineData } from 'ftdt/MachineData';

