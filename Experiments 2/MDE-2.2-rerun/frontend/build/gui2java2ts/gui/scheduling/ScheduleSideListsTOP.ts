/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ScheduleSideListsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleSideListsTOP.nextId++;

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
            let hash: number = ScheduleSideListsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _edit: (p1: Schedule) => void;

    _editSetExternally: boolean;

    /*private*/ _ticks: number;

    _ticksSetExternally: boolean;

    public constructor() {
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._edit === undefined) { this._edit = null; }
        this._editSetExternally = false;
        if (this._ticks === undefined) { this._ticks = null; }
        this._ticksSetExternally = false;
    }

    public getSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Schedule> {
        return this._schedules;
    }

    private getSchedulesForAngular__CachedResult: Array<Schedule> = undefined;
    public getSchedulesForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulesForAngular__CachedResult === undefined) {
            this.getSchedulesForAngular__CachedResult = null;
            this.getSchedulesForAngular__update();
        }
        return this.getSchedulesForAngular__CachedResult;
    }

    public getSchedulesForAngular__update(): void {
        
        Promise.resolve(this.getSchedulesForAngular(
            this.createDomainObserverRegisterFunction('getSchedulesForAngular__update' + this.computeHash([]), () => this.getSchedulesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulesForAngular__update' + this.computeHash([]), () => this.getSchedulesForAngular__update())
        )).then(__v => this.getSchedulesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSchedulesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))));
    }

    public notifySchedulesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
        this.getSchedulesForAngular__update();
    }

    public setSchedules(val: Array<Schedule>) {
        this._schedulesSetExternally = true;
        this._schedules = val;
        this.notifySchedulesObservers();
    }

    setSchedulesInternal(val: Array<Schedule>) {
        this._schedules = val;
    }

    public getEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._edit));
    }

    private getEditForAngular__CachedResult: (p1: Schedule) => void = undefined;
    public getEditForAngular__ChangeDetection(): (p1: Schedule) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditForAngular__CachedResult === undefined) {
            this.getEditForAngular__CachedResult = null;
            this.getEditForAngular__update();
        }
        return this.getEditForAngular__CachedResult;
    }

    public getEditForAngular__update(): void {
        
        Promise.resolve(this.getEditForAngular(
            this.createDomainObserverRegisterFunction('getEditForAngular__update' + this.computeHash([]), () => this.getEditForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditForAngular__update' + this.computeHash([]), () => this.getEditForAngular__update())
        )).then(__v => this.getEditForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getEdit(), "_edit")));
    }

    public notifyEditObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_edit", "gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
        this.getEditForAngular__update();
    }

    public setEdit(val: (p1: Schedule) => void) {
        this._editSetExternally = true;
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyEditObservers();
    }

    setEditInternal(val: (p1: Schedule) => void) {
        this._edit = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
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
        
        ComponentObserverManager.callStateVariableObserver("_ticks", "gui.scheduling.ScheduleSideLists" + this.uniqueIdentifier);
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

    public async nextConfirmed(val_$_$0: Array<Schedule>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public getDueEntrySchedule(due: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(due);
        if (false){
            return null;
        }
        const val_$: Schedule = due;
        return val_$;
    }

    private getDueEntryScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getDueEntryScheduleForAngular__ChangeDetection(due: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDueEntryScheduleForAngular__CachedResult.get([due.getGemId()]) === undefined) {
            this.getDueEntryScheduleForAngular__CachedResult.set([due.getGemId()], null);
            this.getDueEntryScheduleForAngular__update(due);
        }
        return this.getDueEntryScheduleForAngular__CachedResult.get([due.getGemId()]);
    }

    public getDueEntryScheduleForAngular__update(due: Schedule): void {
        
        Promise.resolve(this.getDueEntryScheduleForAngular(due,
            this.createDomainObserverRegisterFunction('getDueEntryScheduleForAngular__update' + this.computeHash([due]), () => this.getDueEntryScheduleForAngular__update(due)),
            this.createStateVarObserverRegisterFunction('getDueEntryScheduleForAngular__update' + this.computeHash([due]), () => this.getDueEntryScheduleForAngular__update(due))
        )).then(__v => this.getDueEntryScheduleForAngular__CachedResult.set([due.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDueEntryScheduleForAngular(due: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(due);
        return __regObsToDomainObj(this.getDueEntrySchedule(due, __regObsToDomainObj, __regObsToStateVar));
    }

    public getDueEntryTicks(due: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(due);
        if (false){
            return null;
        }
        const val_$: number = __regObsToStateVar(this.getTicks(__regObsToDomainObj, __regObsToStateVar), "_ticks");
        return val_$;
    }

    private getDueEntryTicksForAngular__CachedResult: ManyKeysMap<any, number> = new ManyKeysMap()
    public getDueEntryTicksForAngular__ChangeDetection(due: Schedule): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDueEntryTicksForAngular__CachedResult.get([due.getGemId()]) === undefined) {
            this.getDueEntryTicksForAngular__CachedResult.set([due.getGemId()], null);
            this.getDueEntryTicksForAngular__update(due);
        }
        return this.getDueEntryTicksForAngular__CachedResult.get([due.getGemId()]);
    }

    public getDueEntryTicksForAngular__update(due: Schedule): void {
        
        Promise.resolve(this.getDueEntryTicksForAngular(due,
            this.createDomainObserverRegisterFunction('getDueEntryTicksForAngular__update' + this.computeHash([due]), () => this.getDueEntryTicksForAngular__update(due)),
            this.createStateVarObserverRegisterFunction('getDueEntryTicksForAngular__update' + this.computeHash([due]), () => this.getDueEntryTicksForAngular__update(due))
        )).then(__v => this.getDueEntryTicksForAngular__CachedResult.set([due.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDueEntryTicksForAngular(due: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        __regObsToDomainObj(due);
        return this.getDueEntryTicks(due, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.nextConfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getTicks(__regObsToDomainObj, __regObsToStateVar), "_ticks"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async hasNoConfirmed(val_$_$0: Array<Schedule>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getNoNextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No confirmed schedule";
        return val_$;
    }

    private getNoNextValueForAngular__CachedResult: string = undefined;
    public getNoNextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoNextValueForAngular__CachedResult === undefined) {
            this.getNoNextValueForAngular__CachedResult = null;
            this.getNoNextValueForAngular__update();
        }
        return this.getNoNextValueForAngular__CachedResult;
    }

    public getNoNextValueForAngular__update(): void {
        
        Promise.resolve(this.getNoNextValueForAngular(
            this.createDomainObserverRegisterFunction('getNoNextValueForAngular__update' + this.computeHash([]), () => this.getNoNextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoNextValueForAngular__update' + this.computeHash([]), () => this.getNoNextValueForAngular__update())
        )).then(__v => this.getNoNextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoNextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoNextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoNextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNoNextHeightForAngular__CachedResult: string = undefined;
    public getNoNextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoNextHeightForAngular__CachedResult === undefined) {
            this.getNoNextHeightForAngular__CachedResult = null;
            this.getNoNextHeightForAngular__update();
        }
        return this.getNoNextHeightForAngular__CachedResult;
    }

    public getNoNextHeightForAngular__update(): void {
        
        Promise.resolve(this.getNoNextHeightForAngular(
            this.createDomainObserverRegisterFunction('getNoNextHeightForAngular__update' + this.computeHash([]), () => this.getNoNextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoNextHeightForAngular__update' + this.computeHash([]), () => this.getNoNextHeightForAngular__update())
        )).then(__v => this.getNoNextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoNextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoNextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasNoConfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getTicks(__regObsToDomainObj, __regObsToStateVar), "_ticks"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard1ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard1ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard1ConditionForAngular__CachedResult === undefined) {
            this.getGuard1ConditionForAngular__CachedResult = null;
            this.getGuard1ConditionForAngular__update();
        }
        return this.getGuard1ConditionForAngular__CachedResult;
    }

    public getGuard1ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard1ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([]), () => this.getGuard1ConditionForAngular__update())
        )).then(__v => this.getGuard1ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getNextBodyRowGapForAngular__CachedResult: string = undefined;
    public getNextBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextBodyRowGapForAngular__CachedResult === undefined) {
            this.getNextBodyRowGapForAngular__CachedResult = null;
            this.getNextBodyRowGapForAngular__update();
        }
        return this.getNextBodyRowGapForAngular__CachedResult;
    }

    public getNextBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getNextBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getNextBodyRowGapForAngular__update' + this.computeHash([]), () => this.getNextBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextBodyRowGapForAngular__update' + this.computeHash([]), () => this.getNextBodyRowGapForAngular__update())
        )).then(__v => this.getNextBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNextBodyHeightForAngular__CachedResult: string = undefined;
    public getNextBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextBodyHeightForAngular__CachedResult === undefined) {
            this.getNextBodyHeightForAngular__CachedResult = null;
            this.getNextBodyHeightForAngular__update();
        }
        return this.getNextBodyHeightForAngular__CachedResult;
    }

    public getNextBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getNextBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getNextBodyHeightForAngular__update' + this.computeHash([]), () => this.getNextBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextBodyHeightForAngular__update' + this.computeHash([]), () => this.getNextBodyHeightForAngular__update())
        )).then(__v => this.getNextBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNextCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Next maintenance";
        return val_$;
    }

    private getNextCardTitleForAngular__CachedResult: string = undefined;
    public getNextCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextCardTitleForAngular__CachedResult === undefined) {
            this.getNextCardTitleForAngular__CachedResult = null;
            this.getNextCardTitleForAngular__update();
        }
        return this.getNextCardTitleForAngular__CachedResult;
    }

    public getNextCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getNextCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getNextCardTitleForAngular__update' + this.computeHash([]), () => this.getNextCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextCardTitleForAngular__update' + this.computeHash([]), () => this.getNextCardTitleForAngular__update())
        )).then(__v => this.getNextCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public async unconfirmed(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public getOpenEntrySchedule(untimed: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(untimed);
        if (false){
            return null;
        }
        const val_$: Schedule = untimed;
        return val_$;
    }

    private getOpenEntryScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getOpenEntryScheduleForAngular__ChangeDetection(untimed: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenEntryScheduleForAngular__CachedResult.get([untimed.getGemId()]) === undefined) {
            this.getOpenEntryScheduleForAngular__CachedResult.set([untimed.getGemId()], null);
            this.getOpenEntryScheduleForAngular__update(untimed);
        }
        return this.getOpenEntryScheduleForAngular__CachedResult.get([untimed.getGemId()]);
    }

    public getOpenEntryScheduleForAngular__update(untimed: Schedule): void {
        
        Promise.resolve(this.getOpenEntryScheduleForAngular(untimed,
            this.createDomainObserverRegisterFunction('getOpenEntryScheduleForAngular__update' + this.computeHash([untimed]), () => this.getOpenEntryScheduleForAngular__update(untimed)),
            this.createStateVarObserverRegisterFunction('getOpenEntryScheduleForAngular__update' + this.computeHash([untimed]), () => this.getOpenEntryScheduleForAngular__update(untimed))
        )).then(__v => this.getOpenEntryScheduleForAngular__CachedResult.set([untimed.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getOpenEntryScheduleForAngular(untimed: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(untimed);
        return __regObsToDomainObj(this.getOpenEntrySchedule(untimed, __regObsToDomainObj, __regObsToStateVar));
    }

    public openEntryEdit(event_$: Schedule, untimed: Schedule) {
        if (this.getEdit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getEdit());
        }
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.unconfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt2IterableForAngular__CachedResult === undefined) {
            this.getIt2IterableForAngular__CachedResult = null;
            this.getIt2IterableForAngular__update();
        }
        return this.getIt2IterableForAngular__CachedResult;
    }

    public getIt2IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt2IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update())
        )).then(__v => this.getIt2IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt2IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async hasNoUnconfirmed(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getNoOpenValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Every schedule has a time";
        return val_$;
    }

    private getNoOpenValueForAngular__CachedResult: string = undefined;
    public getNoOpenValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoOpenValueForAngular__CachedResult === undefined) {
            this.getNoOpenValueForAngular__CachedResult = null;
            this.getNoOpenValueForAngular__update();
        }
        return this.getNoOpenValueForAngular__CachedResult;
    }

    public getNoOpenValueForAngular__update(): void {
        
        Promise.resolve(this.getNoOpenValueForAngular(
            this.createDomainObserverRegisterFunction('getNoOpenValueForAngular__update' + this.computeHash([]), () => this.getNoOpenValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoOpenValueForAngular__update' + this.computeHash([]), () => this.getNoOpenValueForAngular__update())
        )).then(__v => this.getNoOpenValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoOpenValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoOpenValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoOpenHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNoOpenHeightForAngular__CachedResult: string = undefined;
    public getNoOpenHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoOpenHeightForAngular__CachedResult === undefined) {
            this.getNoOpenHeightForAngular__CachedResult = null;
            this.getNoOpenHeightForAngular__update();
        }
        return this.getNoOpenHeightForAngular__CachedResult;
    }

    public getNoOpenHeightForAngular__update(): void {
        
        Promise.resolve(this.getNoOpenHeightForAngular(
            this.createDomainObserverRegisterFunction('getNoOpenHeightForAngular__update' + this.computeHash([]), () => this.getNoOpenHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoOpenHeightForAngular__update' + this.computeHash([]), () => this.getNoOpenHeightForAngular__update())
        )).then(__v => this.getNoOpenHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoOpenHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoOpenHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasNoUnconfirmed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard3ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult === undefined) {
            this.getGuard3ConditionForAngular__CachedResult = null;
            this.getGuard3ConditionForAngular__update();
        }
        return this.getGuard3ConditionForAngular__CachedResult;
    }

    public getGuard3ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update())
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getOpenBodyRowGapForAngular__CachedResult: string = undefined;
    public getOpenBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenBodyRowGapForAngular__CachedResult === undefined) {
            this.getOpenBodyRowGapForAngular__CachedResult = null;
            this.getOpenBodyRowGapForAngular__update();
        }
        return this.getOpenBodyRowGapForAngular__CachedResult;
    }

    public getOpenBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getOpenBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getOpenBodyRowGapForAngular__update' + this.computeHash([]), () => this.getOpenBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenBodyRowGapForAngular__update' + this.computeHash([]), () => this.getOpenBodyRowGapForAngular__update())
        )).then(__v => this.getOpenBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOpenBodyHeightForAngular__CachedResult: string = undefined;
    public getOpenBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenBodyHeightForAngular__CachedResult === undefined) {
            this.getOpenBodyHeightForAngular__CachedResult = null;
            this.getOpenBodyHeightForAngular__update();
        }
        return this.getOpenBodyHeightForAngular__CachedResult;
    }

    public getOpenBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getOpenBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getOpenBodyHeightForAngular__update' + this.computeHash([]), () => this.getOpenBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenBodyHeightForAngular__update' + this.computeHash([]), () => this.getOpenBodyHeightForAngular__update())
        )).then(__v => this.getOpenBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOpenCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Without fixed time";
        return val_$;
    }

    private getOpenCardTitleForAngular__CachedResult: string = undefined;
    public getOpenCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenCardTitleForAngular__CachedResult === undefined) {
            this.getOpenCardTitleForAngular__CachedResult = null;
            this.getOpenCardTitleForAngular__update();
        }
        return this.getOpenCardTitleForAngular__CachedResult;
    }

    public getOpenCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getOpenCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getOpenCardTitleForAngular__update' + this.computeHash([]), () => this.getOpenCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenCardTitleForAngular__update' + this.computeHash([]), () => this.getOpenCardTitleForAngular__update())
        )).then(__v => this.getOpenCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOpenCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getSideColumnRowGapForAngular__CachedResult: string = undefined;
    public getSideColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideColumnRowGapForAngular__CachedResult === undefined) {
            this.getSideColumnRowGapForAngular__CachedResult = null;
            this.getSideColumnRowGapForAngular__update();
        }
        return this.getSideColumnRowGapForAngular__CachedResult;
    }

    public getSideColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSideColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSideColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSideColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSideColumnRowGapForAngular__update())
        )).then(__v => this.getSideColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSideColumnHeightForAngular__CachedResult: string = undefined;
    public getSideColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideColumnHeightForAngular__CachedResult === undefined) {
            this.getSideColumnHeightForAngular__CachedResult = null;
            this.getSideColumnHeightForAngular__update();
        }
        return this.getSideColumnHeightForAngular__CachedResult;
    }

    public getSideColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSideColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSideColumnHeightForAngular__update' + this.computeHash([]), () => this.getSideColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideColumnHeightForAngular__update' + this.computeHash([]), () => this.getSideColumnHeightForAngular__update())
        )).then(__v => this.getSideColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.nextConfirmed((await GemListUtil.toArraySync((await this.getSchedules()))), this.getTicks())));
            for(let index = 0; index < array.length; index++) {
                let due = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.unconfirmed((await GemListUtil.toArraySync((await this.getSchedules()))))));
            for(let index = 0; index < array.length; index++) {
                let untimed = array[index];
                {
                }
            }
        }
    }

    async initTicks() {
        if (!this._ticksSetExternally){
            this.setTicks(0);
        }
        await this.initIt0Iterable();
        await this.initIt2Iterable();
    }

    async initEdit() {
        if (!this._editSetExternally){
        }
        await this.initTicks();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initEdit();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
ScheduleSideListsTOP["__class"] = "gui.scheduling.ScheduleSideListsTOP";



