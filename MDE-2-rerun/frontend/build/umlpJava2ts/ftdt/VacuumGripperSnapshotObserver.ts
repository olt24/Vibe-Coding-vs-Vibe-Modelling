/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface VacuumGripperSnapshotObserver extends VacuumGripperDataObserver {
    getScope(): NotificationScope;

    notifyBuild(vacuumGripperSnapshot?: any);

    maybeNotifyBuild(vacuumGripperSnapshot?: any, scope?: any);
}



import { VacuumGripperSnapshot } from 'ftdt/VacuumGripperSnapshot';


import { VacuumGripperDataObserver } from 'ftdt/VacuumGripperDataObserver';


import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';

