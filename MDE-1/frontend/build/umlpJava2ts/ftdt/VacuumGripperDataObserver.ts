/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface VacuumGripperDataObserver extends MachineDataObserver {
    notifySetRotation(vacuumGripperData: VacuumGripperData, oldValue: number, o: number);

    maybeNotifySetRotation(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope);

    notifySetHeight(vacuumGripperData: VacuumGripperData, oldValue: number, o: number);

    maybeNotifySetHeight(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope);

    notifySetForward(vacuumGripperData: VacuumGripperData, oldValue: number, o: number);

    maybeNotifySetForward(vacuumGripperData: VacuumGripperData, oldValue: number, o: number, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(vacuumGripperData?: any);

    maybeNotifyBuild(vacuumGripperData?: any, scope?: any);
}



import { VacuumGripperData } from 'ftdt/VacuumGripperData';


import { MachineState } from 'ftdt/MachineState';


import { MachineDataObserver } from 'ftdt/MachineDataObserver';


import { MachineData } from 'ftdt/MachineData';

