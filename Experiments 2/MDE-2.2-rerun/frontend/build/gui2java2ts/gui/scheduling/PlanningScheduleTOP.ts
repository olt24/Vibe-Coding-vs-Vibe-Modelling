/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { DurationUnit } from 'dtps/DurationUnit';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class PlanningScheduleTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = PlanningScheduleTOP.nextId++;

    private static nextHash: number = 0;
    protected hashes: ManyKeysMap<any, number> = new ManyKeysMap();
    protected computeHash(objs: any[]): number {
        let key = [];
        for (const obj of objs) {
            if (typeof obj.getGemId === 'function') {
                key.push(obj.getGemId());
            } else {
                key.push(obj);
            }
        }
        if (this.hashes.has(key)) {
            return this.hashes.get(key);
        } else {
            let hash: number = PlanningScheduleTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.PlanningSchedule" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.PlanningSchedule" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_PlanningSchedule_schedule_RoutingId: number;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_PlanningSchedule_schedule_RoutingId === undefined) { this.gui_scheduling_PlanningSchedule_schedule_RoutingId = null; }
    }

    public getSchedule(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        return this._schedule;
    }

    private getScheduleForAngular__CachedResult: Schedule = undefined;
    public getScheduleForAngular__ChangeDetection(): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleForAngular__CachedResult === undefined) {
            this.getScheduleForAngular__CachedResult = null;
            this.getScheduleForAngular__update();
        }
        return this.getScheduleForAngular__CachedResult;
    }

    public getScheduleForAngular__update(): void {
        
        Promise.resolve(this.getScheduleForAngular(
            this.createDomainObserverRegisterFunction('getScheduleForAngular__update' + this.computeHash([]), () => this.getScheduleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleForAngular__update' + this.computeHash([]), () => this.getScheduleForAngular__update())
        )).then(__v => this.getScheduleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        return __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule"));
    }

    public notifyScheduleObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.PlanningSchedule" + this.uniqueIdentifier);
        this.getScheduleForAngular__update();
    }

    public setSchedule(val: Schedule) {
        this._scheduleSetExternally = true;
        this._schedule = val;
        this.notifyScheduleObservers();
    }

    setScheduleInternal(val: Schedule) {
        this._schedule = val;
    }

    public getLineDescriptionValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDescription();
        return val_$;
    }

    private getLineDescriptionValueForAngular__CachedResult: string = undefined;
    public getLineDescriptionValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineDescriptionValueForAngular__CachedResult === undefined) {
            this.getLineDescriptionValueForAngular__CachedResult = null;
            this.getLineDescriptionValueForAngular__update();
        }
        return this.getLineDescriptionValueForAngular__CachedResult;
    }

    public getLineDescriptionValueForAngular__update(): void {
        
        Promise.resolve(this.getLineDescriptionValueForAngular(
            this.createDomainObserverRegisterFunction('getLineDescriptionValueForAngular__update' + this.computeHash([]), () => this.getLineDescriptionValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineDescriptionValueForAngular__update' + this.computeHash([]), () => this.getLineDescriptionValueForAngular__update())
        )).then(__v => this.getLineDescriptionValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineDescriptionValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineDescriptionValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public machineName(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLineMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.machineName(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineMachineValueForAngular__CachedResult: string = undefined;
    public getLineMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineMachineValueForAngular__CachedResult === undefined) {
            this.getLineMachineValueForAngular__CachedResult = null;
            this.getLineMachineValueForAngular__update();
        }
        return this.getLineMachineValueForAngular__CachedResult;
    }

    public getLineMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getLineMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getLineMachineValueForAngular__update' + this.computeHash([]), () => this.getLineMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineMachineValueForAngular__update' + this.computeHash([]), () => this.getLineMachineValueForAngular__update())
        )).then(__v => this.getLineMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public start(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLineStartValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.start(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getStartTime(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineStartValueForAngular__CachedResult: string = undefined;
    public getLineStartValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineStartValueForAngular__CachedResult === undefined) {
            this.getLineStartValueForAngular__CachedResult = null;
            this.getLineStartValueForAngular__update();
        }
        return this.getLineStartValueForAngular__CachedResult;
    }

    public getLineStartValueForAngular__update(): void {
        
        Promise.resolve(this.getLineStartValueForAngular(
            this.createDomainObserverRegisterFunction('getLineStartValueForAngular__update' + this.computeHash([]), () => this.getLineStartValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineStartValueForAngular__update' + this.computeHash([]), () => this.getLineStartValueForAngular__update())
        )).then(__v => this.getLineStartValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineStartValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineStartValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public duration(val_$_$0: number, val_$_$1: DurationUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLineDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.duration(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDuration(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDurationUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineDurationValueForAngular__CachedResult: string = undefined;
    public getLineDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineDurationValueForAngular__CachedResult === undefined) {
            this.getLineDurationValueForAngular__CachedResult = null;
            this.getLineDurationValueForAngular__update();
        }
        return this.getLineDurationValueForAngular__CachedResult;
    }

    public getLineDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getLineDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getLineDurationValueForAngular__update' + this.computeHash([]), () => this.getLineDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineDurationValueForAngular__update' + this.computeHash([]), () => this.getLineDurationValueForAngular__update())
        )).then(__v => this.getLineDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public interval(val_$_$0: number, val_$_$1: RepeatUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLineIntervalValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.interval(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatEvery(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineIntervalValueForAngular__CachedResult: string = undefined;
    public getLineIntervalValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineIntervalValueForAngular__CachedResult === undefined) {
            this.getLineIntervalValueForAngular__CachedResult = null;
            this.getLineIntervalValueForAngular__update();
        }
        return this.getLineIntervalValueForAngular__CachedResult;
    }

    public getLineIntervalValueForAngular__update(): void {
        
        Promise.resolve(this.getLineIntervalValueForAngular(
            this.createDomainObserverRegisterFunction('getLineIntervalValueForAngular__update' + this.computeHash([]), () => this.getLineIntervalValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineIntervalValueForAngular__update' + this.computeHash([]), () => this.getLineIntervalValueForAngular__update())
        )).then(__v => this.getLineIntervalValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineIntervalValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineIntervalValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public yesNo(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLineConfirmedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.yesNo(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).isExactTimeSpecified(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLineConfirmedValueForAngular__CachedResult: string = undefined;
    public getLineConfirmedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineConfirmedValueForAngular__CachedResult === undefined) {
            this.getLineConfirmedValueForAngular__CachedResult = null;
            this.getLineConfirmedValueForAngular__update();
        }
        return this.getLineConfirmedValueForAngular__CachedResult;
    }

    public getLineConfirmedValueForAngular__update(): void {
        
        Promise.resolve(this.getLineConfirmedValueForAngular(
            this.createDomainObserverRegisterFunction('getLineConfirmedValueForAngular__update' + this.computeHash([]), () => this.getLineConfirmedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineConfirmedValueForAngular__update' + this.computeHash([]), () => this.getLineConfirmedValueForAngular__update())
        )).then(__v => this.getLineConfirmedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineConfirmedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineConfirmedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlanningLineHeightForAngular__CachedResult: string = undefined;
    public getPlanningLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningLineHeightForAngular__CachedResult === undefined) {
            this.getPlanningLineHeightForAngular__CachedResult = null;
            this.getPlanningLineHeightForAngular__update();
        }
        return this.getPlanningLineHeightForAngular__CachedResult;
    }

    public getPlanningLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlanningLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlanningLineHeightForAngular__update' + this.computeHash([]), () => this.getPlanningLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanningLineHeightForAngular__update' + this.computeHash([]), () => this.getPlanningLineHeightForAngular__update())
        )).then(__v => this.getPlanningLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanningLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanningLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_PlanningSchedule_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_PlanningSchedule_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
PlanningScheduleTOP["__class"] = "gui.scheduling.PlanningScheduleTOP";



