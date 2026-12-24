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

export abstract class CreateScheduleTOP extends Request<void> {
    description: string;

    machine: string;

    startDate: string;

    duration: number;

    durationUnit: string;

    repeatEvery: number;

    repeatUnit: string;

    public constructor(description: string, machine: string, startDate: string, duration: number, durationUnit: string, repeatEvery: number, repeatUnit: string) {
        super("dtps.commands.CreateSchedule");
        if (this.description === undefined) { this.description = null; }
        if (this.machine === undefined) { this.machine = null; }
        if (this.startDate === undefined) { this.startDate = null; }
        if (this.duration === undefined) { this.duration = 0; }
        if (this.durationUnit === undefined) { this.durationUnit = null; }
        if (this.repeatEvery === undefined) { this.repeatEvery = 0; }
        if (this.repeatUnit === undefined) { this.repeatUnit = null; }
        this.description = description;
        this.machine = machine;
        this.startDate = startDate;
        this.duration = duration;
        this.durationUnit = durationUnit;
        this.repeatEvery = repeatEvery;
        this.repeatUnit = repeatUnit;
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
        return true;
    }
}
CreateScheduleTOP["__class"] = "dtps.commands.CreateScheduleTOP";



