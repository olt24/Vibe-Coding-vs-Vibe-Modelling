/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { StatusResult } from '@umlp/commonj2ts';
import { GeneralErrorCollector } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Request } from '@umlp/commonj2ts';
import { LogUtil } from '@umlp/commonj2ts';

export abstract class SaveScheduleTOP extends Request<void> {
    scheduleGemId: number;

    description: string;

    machine: string;

    startDate: string;

    startTimeOfDay: string;

    duration: number;

    durationUnit: string;

    repeatEvery: number;

    repeatUnit: string;

    applyToMonitoring: boolean;

    timePicked: boolean;

    public constructor(scheduleGemId: number, description: string, machine: string, startDate: string, startTimeOfDay: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string, applyToMonitoring: boolean, timePicked: boolean) {
        super("dtps.commands.SaveSchedule");
        if (this.scheduleGemId === undefined) { this.scheduleGemId = 0; }
        if (this.description === undefined) { this.description = null; }
        if (this.machine === undefined) { this.machine = null; }
        if (this.startDate === undefined) { this.startDate = null; }
        if (this.startTimeOfDay === undefined) { this.startTimeOfDay = null; }
        if (this.duration === undefined) { this.duration = 0; }
        if (this.durationUnit === undefined) { this.durationUnit = null; }
        if (this.repeatEvery === undefined) { this.repeatEvery = 0; }
        if (this.repeatUnit === undefined) { this.repeatUnit = null; }
        if (this.applyToMonitoring === undefined) { this.applyToMonitoring = false; }
        if (this.timePicked === undefined) { this.timePicked = false; }
        this.scheduleGemId = scheduleGemId;
        this.description = description;
        this.machine = machine;
        this.startDate = startDate;
        this.startTimeOfDay = startTimeOfDay;
        this.duration = duration;
        this.durationUnit = durationUnit;
        this.repeatEvery = repeatEvery;
        this.repeatUnit = repeatUnit;
        this.applyToMonitoring = applyToMonitoring;
        this.timePicked = timePicked;
    }

    public getScheduleGemId(): number {
        return this.scheduleGemId;
    }

    public getDescription(): string {
        return this.description;
    }

    public getMachine(): string {
        return this.machine;
    }

    public getStartDate(): string {
        return this.startDate;
    }

    public getStartTimeOfDay(): string {
        return this.startTimeOfDay;
    }

    public getDuration(): number {
        return this.duration;
    }

    public getDurationUnit(): string {
        return this.durationUnit;
    }

    public getRepeatEvery(): number {
        return this.repeatEvery;
    }

    public getRepeatUnit(): string {
        return this.repeatUnit;
    }

    public isApplyToMonitoring(): boolean {
        return this.applyToMonitoring;
    }

    public isTimePicked(): boolean {
        return this.timePicked;
    }

    public abstract doAction(): Promise<StatusResult>;

    replySuccess(): StatusResult {
        return StatusResult.ok(this.getId());
    }

    replyFail(): StatusResult {
        return StatusResult.error(this.getId());
    }

    public getEffectedGemIds(): Array<number> {
        return [];
    }

    public async checkAccessPolicy(): Promise<boolean> {
        let ret: boolean = true;
        ret = ret && new ScheduleAccessPolicy().checkPermission(this);
        return ret;
    }
}
SaveScheduleTOP["__class"] = "dtps.commands.SaveScheduleTOP";




import { ScheduleAccessPolicy } from 'dtps/ScheduleAccessPolicy';


import { Schedule } from 'dtps/Schedule';

