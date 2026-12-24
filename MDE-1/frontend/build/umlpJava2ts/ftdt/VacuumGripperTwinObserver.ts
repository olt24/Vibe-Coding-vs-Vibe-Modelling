/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface VacuumGripperTwinObserver extends VacuumGripperDataObserver {
    getScope(): NotificationScope;

    notifyBuild(vacuumGripperTwin?: any);

    maybeNotifyBuild(vacuumGripperTwin?: any, scope?: any);
}



import { VacuumGripperTwin } from 'ftdt/VacuumGripperTwin';


import { VacuumGripperDataObserver } from 'ftdt/VacuumGripperDataObserver';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';

