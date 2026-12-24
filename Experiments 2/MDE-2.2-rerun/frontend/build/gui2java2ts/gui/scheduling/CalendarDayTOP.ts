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
export abstract class CalendarDayTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = CalendarDayTOP.nextId++;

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
            let hash: number = CalendarDayTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _cell: string;

    _cellSetExternally: boolean;

    /*private*/ _picked: (p1: Schedule) => void;

    _pickedSetExternally: boolean;

    public constructor() {
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._cell === undefined) { this._cell = null; }
        this._cellSetExternally = false;
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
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

    public getCell(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._cell;
    }

    private getCellForAngular__CachedResult: string = undefined;
    public getCellForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellForAngular__CachedResult === undefined) {
            this.getCellForAngular__CachedResult = null;
            this.getCellForAngular__update();
        }
        return this.getCellForAngular__CachedResult;
    }

    public getCellForAngular__update(): void {
        
        Promise.resolve(this.getCellForAngular(
            this.createDomainObserverRegisterFunction('getCellForAngular__update' + this.computeHash([]), () => this.getCellForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCellForAngular__update' + this.computeHash([]), () => this.getCellForAngular__update())
        )).then(__v => this.getCellForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCellForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell");
    }

    public notifyCellObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_cell", "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
        this.getCellForAngular__update();
    }

    public setCell(val: string) {
        this._cellSetExternally = true;
        this._cell = val;
        this.notifyCellObservers();
    }

    setCellInternal(val: string) {
        this._cell = val;
    }

    public getPicked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._picked));
    }

    private getPickedForAngular__CachedResult: (p1: Schedule) => void = undefined;
    public getPickedForAngular__ChangeDetection(): (p1: Schedule) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPickedForAngular__CachedResult === undefined) {
            this.getPickedForAngular__CachedResult = null;
            this.getPickedForAngular__update();
        }
        return this.getPickedForAngular__CachedResult;
    }

    public getPickedForAngular__update(): void {
        
        Promise.resolve(this.getPickedForAngular(
            this.createDomainObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update())
        )).then(__v => this.getPickedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPickedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Schedule) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getPicked(), "_picked")));
    }

    public notifyPickedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
        this.getPickedForAngular__update();
    }

    public setPicked(val: (p1: Schedule) => void) {
        this._pickedSetExternally = true;
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyPickedObservers();
    }

    setPickedInternal(val: (p1: Schedule) => void) {
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public isOutside(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public dayLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getOutsideNumberValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.dayLabel(__regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOutsideNumberValueForAngular__CachedResult: string = undefined;
    public getOutsideNumberValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOutsideNumberValueForAngular__CachedResult === undefined) {
            this.getOutsideNumberValueForAngular__CachedResult = null;
            this.getOutsideNumberValueForAngular__update();
        }
        return this.getOutsideNumberValueForAngular__CachedResult;
    }

    public getOutsideNumberValueForAngular__update(): void {
        
        Promise.resolve(this.getOutsideNumberValueForAngular(
            this.createDomainObserverRegisterFunction('getOutsideNumberValueForAngular__update' + this.computeHash([]), () => this.getOutsideNumberValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOutsideNumberValueForAngular__update' + this.computeHash([]), () => this.getOutsideNumberValueForAngular__update())
        )).then(__v => this.getOutsideNumberValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOutsideNumberValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOutsideNumberValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOutsideNumberHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOutsideNumberHeightForAngular__CachedResult: string = undefined;
    public getOutsideNumberHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOutsideNumberHeightForAngular__CachedResult === undefined) {
            this.getOutsideNumberHeightForAngular__CachedResult = null;
            this.getOutsideNumberHeightForAngular__update();
        }
        return this.getOutsideNumberHeightForAngular__CachedResult;
    }

    public getOutsideNumberHeightForAngular__update(): void {
        
        Promise.resolve(this.getOutsideNumberHeightForAngular(
            this.createDomainObserverRegisterFunction('getOutsideNumberHeightForAngular__update' + this.computeHash([]), () => this.getOutsideNumberHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOutsideNumberHeightForAngular__update' + this.computeHash([]), () => this.getOutsideNumberHeightForAngular__update())
        )).then(__v => this.getOutsideNumberHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOutsideNumberHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOutsideNumberHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayNumberValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.dayLabel(__regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDayNumberValueForAngular__CachedResult: string = undefined;
    public getDayNumberValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberValueForAngular__CachedResult === undefined) {
            this.getDayNumberValueForAngular__CachedResult = null;
            this.getDayNumberValueForAngular__update();
        }
        return this.getDayNumberValueForAngular__CachedResult;
    }

    public getDayNumberValueForAngular__update(): void {
        
        Promise.resolve(this.getDayNumberValueForAngular(
            this.createDomainObserverRegisterFunction('getDayNumberValueForAngular__update' + this.computeHash([]), () => this.getDayNumberValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayNumberValueForAngular__update' + this.computeHash([]), () => this.getDayNumberValueForAngular__update())
        )).then(__v => this.getDayNumberValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayNumberValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayNumberHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDayNumberHeightForAngular__CachedResult: string = undefined;
    public getDayNumberHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberHeightForAngular__CachedResult === undefined) {
            this.getDayNumberHeightForAngular__CachedResult = null;
            this.getDayNumberHeightForAngular__update();
        }
        return this.getDayNumberHeightForAngular__CachedResult;
    }

    public getDayNumberHeightForAngular__update(): void {
        
        Promise.resolve(this.getDayNumberHeightForAngular(
            this.createDomainObserverRegisterFunction('getDayNumberHeightForAngular__update' + this.computeHash([]), () => this.getDayNumberHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayNumberHeightForAngular__update' + this.computeHash([]), () => this.getDayNumberHeightForAngular__update())
        )).then(__v => this.getDayNumberHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayNumberHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOutside(__regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard0ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard0ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard0ConditionForAngular__CachedResult === undefined) {
            this.getGuard0ConditionForAngular__CachedResult = null;
            this.getGuard0ConditionForAngular__update();
        }
        return this.getGuard0ConditionForAngular__CachedResult;
    }

    public getGuard0ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard0ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update())
        )).then(__v => this.getGuard0ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async onDay(val_$_$0: Array<Schedule>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public getChipSchedule(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: Schedule = schedule;
        return val_$;
    }

    private getChipScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getChipScheduleForAngular__ChangeDetection(schedule: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipScheduleForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getChipScheduleForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getChipScheduleForAngular__update(schedule);
        }
        return this.getChipScheduleForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getChipScheduleForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getChipScheduleForAngular(schedule,
            this.createDomainObserverRegisterFunction('getChipScheduleForAngular__update' + this.computeHash([schedule]), () => this.getChipScheduleForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getChipScheduleForAngular__update' + this.computeHash([schedule]), () => this.getChipScheduleForAngular__update(schedule))
        )).then(__v => this.getChipScheduleForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getChipScheduleForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(schedule);
        return __regObsToDomainObj(this.getChipSchedule(schedule, __regObsToDomainObj, __regObsToStateVar));
    }

    public getChipCell(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell");
        return val_$;
    }

    private getChipCellForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getChipCellForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipCellForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getChipCellForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getChipCellForAngular__update(schedule);
        }
        return this.getChipCellForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getChipCellForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getChipCellForAngular(schedule,
            this.createDomainObserverRegisterFunction('getChipCellForAngular__update' + this.computeHash([schedule]), () => this.getChipCellForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getChipCellForAngular__update' + this.computeHash([schedule]), () => this.getChipCellForAngular__update(schedule))
        )).then(__v => this.getChipCellForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getChipCellForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(schedule);
        return this.getChipCell(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public chipPicked(event_$: Schedule, schedule: Schedule) {
        if (this.getPicked() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getPicked());
        }
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.onDay((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult === undefined) {
            this.getIt1IterableForAngular__CachedResult = null;
            this.getIt1IterableForAngular__update();
        }
        return this.getIt1IterableForAngular__CachedResult;
    }

    public getIt1IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt1IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update())
        )).then(__v => this.getIt1IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt1IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDayEntriesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "3px";
        return val_$;
    }

    private getDayEntriesRowGapForAngular__CachedResult: string = undefined;
    public getDayEntriesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayEntriesRowGapForAngular__CachedResult === undefined) {
            this.getDayEntriesRowGapForAngular__CachedResult = null;
            this.getDayEntriesRowGapForAngular__update();
        }
        return this.getDayEntriesRowGapForAngular__CachedResult;
    }

    public getDayEntriesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDayEntriesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDayEntriesRowGapForAngular__update' + this.computeHash([]), () => this.getDayEntriesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayEntriesRowGapForAngular__update' + this.computeHash([]), () => this.getDayEntriesRowGapForAngular__update())
        )).then(__v => this.getDayEntriesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayEntriesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayEntriesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayEntriesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDayEntriesHeightForAngular__CachedResult: string = undefined;
    public getDayEntriesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayEntriesHeightForAngular__CachedResult === undefined) {
            this.getDayEntriesHeightForAngular__CachedResult = null;
            this.getDayEntriesHeightForAngular__update();
        }
        return this.getDayEntriesHeightForAngular__CachedResult;
    }

    public getDayEntriesHeightForAngular__update(): void {
        
        Promise.resolve(this.getDayEntriesHeightForAngular(
            this.createDomainObserverRegisterFunction('getDayEntriesHeightForAngular__update' + this.computeHash([]), () => this.getDayEntriesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayEntriesHeightForAngular__update' + this.computeHash([]), () => this.getDayEntriesHeightForAngular__update())
        )).then(__v => this.getDayEntriesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayEntriesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayEntriesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "3px";
        return val_$;
    }

    private getDayBoxRowGapForAngular__CachedResult: string = undefined;
    public getDayBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayBoxRowGapForAngular__CachedResult === undefined) {
            this.getDayBoxRowGapForAngular__CachedResult = null;
            this.getDayBoxRowGapForAngular__update();
        }
        return this.getDayBoxRowGapForAngular__CachedResult;
    }

    public getDayBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDayBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDayBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDayBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDayBoxRowGapForAngular__update())
        )).then(__v => this.getDayBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDayBoxHeightForAngular__CachedResult: string = undefined;
    public getDayBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayBoxHeightForAngular__CachedResult === undefined) {
            this.getDayBoxHeightForAngular__CachedResult = null;
            this.getDayBoxHeightForAngular__update();
        }
        return this.getDayBoxHeightForAngular__CachedResult;
    }

    public getDayBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getDayBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getDayBoxHeightForAngular__update' + this.computeHash([]), () => this.getDayBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayBoxHeightForAngular__update' + this.computeHash([]), () => this.getDayBoxHeightForAngular__update())
        )).then(__v => this.getDayBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.onDay((await GemListUtil.toArraySync((await this.getSchedules()))), this.getCell())));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initPicked() {
        if (!this._pickedSetExternally){
        }
        await this.initIt1Iterable();
    }

    async initCell() {
        if (!this._cellSetExternally){
        }
        await this.initPicked();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initCell();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
CalendarDayTOP["__class"] = "gui.scheduling.CalendarDayTOP";



