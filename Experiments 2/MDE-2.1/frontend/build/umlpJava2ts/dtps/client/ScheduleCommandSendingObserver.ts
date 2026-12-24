/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ScheduleCommandSendingObserver implements ScheduleObserver {
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetDescription(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDescription(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetMachine(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachine(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetDuration(schedule: Schedule, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDuration(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetDurationUnit(schedule: Schedule, oldValue: ScheduleDurationUnit, o: ScheduleDurationUnit, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDurationUnit(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetRepeatEvery(schedule: Schedule, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRepeatEvery(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetRepeatUnit(schedule: Schedule, oldValue: ScheduleRepeatUnit, o: ScheduleRepeatUnit, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetRepeatUnit(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetStartTime(schedule: Schedule, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStartTime(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetExactTimeSpecified(schedule: Schedule, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetExactTimeSpecified(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    async maybeNotifySetApplyToMonitoring(schedule: Schedule, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetApplyToMonitoring(schedule, oldValue, o);
        }
    }
    /* Default method injected from dtps.ScheduleObserver */
    notifyBuild(schedule: Schedule) {
    }
    /* Default method injected from dtps.ScheduleObserver */
    maybeNotifyBuild(schedule: Schedule, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(schedule);
        }
    }
    public getScope(): NotificationScope {
        return NotificationScope.GLOBAL;
    }

    /**
     * 
     * @param {Schedule} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetDescription(p: Schedule, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setDescription(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetMachine(p: Schedule, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setMachine(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetDuration(p: Schedule, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setDuration(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {ScheduleDurationUnit} oldValue
     * @param {ScheduleDurationUnit} o
     */
    public async notifySetDurationUnit(p: Schedule, oldValue: ScheduleDurationUnit, o: ScheduleDurationUnit) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setDurationUnit(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {number} oldValue
     * @param {number} o
     */
    public async notifySetRepeatEvery(p: Schedule, oldValue: number, o: number) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setRepeatEvery(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {ScheduleRepeatUnit} oldValue
     * @param {ScheduleRepeatUnit} o
     */
    public async notifySetRepeatUnit(p: Schedule, oldValue: ScheduleRepeatUnit, o: ScheduleRepeatUnit) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setRepeatUnit(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {string} oldValue
     * @param {string} o
     */
    public async notifySetStartTime(p: Schedule, oldValue: string, o: string) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setStartTime(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetExactTimeSpecified(p: Schedule, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setExactTimeSpecified(p.getGemId(), o));
    }

    /**
     * 
     * @param {Schedule} p
     * @param {boolean} oldValue
     * @param {boolean} o
     */
    public async notifySetApplyToMonitoring(p: Schedule, oldValue: boolean, o: boolean) {
        await CommandManager.sendCommandToSubscribers<any>(new Schedule_setApplyToMonitoring(p.getGemId(), o));
    }

    constructor() {
    }
}
ScheduleCommandSendingObserver["__class"] = "dtps.client.ScheduleCommandSendingObserver";
ScheduleCommandSendingObserver["__interfaces"] = ["dtps.ScheduleObserver"];





import { Schedule_setStartTime } from 'dtps/commands/Schedule_setStartTime';


import { Schedule_setRepeatUnit } from 'dtps/commands/Schedule_setRepeatUnit';


import { Schedule_setRepeatEvery } from 'dtps/commands/Schedule_setRepeatEvery';


import { Schedule_setMachine } from 'dtps/commands/Schedule_setMachine';


import { Schedule_setExactTimeSpecified } from 'dtps/commands/Schedule_setExactTimeSpecified';


import { Schedule_setDurationUnit } from 'dtps/commands/Schedule_setDurationUnit';


import { Schedule_setDuration } from 'dtps/commands/Schedule_setDuration';


import { Schedule_setDescription } from 'dtps/commands/Schedule_setDescription';


import { Schedule_setApplyToMonitoring } from 'dtps/commands/Schedule_setApplyToMonitoring';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleObserver } from 'dtps/ScheduleObserver';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';


import { Schedule } from 'dtps/Schedule';

