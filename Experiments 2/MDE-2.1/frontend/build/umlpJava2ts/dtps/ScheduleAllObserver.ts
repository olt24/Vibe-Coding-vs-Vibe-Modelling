/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';

export class ScheduleAllObserver implements ScheduleObserver {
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
    /*private*/ consumer: (p1: void) => void;

    public constructor(consumer: (p1: void) => void) {
        if (this.consumer === undefined) { this.consumer = null; }
        this.consumer = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(consumer));
    }

    /**
     * 
     * @return {NotificationScope}
     */
    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {string} oldValue
     * @param {string} description
     */
    public async notifySetDescription(schedule: Schedule, oldValue: string, description: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {string} oldValue
     * @param {string} machine
     */
    public async notifySetMachine(schedule: Schedule, oldValue: string, machine: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {number} oldValue
     * @param {number} duration
     */
    public async notifySetDuration(schedule: Schedule, oldValue: number, duration: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {ScheduleDurationUnit} oldValue
     * @param {ScheduleDurationUnit} durationUnit
     */
    public async notifySetDurationUnit(schedule: Schedule, oldValue: ScheduleDurationUnit, durationUnit: ScheduleDurationUnit) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {number} oldValue
     * @param {number} repeatEvery
     */
    public async notifySetRepeatEvery(schedule: Schedule, oldValue: number, repeatEvery: number) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {ScheduleRepeatUnit} oldValue
     * @param {ScheduleRepeatUnit} repeatUnit
     */
    public async notifySetRepeatUnit(schedule: Schedule, oldValue: ScheduleRepeatUnit, repeatUnit: ScheduleRepeatUnit) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {string} oldValue
     * @param {string} startTime
     */
    public async notifySetStartTime(schedule: Schedule, oldValue: string, startTime: string) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {boolean} oldValue
     * @param {boolean} exactTimeSpecified
     */
    public async notifySetExactTimeSpecified(schedule: Schedule, oldValue: boolean, exactTimeSpecified: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }

    /**
     * 
     * @param {Schedule} schedule
     * @param {boolean} oldValue
     * @param {boolean} applyToMonitoring
     */
    public async notifySetApplyToMonitoring(schedule: Schedule, oldValue: boolean, applyToMonitoring: boolean) {
        (target => (typeof target === 'function') ? target(null) : (<any>target).accept(null))(this.consumer);
    }
}
ScheduleAllObserver["__class"] = "dtps.ScheduleAllObserver";
ScheduleAllObserver["__interfaces"] = ["dtps.ScheduleObserver"];





import { ScheduleObserver } from 'dtps/ScheduleObserver';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';


import { Schedule } from 'dtps/Schedule';

