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
export abstract class NextEntryTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = NextEntryTOP.nextId++;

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
            let hash: number = NextEntryTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.NextEntry" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.NextEntry" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_NextEntry_schedule_RoutingId: number;

    /*private*/ _ticks: number;

    _ticksSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_NextEntry_schedule_RoutingId === undefined) { this.gui_scheduling_NextEntry_schedule_RoutingId = null; }
        if (this._ticks === undefined) { this._ticks = null; }
        this._ticksSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.NextEntry" + this.uniqueIdentifier);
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

    public getTicks(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._ticks;
    }

    private getTicksForAngular__CachedResult: number = undefined;
    public getTicksForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTicksForAngular__CachedResult === undefined) {
            this.getTicksForAngular__CachedResult = null;
            this.getTicksForAngular__update();
        }
        return this.getTicksForAngular__CachedResult;
    }

    public getTicksForAngular__update(): void {
        
        Promise.resolve(this.getTicksForAngular(
            this.createDomainObserverRegisterFunction('getTicksForAngular__update' + this.computeHash([]), () => this.getTicksForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTicksForAngular__update' + this.computeHash([]), () => this.getTicksForAngular__update())
        )).then(__v => this.getTicksForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTicksForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getTicks(__regObsToDomainObj, __regObsToStateVar), "_ticks");
    }

    public notifyTicksObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_ticks", "gui.scheduling.NextEntry" + this.uniqueIdentifier);
        this.getTicksForAngular__update();
    }

    public setTicks(val: number) {
        this._ticksSetExternally = true;
        this._ticks = val;
        this.notifyTicksObservers();
    }

    setTicksInternal(val: number) {
        this._ticks = val;
    }

    public machineName(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNextMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.machineName(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNextMachineValueForAngular__CachedResult: string = undefined;
    public getNextMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextMachineValueForAngular__CachedResult === undefined) {
            this.getNextMachineValueForAngular__CachedResult = null;
            this.getNextMachineValueForAngular__update();
        }
        return this.getNextMachineValueForAngular__CachedResult;
    }

    public getNextMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getNextMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getNextMachineValueForAngular__update' + this.computeHash([]), () => this.getNextMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextMachineValueForAngular__update' + this.computeHash([]), () => this.getNextMachineValueForAngular__update())
        )).then(__v => this.getNextMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextMachineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNextMachineHeightForAngular__CachedResult: string = undefined;
    public getNextMachineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextMachineHeightForAngular__CachedResult === undefined) {
            this.getNextMachineHeightForAngular__CachedResult = null;
            this.getNextMachineHeightForAngular__update();
        }
        return this.getNextMachineHeightForAngular__CachedResult;
    }

    public getNextMachineHeightForAngular__update(): void {
        
        Promise.resolve(this.getNextMachineHeightForAngular(
            this.createDomainObserverRegisterFunction('getNextMachineHeightForAngular__update' + this.computeHash([]), () => this.getNextMachineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextMachineHeightForAngular__update' + this.computeHash([]), () => this.getNextMachineHeightForAngular__update())
        )).then(__v => this.getNextMachineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextMachineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextMachineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public duration(val_$_$0: number, val_$_$1: DurationUnit, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNextDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.duration(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDuration(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDurationUnit(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNextDurationValueForAngular__CachedResult: string = undefined;
    public getNextDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextDurationValueForAngular__CachedResult === undefined) {
            this.getNextDurationValueForAngular__CachedResult = null;
            this.getNextDurationValueForAngular__update();
        }
        return this.getNextDurationValueForAngular__CachedResult;
    }

    public getNextDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getNextDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getNextDurationValueForAngular__update' + this.computeHash([]), () => this.getNextDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextDurationValueForAngular__update' + this.computeHash([]), () => this.getNextDurationValueForAngular__update())
        )).then(__v => this.getNextDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextDurationHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNextDurationHeightForAngular__CachedResult: string = undefined;
    public getNextDurationHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextDurationHeightForAngular__CachedResult === undefined) {
            this.getNextDurationHeightForAngular__CachedResult = null;
            this.getNextDurationHeightForAngular__update();
        }
        return this.getNextDurationHeightForAngular__CachedResult;
    }

    public getNextDurationHeightForAngular__update(): void {
        
        Promise.resolve(this.getNextDurationHeightForAngular(
            this.createDomainObserverRegisterFunction('getNextDurationHeightForAngular__update' + this.computeHash([]), () => this.getNextDurationHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextDurationHeightForAngular__update' + this.computeHash([]), () => this.getNextDurationHeightForAngular__update())
        )).then(__v => this.getNextDurationHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextDurationHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextDurationHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public upcoming(val_$_$0: string, val_$_$1: number, val_$_$2: RepeatUnit, val_$_$3: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNextTimeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = this.upcoming(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getStartTime(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatEvery(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatUnit(), __regObsToStateVar(this.getTicks(__regObsToDomainObj, __regObsToStateVar), "_ticks"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNextTimeValueForAngular__CachedResult: string = undefined;
    public getNextTimeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextTimeValueForAngular__CachedResult === undefined) {
            this.getNextTimeValueForAngular__CachedResult = null;
            this.getNextTimeValueForAngular__update();
        }
        return this.getNextTimeValueForAngular__CachedResult;
    }

    public getNextTimeValueForAngular__update(): void {
        
        Promise.resolve(this.getNextTimeValueForAngular(
            this.createDomainObserverRegisterFunction('getNextTimeValueForAngular__update' + this.computeHash([]), () => this.getNextTimeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextTimeValueForAngular__update' + this.computeHash([]), () => this.getNextTimeValueForAngular__update())
        )).then(__v => this.getNextTimeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextTimeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextTimeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextTimeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNextTimeHeightForAngular__CachedResult: string = undefined;
    public getNextTimeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextTimeHeightForAngular__CachedResult === undefined) {
            this.getNextTimeHeightForAngular__CachedResult = null;
            this.getNextTimeHeightForAngular__update();
        }
        return this.getNextTimeHeightForAngular__CachedResult;
    }

    public getNextTimeHeightForAngular__update(): void {
        
        Promise.resolve(this.getNextTimeHeightForAngular(
            this.createDomainObserverRegisterFunction('getNextTimeHeightForAngular__update' + this.computeHash([]), () => this.getNextTimeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextTimeHeightForAngular__update' + this.computeHash([]), () => this.getNextTimeHeightForAngular__update())
        )).then(__v => this.getNextTimeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextTimeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextTimeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getNextBoxRowGapForAngular__CachedResult: string = undefined;
    public getNextBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextBoxRowGapForAngular__CachedResult === undefined) {
            this.getNextBoxRowGapForAngular__CachedResult = null;
            this.getNextBoxRowGapForAngular__update();
        }
        return this.getNextBoxRowGapForAngular__CachedResult;
    }

    public getNextBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getNextBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getNextBoxRowGapForAngular__update' + this.computeHash([]), () => this.getNextBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextBoxRowGapForAngular__update' + this.computeHash([]), () => this.getNextBoxRowGapForAngular__update())
        )).then(__v => this.getNextBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNextBoxHeightForAngular__CachedResult: string = undefined;
    public getNextBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextBoxHeightForAngular__CachedResult === undefined) {
            this.getNextBoxHeightForAngular__CachedResult = null;
            this.getNextBoxHeightForAngular__update();
        }
        return this.getNextBoxHeightForAngular__CachedResult;
    }

    public getNextBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getNextBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getNextBoxHeightForAngular__update' + this.computeHash([]), () => this.getNextBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextBoxHeightForAngular__update' + this.computeHash([]), () => this.getNextBoxHeightForAngular__update())
        )).then(__v => this.getNextBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initTicks() {
        if (!this._ticksSetExternally){
        }
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_NextEntry_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_NextEntry_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        this.initTicks();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
NextEntryTOP["__class"] = "gui.scheduling.NextEntryTOP";



