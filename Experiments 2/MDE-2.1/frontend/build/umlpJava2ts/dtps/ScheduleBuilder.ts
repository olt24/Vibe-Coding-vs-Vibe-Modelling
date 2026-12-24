/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { LoadingState } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Schedule } from 'dtps/Schedule';

export class ScheduleBuilder extends Schedule {
    buildFinished: boolean;

    INTERNAL_deser_mode: boolean;

    realBuilder: ScheduleBuilder;

    public constructor(gemId: number) {
        super();
        this.buildFinished = false;
        this.INTERNAL_deser_mode = false;
        if (this.realBuilder === undefined) { this.realBuilder = null; }
        this.realBuilder = <ScheduleBuilder><unknown>this;
        this.gemId = gemId;
    }

    public isBuildFinished(): boolean {
        return this.buildFinished;
    }

    public setBuildFinished(buildFinished: boolean) {
        this.buildFinished = buildFinished;
    }

    public isINTERNAL_deser_mode(): boolean {
        return this.INTERNAL_deser_mode;
    }

    public setINTERNAL_deser_mode(INTERNAL_deser_mode: boolean) {
        this.INTERNAL_deser_mode = INTERNAL_deser_mode;
    }

    public description(description: string): ScheduleBuilder {
        this._description = description;
        return this.realBuilder;
    }

    checkDescriptionPresent(): boolean {
        if (this._description == null){
            ScheduleErrorCollector.reportDescriptionInvalid(this);
        }
        return this._description != null;
    }

    public machine(machine: string): ScheduleBuilder {
        this._machine = machine;
        return this.realBuilder;
    }

    checkMachinePresent(): boolean {
        if (this._machine == null){
            ScheduleErrorCollector.reportMachineInvalid(this);
        }
        return this._machine != null;
    }

    public duration(duration: number): ScheduleBuilder {
        this._duration = duration;
        return this.realBuilder;
    }

    checkDurationPresent(): boolean {
        if (this._duration == null){
            ScheduleErrorCollector.reportDurationInvalid(this);
        }
        return this._duration != null;
    }

    public durationUnit(durationUnit: ScheduleDurationUnit): ScheduleBuilder {
        this._durationUnit = durationUnit;
        return this.realBuilder;
    }

    checkDurationUnitPresent(): boolean {
        if (this._durationUnit == null){
            ScheduleErrorCollector.reportDurationUnitInvalid(this);
        }
        return this._durationUnit != null;
    }

    public repeatEvery(repeatEvery: number): ScheduleBuilder {
        this._repeatEvery = repeatEvery;
        return this.realBuilder;
    }

    checkRepeatEveryPresent(): boolean {
        if (this._repeatEvery == null){
            ScheduleErrorCollector.reportRepeatEveryInvalid(this);
        }
        return this._repeatEvery != null;
    }

    public repeatUnit(repeatUnit: ScheduleRepeatUnit): ScheduleBuilder {
        this._repeatUnit = repeatUnit;
        return this.realBuilder;
    }

    checkRepeatUnitPresent(): boolean {
        if (this._repeatUnit == null){
            ScheduleErrorCollector.reportRepeatUnitInvalid(this);
        }
        return this._repeatUnit != null;
    }

    public startTime(startTime: string): ScheduleBuilder {
        this._startTime = startTime;
        return this.realBuilder;
    }

    checkStartTimePresent(): boolean {
        if (this._startTime == null){
            ScheduleErrorCollector.reportStartTimeInvalid(this);
        }
        return this._startTime != null;
    }

    public exactTimeSpecified(exactTimeSpecified: boolean): ScheduleBuilder {
        this._exactTimeSpecified = exactTimeSpecified;
        return this.realBuilder;
    }

    checkExactTimeSpecifiedPresent(): boolean {
        if (this._exactTimeSpecified == null){
            ScheduleErrorCollector.reportExactTimeSpecifiedInvalid(this);
        }
        return this._exactTimeSpecified != null;
    }

    public applyToMonitoring(applyToMonitoring: boolean): ScheduleBuilder {
        this._applyToMonitoring = applyToMonitoring;
        return this.realBuilder;
    }

    checkApplyToMonitoringPresent(): boolean {
        if (this._applyToMonitoring == null){
            ScheduleErrorCollector.reportApplyToMonitoringInvalid(this);
        }
        return this._applyToMonitoring != null;
    }

    public async build(): Promise<(Schedule | null)> {
        if (!this.buildFinished){
            this.buildFinished = true;
            if (!this.isBuildable()){
                return null;
            }
            if (!this.INTERNAL_deser_mode){
                await DtpsManager.addSchedule(this);
            }
            this.scheduleObservers.forEach((obs) => obs.notifyBuild(this));
        }
        return ((v) => { if (v == null) throw new Error('NullPointerException'); return v; })(this);
    }

    public isBuildable(): boolean {
        return ((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)(((lhs, rhs) => lhs && rhs)((this.checkDescriptionPresent() && this.checkDescription()), (this.checkMachinePresent() && this.checkMachine())), (this.checkDurationPresent() && this.checkDuration())), (this.checkDurationUnitPresent() && this.checkDurationUnit())), (this.checkRepeatEveryPresent() && this.checkRepeatEvery())), (this.checkRepeatUnitPresent() && this.checkRepeatUnit())), (this.checkStartTimePresent() && this.checkStartTime())), (this.checkExactTimeSpecifiedPresent() && this.checkExactTimeSpecified())), (this.checkApplyToMonitoringPresent() && this.checkApplyToMonitoring()));
    }
    public  __className: string = "Schedule";
}
ScheduleBuilder["__class"] = "dtps.ScheduleBuilder";
ScheduleBuilder["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { DtpsManager } from 'dtps/DtpsManager';


import { ScheduleErrorCollector } from 'dtps/ScheduleErrorCollector';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';

