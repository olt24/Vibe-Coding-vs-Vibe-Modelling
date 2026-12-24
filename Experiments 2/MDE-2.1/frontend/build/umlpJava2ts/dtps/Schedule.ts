/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { IUMLPList } from '@umlp/commonj2ts';
import { UMLPArrayList } from '@umlp/commonj2ts';
import { Log } from '@umlp/commonj2ts';
import { StringHelper } from '@umlp/commonj2ts';
import { ValidationError } from '@umlp/input';
import { Gem } from '@umlp/commonj2ts';
import { GemBuildable } from '@umlp/commonj2ts';
import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemList } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { JavaUtilUtils } from '@umlp/commonj2ts';

export class Schedule implements GemIdentifiable, GemBuildable {
    gemId: number;

    scheduleObservers: IUMLPList<ScheduleObserver>;

    _description: string;

    _machine: string;

    _duration: number;

    _durationUnit: ScheduleDurationUnit;

    _repeatEvery: number;

    _repeatUnit: ScheduleRepeatUnit;

    _startTime: string;

    _exactTimeSpecified: boolean;

    _applyToMonitoring: boolean;

    constructor() {
        this.gemId = -32;
        this.scheduleObservers = <any>(new UMLPArrayList());
        if (this._description === undefined) { this._description = null; }
        if (this._machine === undefined) { this._machine = null; }
        if (this._duration === undefined) { this._duration = null; }
        if (this._durationUnit === undefined) { this._durationUnit = null; }
        if (this._repeatEvery === undefined) { this._repeatEvery = null; }
        if (this._repeatUnit === undefined) { this._repeatUnit = null; }
        if (this._startTime === undefined) { this._startTime = null; }
        this._exactTimeSpecified = false;
        this._applyToMonitoring = false;
    }

    public getGemId(): number {
        return this.gemId;
    }

    public async addObserver(o: ScheduleObserver) {
        Log.debug("Adding observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on Schedule with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.scheduleObservers.add(o);
    }

    public async removeObserver(o: ScheduleObserver) {
        Log.debug("Removing observer " + /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>o.constructor)) + " on Schedule with GemId " + this.getGemId(), /* getName */(c => typeof c === 'string' ? c : c["__class"] ? c["__class"] : c["name"])((<any>this.constructor)));
        await this.scheduleObservers.removeElement(o);
    }

    public async containsObserver(o: ScheduleObserver): Promise<boolean> {
        return await this.scheduleObservers.contains(o);
    }

    public equals(o: any): boolean {
        if (o != null && o instanceof <any>Schedule){
            const schedule: Schedule = <Schedule>o;
            return (this.getGemId() === schedule.getGemId()) && (this._duration === schedule.getDuration()) && (this._repeatEvery === schedule.getRepeatEvery()) && /* equals */JavaUtilUtils.equalsSync(this._description, schedule._description) && /* equals */JavaUtilUtils.equalsSync(this._machine, schedule._machine) && /* equals */JavaUtilUtils.equalsSync(this._durationUnit, schedule._durationUnit) && /* equals */JavaUtilUtils.equalsSync(this._repeatUnit, schedule._repeatUnit) && /* equals */JavaUtilUtils.equalsSync(this._startTime, schedule._startTime) && this._exactTimeSpecified === schedule.isExactTimeSpecified() && this._applyToMonitoring === schedule.isApplyToMonitoring() && true;
        }
        return false;
    }

    public async build(): Promise<any> {
        return null;
    }

    public getDescription(): string {
        return this._description;
    }

    public async setDescription$java_lang_String(_description: string) {
        await this.setDescription$java_lang_String$umlp_backendrte_common_NotificationScope(_description, NotificationScope.ALL);
    }

    public async setDescription$java_lang_String$umlp_backendrte_common_NotificationScope(_description: string, scope: NotificationScope) {
        const oldValue: string = this._description;
        this._description = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_description));
        this.setDescriptionPresent(true);
        this.checkDescription();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDescription(<Schedule><unknown>this, oldValue, _description, scope)
        })(oldValue));
    }

    public async setDescription(_description?: any, scope?: any) {
        if (((typeof _description === 'string') || _description === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDescription$java_lang_String$umlp_backendrte_common_NotificationScope(_description, scope);
        } else if (((typeof _description === 'string') || _description === null) && scope === undefined) {
            return <any>await this.setDescription$java_lang_String(_description);
        } else throw new Error('invalid overload');
    }

    public setDescriptionPresent(val: boolean) {
    }

    public getMachine(): string {
        return this._machine;
    }

    public async setMachine$java_lang_String(_machine: string) {
        await this.setMachine$java_lang_String$umlp_backendrte_common_NotificationScope(_machine, NotificationScope.ALL);
    }

    public async setMachine$java_lang_String$umlp_backendrte_common_NotificationScope(_machine: string, scope: NotificationScope) {
        const oldValue: string = this._machine;
        this._machine = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_machine));
        this.setMachinePresent(true);
        this.checkMachine();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetMachine(<Schedule><unknown>this, oldValue, _machine, scope)
        })(oldValue));
    }

    public async setMachine(_machine?: any, scope?: any) {
        if (((typeof _machine === 'string') || _machine === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setMachine$java_lang_String$umlp_backendrte_common_NotificationScope(_machine, scope);
        } else if (((typeof _machine === 'string') || _machine === null) && scope === undefined) {
            return <any>await this.setMachine$java_lang_String(_machine);
        } else throw new Error('invalid overload');
    }

    public setMachinePresent(val: boolean) {
    }

    public getDuration(): number {
        return this._duration;
    }

    public async setDuration$java_lang_Integer(_duration: number) {
        await this.setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration, NotificationScope.ALL);
    }

    public async setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration: number, scope: NotificationScope) {
        const oldValue: number = this._duration;
        this._duration = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_duration));
        this.setDurationPresent(true);
        this.checkDuration();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDuration(<Schedule><unknown>this, oldValue, _duration, scope)
        })(oldValue));
    }

    public async setDuration(_duration?: any, scope?: any) {
        if (((typeof _duration === 'number') || _duration === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDuration$java_lang_Integer$umlp_backendrte_common_NotificationScope(_duration, scope);
        } else if (((typeof _duration === 'number') || _duration === null) && scope === undefined) {
            return <any>await this.setDuration$java_lang_Integer(_duration);
        } else throw new Error('invalid overload');
    }

    public setDurationPresent(val: boolean) {
    }

    public getDurationUnit(): ScheduleDurationUnit {
        return this._durationUnit;
    }

    public async setDurationUnit$dtps_ScheduleDurationUnit(_durationUnit: ScheduleDurationUnit) {
        await this.setDurationUnit$dtps_ScheduleDurationUnit$umlp_backendrte_common_NotificationScope(_durationUnit, NotificationScope.ALL);
    }

    public async setDurationUnit$dtps_ScheduleDurationUnit$umlp_backendrte_common_NotificationScope(_durationUnit: ScheduleDurationUnit, scope: NotificationScope) {
        const oldValue: ScheduleDurationUnit = this._durationUnit;
        this._durationUnit = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_durationUnit));
        this.setDurationUnitPresent(true);
        this.checkDurationUnit();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetDurationUnit(<Schedule><unknown>this, oldValue, _durationUnit, scope)
        })(oldValue));
    }

    public async setDurationUnit(_durationUnit?: any, scope?: any) {
        if (((typeof _durationUnit === 'number') || _durationUnit === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setDurationUnit$dtps_ScheduleDurationUnit$umlp_backendrte_common_NotificationScope(_durationUnit, scope);
        } else if (((typeof _durationUnit === 'number') || _durationUnit === null) && scope === undefined) {
            return <any>await this.setDurationUnit$dtps_ScheduleDurationUnit(_durationUnit);
        } else throw new Error('invalid overload');
    }

    public setDurationUnitPresent(val: boolean) {
    }

    public getRepeatEvery(): number {
        return this._repeatEvery;
    }

    public async setRepeatEvery$java_lang_Integer(_repeatEvery: number) {
        await this.setRepeatEvery$java_lang_Integer$umlp_backendrte_common_NotificationScope(_repeatEvery, NotificationScope.ALL);
    }

    public async setRepeatEvery$java_lang_Integer$umlp_backendrte_common_NotificationScope(_repeatEvery: number, scope: NotificationScope) {
        const oldValue: number = this._repeatEvery;
        this._repeatEvery = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_repeatEvery));
        this.setRepeatEveryPresent(true);
        this.checkRepeatEvery();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRepeatEvery(<Schedule><unknown>this, oldValue, _repeatEvery, scope)
        })(oldValue));
    }

    public async setRepeatEvery(_repeatEvery?: any, scope?: any) {
        if (((typeof _repeatEvery === 'number') || _repeatEvery === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRepeatEvery$java_lang_Integer$umlp_backendrte_common_NotificationScope(_repeatEvery, scope);
        } else if (((typeof _repeatEvery === 'number') || _repeatEvery === null) && scope === undefined) {
            return <any>await this.setRepeatEvery$java_lang_Integer(_repeatEvery);
        } else throw new Error('invalid overload');
    }

    public setRepeatEveryPresent(val: boolean) {
    }

    public getRepeatUnit(): ScheduleRepeatUnit {
        return this._repeatUnit;
    }

    public async setRepeatUnit$dtps_ScheduleRepeatUnit(_repeatUnit: ScheduleRepeatUnit) {
        await this.setRepeatUnit$dtps_ScheduleRepeatUnit$umlp_backendrte_common_NotificationScope(_repeatUnit, NotificationScope.ALL);
    }

    public async setRepeatUnit$dtps_ScheduleRepeatUnit$umlp_backendrte_common_NotificationScope(_repeatUnit: ScheduleRepeatUnit, scope: NotificationScope) {
        const oldValue: ScheduleRepeatUnit = this._repeatUnit;
        this._repeatUnit = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_repeatUnit));
        this.setRepeatUnitPresent(true);
        this.checkRepeatUnit();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetRepeatUnit(<Schedule><unknown>this, oldValue, _repeatUnit, scope)
        })(oldValue));
    }

    public async setRepeatUnit(_repeatUnit?: any, scope?: any) {
        if (((typeof _repeatUnit === 'number') || _repeatUnit === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setRepeatUnit$dtps_ScheduleRepeatUnit$umlp_backendrte_common_NotificationScope(_repeatUnit, scope);
        } else if (((typeof _repeatUnit === 'number') || _repeatUnit === null) && scope === undefined) {
            return <any>await this.setRepeatUnit$dtps_ScheduleRepeatUnit(_repeatUnit);
        } else throw new Error('invalid overload');
    }

    public setRepeatUnitPresent(val: boolean) {
    }

    public getStartTime(): string {
        return this._startTime;
    }

    public async setStartTime$java_lang_String(_startTime: string) {
        await this.setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime, NotificationScope.ALL);
    }

    public async setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime: string, scope: NotificationScope) {
        const oldValue: string = this._startTime;
        this._startTime = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_startTime));
        this.setStartTimePresent(true);
        this.checkStartTime();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetStartTime(<Schedule><unknown>this, oldValue, _startTime, scope)
        })(oldValue));
    }

    public async setStartTime(_startTime?: any, scope?: any) {
        if (((typeof _startTime === 'string') || _startTime === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setStartTime$java_lang_String$umlp_backendrte_common_NotificationScope(_startTime, scope);
        } else if (((typeof _startTime === 'string') || _startTime === null) && scope === undefined) {
            return <any>await this.setStartTime$java_lang_String(_startTime);
        } else throw new Error('invalid overload');
    }

    public setStartTimePresent(val: boolean) {
    }

    public isExactTimeSpecified(): boolean {
        return this._exactTimeSpecified;
    }

    public async setExactTimeSpecified$java_lang_Boolean(_exactTimeSpecified: boolean) {
        await this.setExactTimeSpecified$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_exactTimeSpecified, NotificationScope.ALL);
    }

    public async setExactTimeSpecified$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_exactTimeSpecified: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._exactTimeSpecified;
        this._exactTimeSpecified = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_exactTimeSpecified));
        this.setExactTimeSpecifiedPresent(true);
        this.checkExactTimeSpecified();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetExactTimeSpecified(<Schedule><unknown>this, oldValue, _exactTimeSpecified, scope)
        })(oldValue));
    }

    public async setExactTimeSpecified(_exactTimeSpecified?: any, scope?: any) {
        if (((typeof _exactTimeSpecified === 'boolean') || _exactTimeSpecified === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setExactTimeSpecified$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_exactTimeSpecified, scope);
        } else if (((typeof _exactTimeSpecified === 'boolean') || _exactTimeSpecified === null) && scope === undefined) {
            return <any>await this.setExactTimeSpecified$java_lang_Boolean(_exactTimeSpecified);
        } else throw new Error('invalid overload');
    }

    public setExactTimeSpecifiedPresent(val: boolean) {
    }

    public isApplyToMonitoring(): boolean {
        return this._applyToMonitoring;
    }

    public async setApplyToMonitoring$java_lang_Boolean(_applyToMonitoring: boolean) {
        await this.setApplyToMonitoring$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_applyToMonitoring, NotificationScope.ALL);
    }

    public async setApplyToMonitoring$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_applyToMonitoring: boolean, scope: NotificationScope) {
        const oldValue: boolean = this._applyToMonitoring;
        this._applyToMonitoring = <any>(/* requireNonNull */(obj => {if (obj == undefined || obj == null) { throw Object.defineProperty(new Error(), '__classes', { configurable: true, value: ['java.lang.Throwable','java.lang.Object','java.lang.RuntimeException','java.lang.NullPointerException','java.lang.Exception'] }) } else { return obj}}) (_applyToMonitoring));
        this.setApplyToMonitoringPresent(true);
        this.checkApplyToMonitoring();
        this.scheduleObservers.forEach(((oldValue) => {
            return async (obs) => await obs.maybeNotifySetApplyToMonitoring(<Schedule><unknown>this, oldValue, _applyToMonitoring, scope)
        })(oldValue));
    }

    public async setApplyToMonitoring(_applyToMonitoring?: any, scope?: any) {
        if (((typeof _applyToMonitoring === 'boolean') || _applyToMonitoring === null) && ((typeof scope === 'number') || scope === null)) {
            return <any>await this.setApplyToMonitoring$java_lang_Boolean$umlp_backendrte_common_NotificationScope(_applyToMonitoring, scope);
        } else if (((typeof _applyToMonitoring === 'boolean') || _applyToMonitoring === null) && scope === undefined) {
            return <any>await this.setApplyToMonitoring$java_lang_Boolean(_applyToMonitoring);
        } else throw new Error('invalid overload');
    }

    public setApplyToMonitoringPresent(val: boolean) {
    }

    checkDescription(): boolean {
        let res: boolean = true;
        if (this._description == null){
            res = false;
            ScheduleErrorCollector.reportDescriptionInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkMachine(): boolean {
        let res: boolean = true;
        if (this._machine == null){
            res = false;
            ScheduleErrorCollector.reportMachineInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkDuration(): boolean {
        let res: boolean = true;
        if (this._duration == null){
            res = false;
            ScheduleErrorCollector.reportDurationInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkDurationUnit(): boolean {
        let res: boolean = true;
        if (this._durationUnit == null){
            res = false;
            ScheduleErrorCollector.reportDurationUnitInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkRepeatEvery(): boolean {
        let res: boolean = true;
        if (this._repeatEvery == null){
            res = false;
            ScheduleErrorCollector.reportRepeatEveryInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkRepeatUnit(): boolean {
        let res: boolean = true;
        if (this._repeatUnit == null){
            res = false;
            ScheduleErrorCollector.reportRepeatUnitInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkStartTime(): boolean {
        let res: boolean = true;
        if (this._startTime == null){
            res = false;
            ScheduleErrorCollector.reportStartTimeInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkExactTimeSpecified(): boolean {
        let res: boolean = true;
        if (this._exactTimeSpecified == null){
            res = false;
            ScheduleErrorCollector.reportExactTimeSpecifiedInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    checkApplyToMonitoring(): boolean {
        let res: boolean = true;
        if (this._applyToMonitoring == null){
            res = false;
            ScheduleErrorCollector.reportApplyToMonitoringInvalid(<Schedule><unknown>this);
        }
        return res;
    }

    public checkOCLConstraints(): boolean {
        const res: boolean = true;
        return res;
    }

    public getDurationValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRepeatUnitValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getExactTimeSpecifiedValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getMachineValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getApplyToMonitoringValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDescriptionValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getRepeatEveryValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getStartTimeValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    public getDurationUnitValidationError(): (ValidationError | null) {
        const res: (ValidationError | null) = null;
        return res;
    }

    // Generated by the umlp.jsweet.extension.umlp.UMLPRTEImportAdapter
    public isBuildFinished(): boolean {
        return true;
    }

    public  __className: string = "Schedule";
}
Schedule["__class"] = "dtps.Schedule";
Schedule["__interfaces"] = ["umlp.backendrte.common.GemIdentifiable","umlp.backendrte.common.GemBuildable"];





import { ScheduleErrorCollector } from 'dtps/ScheduleErrorCollector';


import { ScheduleObserver } from 'dtps/ScheduleObserver';


import { ScheduleRepeatUnit } from 'dtps/ScheduleRepeatUnit';


import { ScheduleDurationUnit } from 'dtps/ScheduleDurationUnit';

