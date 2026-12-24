/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';

export interface ScheduleErrorObserver {
    notifyDescriptionInvalid(schedule: Schedule, msg: string);

    notifyMachineInvalid(schedule: Schedule, msg: string);

    notifyDurationInvalid(schedule: Schedule, msg: string);

    notifyDurationUnitInvalid(schedule: Schedule, msg: string);

    notifyRepeatEveryInvalid(schedule: Schedule, msg: string);

    notifyRepeatUnitInvalid(schedule: Schedule, msg: string);

    notifyStartTimeInvalid(schedule: Schedule, msg: string);

    notifyExactTimeSpecifiedInvalid(schedule: Schedule, msg: string);

    notifyApplyToMonitoringInvalid(schedule: Schedule, msg: string);
}



import { Schedule } from 'dtps/Schedule';

