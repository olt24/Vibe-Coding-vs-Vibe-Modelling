/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface MultiProcessingTwinObserver extends MultiProcessingDataObserver {
    getScope(): NotificationScope;

    notifyBuild(multiProcessingTwin?: any);

    maybeNotifyBuild(multiProcessingTwin?: any, scope?: any);
}



import { MultiProcessingTwin } from 'ftdt/MultiProcessingTwin';


import { MultiProcessingDataObserver } from 'ftdt/MultiProcessingDataObserver';


import { MultiProcessingData } from 'ftdt/MultiProcessingData';


import { MachineState } from 'ftdt/MachineState';


import { GripperPosition } from 'ftdt/GripperPosition';

