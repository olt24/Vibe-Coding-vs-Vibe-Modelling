/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export interface ScheduleObserver {
    notifySetDescription(schedule: Schedule, oldValue: string, o: string);

    maybeNotifySetDescription(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope);

    notifySetMachine(schedule: Schedule, oldValue: string, o: string);

    maybeNotifySetMachine(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope);

    notifySetDuration(schedule: Schedule, oldValue: number, o: number);

    maybeNotifySetDuration(schedule: Schedule, oldValue: number, o: number, scope: NotificationScope);

    notifySetDurationUnit(schedule: Schedule, oldValue: ScheduleDurationUnit, o: ScheduleDurationUnit);

    maybeNotifySetDurationUnit(schedule: Schedule, oldValue: ScheduleDurationUnit, o: ScheduleDurationUnit, scope: NotificationScope);

    notifySetRepeatEvery(schedule: Schedule, oldValue: number, o: number);

    maybeNotifySetRepeatEvery(schedule: Schedule, oldValue: number, o: number, scope: NotificationScope);

    notifySetRepeatUnit(schedule: Schedule, oldValue: ScheduleRepeatUnit, o: ScheduleRepeatUnit);

    maybeNotifySetRepeatUnit(schedule: Schedule, oldValue: ScheduleRepeatUnit, o: ScheduleRepeatUnit, scope: NotificationScope);

    notifySetStartTime(schedule: Schedule, oldValue: string, o: string);

    maybeNotifySetStartTime(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope);

    notifySetExactTimeSpecified(schedule: Schedule, oldValue: boolean, o: boolean);

    maybeNotifySetExactTimeSpecified(schedule: Schedule, oldValue: boolean, o: boolean, scope: NotificationScope);

    notifySetApplyToMonitoring(schedule: Schedule, oldValue: boolean, o: boolean);

    maybeNotifySetApplyToMonitoring(schedule: Schedule, oldValue: boolean, o: boolean, scope: NotificationScope);

    getScope(): NotificationScope;

    notifyBuild(schedule: Schedule);

    maybeNotifyBuild(schedule: Schedule, scope: NotificationScope);
}



import { Schedule } from 'dtps/Schedule';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';

