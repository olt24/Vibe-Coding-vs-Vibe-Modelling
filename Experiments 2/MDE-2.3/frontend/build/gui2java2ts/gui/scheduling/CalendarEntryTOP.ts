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
export abstract class CalendarEntryTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = CalendarEntryTOP.nextId++;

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
            let hash: number = CalendarEntryTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_CalendarEntry_schedule_RoutingId: number;

    /*private*/ _day: string;

    _daySetExternally: boolean;

    /*private*/ _selected: (p1: void) => void;

    _selectedSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_CalendarEntry_schedule_RoutingId === undefined) { this.gui_scheduling_CalendarEntry_schedule_RoutingId = null; }
        if (this._day === undefined) { this._day = null; }
        this._daySetExternally = false;
        if (this._selected === undefined) { this._selected = null; }
        this._selectedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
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

    public getDay(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._day;
    }

    private getDayForAngular__CachedResult: string = undefined;
    public getDayForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayForAngular__CachedResult === undefined) {
            this.getDayForAngular__CachedResult = null;
            this.getDayForAngular__update();
        }
        return this.getDayForAngular__CachedResult;
    }

    public getDayForAngular__update(): void {
        
        Promise.resolve(this.getDayForAngular(
            this.createDomainObserverRegisterFunction('getDayForAngular__update' + this.computeHash([]), () => this.getDayForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayForAngular__update' + this.computeHash([]), () => this.getDayForAngular__update())
        )).then(__v => this.getDayForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day");
    }

    public notifyDayObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_day", "gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
        this.getDayForAngular__update();
    }

    public setDay(val: string) {
        this._daySetExternally = true;
        this._day = val;
        this.notifyDayObservers();
    }

    setDayInternal(val: string) {
        this._day = val;
    }

    public getSelected(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._selected));
    }

    private getSelectedForAngular__CachedResult: (p1: void) => void = undefined;
    public getSelectedForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedForAngular__CachedResult === undefined) {
            this.getSelectedForAngular__CachedResult = null;
            this.getSelectedForAngular__update();
        }
        return this.getSelectedForAngular__CachedResult;
    }

    public getSelectedForAngular__update(): void {
        
        Promise.resolve(this.getSelectedForAngular(
            this.createDomainObserverRegisterFunction('getSelectedForAngular__update' + this.computeHash([]), () => this.getSelectedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedForAngular__update' + this.computeHash([]), () => this.getSelectedForAngular__update())
        )).then(__v => this.getSelectedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getSelected(), "_selected")));
    }

    public notifySelectedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selected", "gui.scheduling.CalendarEntry" + this.uniqueIdentifier);
        this.getSelectedForAngular__update();
    }

    public setSelected(val: (p1: void) => void) {
        this._selectedSetExternally = true;
        this._selected = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifySelectedObservers();
    }

    setSelectedInternal(val: (p1: void) => void) {
        this._selected = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public isSortingLine(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getTimes(val_$_$0: Schedule, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getLabel(val_$_$0: Schedule, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public select(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getSortingLineEntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSortingLineEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingLineEntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineEntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getSortingLineEntryLabelForAngular__CachedResult.set([time], null);
            this.getSortingLineEntryLabelForAngular__update(time);
        }
        return this.getSortingLineEntryLabelForAngular__CachedResult.get([time]);
    }

    public getSortingLineEntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getSortingLineEntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getSortingLineEntryLabelForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getSortingLineEntryLabelForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryLabelForAngular__update(time))
        )).then(__v => this.getSortingLineEntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getSortingLineEntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getSortingLineEntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineEntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getSortingLineEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingLineEntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineEntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getSortingLineEntryWidthForAngular__CachedResult.set([time], null);
            this.getSortingLineEntryWidthForAngular__update(time);
        }
        return this.getSortingLineEntryWidthForAngular__CachedResult.get([time]);
    }

    public getSortingLineEntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getSortingLineEntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getSortingLineEntryWidthForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getSortingLineEntryWidthForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryWidthForAngular__update(time))
        )).then(__v => this.getSortingLineEntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getSortingLineEntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineEntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineEntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getSortingLineEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingLineEntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineEntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getSortingLineEntryMarginForAngular__CachedResult.set([time], null);
            this.getSortingLineEntryMarginForAngular__update(time);
        }
        return this.getSortingLineEntryMarginForAngular__CachedResult.get([time]);
    }

    public getSortingLineEntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getSortingLineEntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getSortingLineEntryMarginForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getSortingLineEntryMarginForAngular__update' + this.computeHash([time]), () => this.getSortingLineEntryMarginForAngular__update(time))
        )).then(__v => this.getSortingLineEntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getSortingLineEntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineEntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public sortingLineEntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortingLineListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSortingLineListHeightForAngular__CachedResult: string = undefined;
    public getSortingLineListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineListHeightForAngular__CachedResult === undefined) {
            this.getSortingLineListHeightForAngular__CachedResult = null;
            this.getSortingLineListHeightForAngular__update();
        }
        return this.getSortingLineListHeightForAngular__CachedResult;
    }

    public getSortingLineListHeightForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineListHeightForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineListHeightForAngular__update' + this.computeHash([]), () => this.getSortingLineListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineListHeightForAngular__update' + this.computeHash([]), () => this.getSortingLineListHeightForAngular__update())
        )).then(__v => this.getSortingLineListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getSortingLineListRowGapForAngular__CachedResult: string = undefined;
    public getSortingLineListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineListRowGapForAngular__CachedResult === undefined) {
            this.getSortingLineListRowGapForAngular__CachedResult = null;
            this.getSortingLineListRowGapForAngular__update();
        }
        return this.getSortingLineListRowGapForAngular__CachedResult;
    }

    public getSortingLineListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineListRowGapForAngular__update' + this.computeHash([]), () => this.getSortingLineListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineListRowGapForAngular__update' + this.computeHash([]), () => this.getSortingLineListRowGapForAngular__update())
        )).then(__v => this.getSortingLineListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isSortingLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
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

    public isFirstGripper(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getVacuumGripper1EntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getVacuumGripper1EntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper1EntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1EntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper1EntryLabelForAngular__CachedResult.set([time], null);
            this.getVacuumGripper1EntryLabelForAngular__update(time);
        }
        return this.getVacuumGripper1EntryLabelForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper1EntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper1EntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper1EntryLabelForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1EntryLabelForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryLabelForAngular__update(time))
        )).then(__v => this.getVacuumGripper1EntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getVacuumGripper1EntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getVacuumGripper1EntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1EntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getVacuumGripper1EntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper1EntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1EntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper1EntryWidthForAngular__CachedResult.set([time], null);
            this.getVacuumGripper1EntryWidthForAngular__update(time);
        }
        return this.getVacuumGripper1EntryWidthForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper1EntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper1EntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper1EntryWidthForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1EntryWidthForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryWidthForAngular__update(time))
        )).then(__v => this.getVacuumGripper1EntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper1EntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1EntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1EntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getVacuumGripper1EntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper1EntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1EntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper1EntryMarginForAngular__CachedResult.set([time], null);
            this.getVacuumGripper1EntryMarginForAngular__update(time);
        }
        return this.getVacuumGripper1EntryMarginForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper1EntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper1EntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper1EntryMarginForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1EntryMarginForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper1EntryMarginForAngular__update(time))
        )).then(__v => this.getVacuumGripper1EntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper1EntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1EntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper1EntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt3IterableForAngular__CachedResult === undefined) {
            this.getIt3IterableForAngular__CachedResult = null;
            this.getIt3IterableForAngular__update();
        }
        return this.getIt3IterableForAngular__CachedResult;
    }

    public getIt3IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt3IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update())
        )).then(__v => this.getIt3IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt3IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getVacuumGripper1ListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getVacuumGripper1ListHeightForAngular__CachedResult: string = undefined;
    public getVacuumGripper1ListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1ListHeightForAngular__CachedResult === undefined) {
            this.getVacuumGripper1ListHeightForAngular__CachedResult = null;
            this.getVacuumGripper1ListHeightForAngular__update();
        }
        return this.getVacuumGripper1ListHeightForAngular__CachedResult;
    }

    public getVacuumGripper1ListHeightForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1ListHeightForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1ListHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1ListHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ListHeightForAngular__update())
        )).then(__v => this.getVacuumGripper1ListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1ListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1ListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1ListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getVacuumGripper1ListRowGapForAngular__CachedResult: string = undefined;
    public getVacuumGripper1ListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1ListRowGapForAngular__CachedResult === undefined) {
            this.getVacuumGripper1ListRowGapForAngular__CachedResult = null;
            this.getVacuumGripper1ListRowGapForAngular__update();
        }
        return this.getVacuumGripper1ListRowGapForAngular__CachedResult;
    }

    public getVacuumGripper1ListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1ListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1ListRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1ListRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ListRowGapForAngular__update())
        )).then(__v => this.getVacuumGripper1ListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1ListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1ListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isFirstGripper(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard2ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult === undefined) {
            this.getGuard2ConditionForAngular__CachedResult = null;
            this.getGuard2ConditionForAngular__update();
        }
        return this.getGuard2ConditionForAngular__CachedResult;
    }

    public getGuard2ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update())
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isConveyorBelt(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getConveyorBeltEntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConveyorBeltEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConveyorBeltEntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltEntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getConveyorBeltEntryLabelForAngular__CachedResult.set([time], null);
            this.getConveyorBeltEntryLabelForAngular__update(time);
        }
        return this.getConveyorBeltEntryLabelForAngular__CachedResult.get([time]);
    }

    public getConveyorBeltEntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getConveyorBeltEntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getConveyorBeltEntryLabelForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getConveyorBeltEntryLabelForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryLabelForAngular__update(time))
        )).then(__v => this.getConveyorBeltEntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getConveyorBeltEntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getConveyorBeltEntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltEntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getConveyorBeltEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConveyorBeltEntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltEntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getConveyorBeltEntryWidthForAngular__CachedResult.set([time], null);
            this.getConveyorBeltEntryWidthForAngular__update(time);
        }
        return this.getConveyorBeltEntryWidthForAngular__CachedResult.get([time]);
    }

    public getConveyorBeltEntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getConveyorBeltEntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getConveyorBeltEntryWidthForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getConveyorBeltEntryWidthForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryWidthForAngular__update(time))
        )).then(__v => this.getConveyorBeltEntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getConveyorBeltEntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltEntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltEntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getConveyorBeltEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConveyorBeltEntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltEntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getConveyorBeltEntryMarginForAngular__CachedResult.set([time], null);
            this.getConveyorBeltEntryMarginForAngular__update(time);
        }
        return this.getConveyorBeltEntryMarginForAngular__CachedResult.get([time]);
    }

    public getConveyorBeltEntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getConveyorBeltEntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getConveyorBeltEntryMarginForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getConveyorBeltEntryMarginForAngular__update' + this.computeHash([time]), () => this.getConveyorBeltEntryMarginForAngular__update(time))
        )).then(__v => this.getConveyorBeltEntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getConveyorBeltEntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltEntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public conveyorBeltEntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt5IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt5IterableForAngular__CachedResult === undefined) {
            this.getIt5IterableForAngular__CachedResult = null;
            this.getIt5IterableForAngular__update();
        }
        return this.getIt5IterableForAngular__CachedResult;
    }

    public getIt5IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt5IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([]), () => this.getIt5IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([]), () => this.getIt5IterableForAngular__update())
        )).then(__v => this.getIt5IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt5IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getConveyorBeltListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getConveyorBeltListHeightForAngular__CachedResult: string = undefined;
    public getConveyorBeltListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltListHeightForAngular__CachedResult === undefined) {
            this.getConveyorBeltListHeightForAngular__CachedResult = null;
            this.getConveyorBeltListHeightForAngular__update();
        }
        return this.getConveyorBeltListHeightForAngular__CachedResult;
    }

    public getConveyorBeltListHeightForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltListHeightForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltListHeightForAngular__update' + this.computeHash([]), () => this.getConveyorBeltListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltListHeightForAngular__update' + this.computeHash([]), () => this.getConveyorBeltListHeightForAngular__update())
        )).then(__v => this.getConveyorBeltListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getConveyorBeltListRowGapForAngular__CachedResult: string = undefined;
    public getConveyorBeltListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltListRowGapForAngular__CachedResult === undefined) {
            this.getConveyorBeltListRowGapForAngular__CachedResult = null;
            this.getConveyorBeltListRowGapForAngular__update();
        }
        return this.getConveyorBeltListRowGapForAngular__CachedResult;
    }

    public getConveyorBeltListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltListRowGapForAngular__update' + this.computeHash([]), () => this.getConveyorBeltListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltListRowGapForAngular__update' + this.computeHash([]), () => this.getConveyorBeltListRowGapForAngular__update())
        )).then(__v => this.getConveyorBeltListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isConveyorBelt(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard4ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard4ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard4ConditionForAngular__CachedResult === undefined) {
            this.getGuard4ConditionForAngular__CachedResult = null;
            this.getGuard4ConditionForAngular__update();
        }
        return this.getGuard4ConditionForAngular__CachedResult;
    }

    public getGuard4ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard4ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update())
        )).then(__v => this.getGuard4ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard4ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard4Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isSecondGripper(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getVacuumGripper2EntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getVacuumGripper2EntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper2EntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2EntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper2EntryLabelForAngular__CachedResult.set([time], null);
            this.getVacuumGripper2EntryLabelForAngular__update(time);
        }
        return this.getVacuumGripper2EntryLabelForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper2EntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper2EntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper2EntryLabelForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2EntryLabelForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryLabelForAngular__update(time))
        )).then(__v => this.getVacuumGripper2EntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getVacuumGripper2EntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getVacuumGripper2EntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2EntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getVacuumGripper2EntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper2EntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2EntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper2EntryWidthForAngular__CachedResult.set([time], null);
            this.getVacuumGripper2EntryWidthForAngular__update(time);
        }
        return this.getVacuumGripper2EntryWidthForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper2EntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper2EntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper2EntryWidthForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2EntryWidthForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryWidthForAngular__update(time))
        )).then(__v => this.getVacuumGripper2EntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper2EntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2EntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2EntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getVacuumGripper2EntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper2EntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2EntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getVacuumGripper2EntryMarginForAngular__CachedResult.set([time], null);
            this.getVacuumGripper2EntryMarginForAngular__update(time);
        }
        return this.getVacuumGripper2EntryMarginForAngular__CachedResult.get([time]);
    }

    public getVacuumGripper2EntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getVacuumGripper2EntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getVacuumGripper2EntryMarginForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2EntryMarginForAngular__update' + this.computeHash([time]), () => this.getVacuumGripper2EntryMarginForAngular__update(time))
        )).then(__v => this.getVacuumGripper2EntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper2EntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2EntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper2EntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt7IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt7IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt7IterableForAngular__CachedResult === undefined) {
            this.getIt7IterableForAngular__CachedResult = null;
            this.getIt7IterableForAngular__update();
        }
        return this.getIt7IterableForAngular__CachedResult;
    }

    public getIt7IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt7IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update())
        )).then(__v => this.getIt7IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt7IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt7Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getVacuumGripper2ListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getVacuumGripper2ListHeightForAngular__CachedResult: string = undefined;
    public getVacuumGripper2ListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2ListHeightForAngular__CachedResult === undefined) {
            this.getVacuumGripper2ListHeightForAngular__CachedResult = null;
            this.getVacuumGripper2ListHeightForAngular__update();
        }
        return this.getVacuumGripper2ListHeightForAngular__CachedResult;
    }

    public getVacuumGripper2ListHeightForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2ListHeightForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2ListHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2ListHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ListHeightForAngular__update())
        )).then(__v => this.getVacuumGripper2ListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2ListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2ListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2ListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getVacuumGripper2ListRowGapForAngular__CachedResult: string = undefined;
    public getVacuumGripper2ListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2ListRowGapForAngular__CachedResult === undefined) {
            this.getVacuumGripper2ListRowGapForAngular__CachedResult = null;
            this.getVacuumGripper2ListRowGapForAngular__update();
        }
        return this.getVacuumGripper2ListRowGapForAngular__CachedResult;
    }

    public getVacuumGripper2ListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2ListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2ListRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2ListRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ListRowGapForAngular__update())
        )).then(__v => this.getVacuumGripper2ListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2ListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2ListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isSecondGripper(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard6ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard6ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard6ConditionForAngular__CachedResult === undefined) {
            this.getGuard6ConditionForAngular__CachedResult = null;
            this.getGuard6ConditionForAngular__update();
        }
        return this.getGuard6ConditionForAngular__CachedResult;
    }

    public getGuard6ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard6ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update())
        )).then(__v => this.getGuard6ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard6ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard6Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isMultiProcessing(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMultiProcessingEntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMultiProcessingEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMultiProcessingEntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingEntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getMultiProcessingEntryLabelForAngular__CachedResult.set([time], null);
            this.getMultiProcessingEntryLabelForAngular__update(time);
        }
        return this.getMultiProcessingEntryLabelForAngular__CachedResult.get([time]);
    }

    public getMultiProcessingEntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getMultiProcessingEntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getMultiProcessingEntryLabelForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getMultiProcessingEntryLabelForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryLabelForAngular__update(time))
        )).then(__v => this.getMultiProcessingEntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getMultiProcessingEntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMultiProcessingEntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingEntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getMultiProcessingEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMultiProcessingEntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingEntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getMultiProcessingEntryWidthForAngular__CachedResult.set([time], null);
            this.getMultiProcessingEntryWidthForAngular__update(time);
        }
        return this.getMultiProcessingEntryWidthForAngular__CachedResult.get([time]);
    }

    public getMultiProcessingEntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getMultiProcessingEntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getMultiProcessingEntryWidthForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getMultiProcessingEntryWidthForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryWidthForAngular__update(time))
        )).then(__v => this.getMultiProcessingEntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getMultiProcessingEntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingEntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingEntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getMultiProcessingEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMultiProcessingEntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingEntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getMultiProcessingEntryMarginForAngular__CachedResult.set([time], null);
            this.getMultiProcessingEntryMarginForAngular__update(time);
        }
        return this.getMultiProcessingEntryMarginForAngular__CachedResult.get([time]);
    }

    public getMultiProcessingEntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getMultiProcessingEntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getMultiProcessingEntryMarginForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getMultiProcessingEntryMarginForAngular__update' + this.computeHash([time]), () => this.getMultiProcessingEntryMarginForAngular__update(time))
        )).then(__v => this.getMultiProcessingEntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getMultiProcessingEntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingEntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public multiProcessingEntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt9Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt9IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt9IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt9IterableForAngular__CachedResult === undefined) {
            this.getIt9IterableForAngular__CachedResult = null;
            this.getIt9IterableForAngular__update();
        }
        return this.getIt9IterableForAngular__CachedResult;
    }

    public getIt9IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt9IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update())
        )).then(__v => this.getIt9IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt9IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt9Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMultiProcessingListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMultiProcessingListHeightForAngular__CachedResult: string = undefined;
    public getMultiProcessingListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingListHeightForAngular__CachedResult === undefined) {
            this.getMultiProcessingListHeightForAngular__CachedResult = null;
            this.getMultiProcessingListHeightForAngular__update();
        }
        return this.getMultiProcessingListHeightForAngular__CachedResult;
    }

    public getMultiProcessingListHeightForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingListHeightForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingListHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingListHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingListHeightForAngular__update())
        )).then(__v => this.getMultiProcessingListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getMultiProcessingListRowGapForAngular__CachedResult: string = undefined;
    public getMultiProcessingListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingListRowGapForAngular__CachedResult === undefined) {
            this.getMultiProcessingListRowGapForAngular__CachedResult = null;
            this.getMultiProcessingListRowGapForAngular__update();
        }
        return this.getMultiProcessingListRowGapForAngular__CachedResult;
    }

    public getMultiProcessingListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingListRowGapForAngular__update' + this.computeHash([]), () => this.getMultiProcessingListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingListRowGapForAngular__update' + this.computeHash([]), () => this.getMultiProcessingListRowGapForAngular__update())
        )).then(__v => this.getMultiProcessingListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard8Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isMultiProcessing(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard8ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard8ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard8ConditionForAngular__CachedResult === undefined) {
            this.getGuard8ConditionForAngular__CachedResult = null;
            this.getGuard8ConditionForAngular__update();
        }
        return this.getGuard8ConditionForAngular__CachedResult;
    }

    public getGuard8ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard8ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard8ConditionForAngular__update' + this.computeHash([]), () => this.getGuard8ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard8ConditionForAngular__update' + this.computeHash([]), () => this.getGuard8ConditionForAngular__update())
        )).then(__v => this.getGuard8ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard8ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard8Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isHighBay(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getHighBayEntryLabel(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLabel(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), time, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHighBayEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayEntryLabelForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayEntryLabelForAngular__CachedResult.get([time]) === undefined) {
            this.getHighBayEntryLabelForAngular__CachedResult.set([time], null);
            this.getHighBayEntryLabelForAngular__update(time);
        }
        return this.getHighBayEntryLabelForAngular__CachedResult.get([time]);
    }

    public getHighBayEntryLabelForAngular__update(time: string): void {
        
        Promise.resolve(this.getHighBayEntryLabelForAngular(time,
            this.createDomainObserverRegisterFunction('getHighBayEntryLabelForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryLabelForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getHighBayEntryLabelForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryLabelForAngular__update(time))
        )).then(__v => this.getHighBayEntryLabelForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ async getHighBayEntryLabelForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getHighBayEntryLabel(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayEntryWidth(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getHighBayEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayEntryWidthForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayEntryWidthForAngular__CachedResult.get([time]) === undefined) {
            this.getHighBayEntryWidthForAngular__CachedResult.set([time], null);
            this.getHighBayEntryWidthForAngular__update(time);
        }
        return this.getHighBayEntryWidthForAngular__CachedResult.get([time]);
    }

    public getHighBayEntryWidthForAngular__update(time: string): void {
        
        Promise.resolve(this.getHighBayEntryWidthForAngular(time,
            this.createDomainObserverRegisterFunction('getHighBayEntryWidthForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryWidthForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getHighBayEntryWidthForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryWidthForAngular__update(time))
        )).then(__v => this.getHighBayEntryWidthForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayEntryWidthForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayEntryWidth(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayEntryMargin(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getHighBayEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayEntryMarginForAngular__ChangeDetection(time: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayEntryMarginForAngular__CachedResult.get([time]) === undefined) {
            this.getHighBayEntryMarginForAngular__CachedResult.set([time], null);
            this.getHighBayEntryMarginForAngular__update(time);
        }
        return this.getHighBayEntryMarginForAngular__CachedResult.get([time]);
    }

    public getHighBayEntryMarginForAngular__update(time: string): void {
        
        Promise.resolve(this.getHighBayEntryMarginForAngular(time,
            this.createDomainObserverRegisterFunction('getHighBayEntryMarginForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryMarginForAngular__update(time)),
            this.createStateVarObserverRegisterFunction('getHighBayEntryMarginForAngular__update' + this.computeHash([time]), () => this.getHighBayEntryMarginForAngular__update(time))
        )).then(__v => this.getHighBayEntryMarginForAngular__CachedResult.set([time], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayEntryMarginForAngular(time: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayEntryMargin(time, __regObsToDomainObj, __regObsToStateVar);
    }

    public highBayEntryLeftClick(event_$: void, time: string) {
        if (this.select() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.select());
        }
    }

    public async getIt11Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTimes(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToStateVar(this.getDay(__regObsToDomainObj, __regObsToStateVar), "_day"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt11IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt11IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt11IterableForAngular__CachedResult === undefined) {
            this.getIt11IterableForAngular__CachedResult = null;
            this.getIt11IterableForAngular__update();
        }
        return this.getIt11IterableForAngular__CachedResult;
    }

    public getIt11IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt11IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update())
        )).then(__v => this.getIt11IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt11IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt11Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getHighBayListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHighBayListHeightForAngular__CachedResult: string = undefined;
    public getHighBayListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayListHeightForAngular__CachedResult === undefined) {
            this.getHighBayListHeightForAngular__CachedResult = null;
            this.getHighBayListHeightForAngular__update();
        }
        return this.getHighBayListHeightForAngular__CachedResult;
    }

    public getHighBayListHeightForAngular__update(): void {
        
        Promise.resolve(this.getHighBayListHeightForAngular(
            this.createDomainObserverRegisterFunction('getHighBayListHeightForAngular__update' + this.computeHash([]), () => this.getHighBayListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayListHeightForAngular__update' + this.computeHash([]), () => this.getHighBayListHeightForAngular__update())
        )).then(__v => this.getHighBayListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.15rem";
        return val_$;
    }

    private getHighBayListRowGapForAngular__CachedResult: string = undefined;
    public getHighBayListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayListRowGapForAngular__CachedResult === undefined) {
            this.getHighBayListRowGapForAngular__CachedResult = null;
            this.getHighBayListRowGapForAngular__update();
        }
        return this.getHighBayListRowGapForAngular__CachedResult;
    }

    public getHighBayListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getHighBayListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getHighBayListRowGapForAngular__update' + this.computeHash([]), () => this.getHighBayListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayListRowGapForAngular__update' + this.computeHash([]), () => this.getHighBayListRowGapForAngular__update())
        )).then(__v => this.getHighBayListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard10Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isHighBay(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard10ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard10ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard10ConditionForAngular__CachedResult === undefined) {
            this.getGuard10ConditionForAngular__CachedResult = null;
            this.getGuard10ConditionForAngular__update();
        }
        return this.getGuard10ConditionForAngular__CachedResult;
    }

    public getGuard10ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard10ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard10ConditionForAngular__update' + this.computeHash([]), () => this.getGuard10ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard10ConditionForAngular__update' + this.computeHash([]), () => this.getGuard10ConditionForAngular__update())
        )).then(__v => this.getGuard10ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard10ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard10Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEntryBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEntryBoxHeightForAngular__CachedResult: string = undefined;
    public getEntryBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEntryBoxHeightForAngular__CachedResult === undefined) {
            this.getEntryBoxHeightForAngular__CachedResult = null;
            this.getEntryBoxHeightForAngular__update();
        }
        return this.getEntryBoxHeightForAngular__CachedResult;
    }

    public getEntryBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getEntryBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getEntryBoxHeightForAngular__update' + this.computeHash([]), () => this.getEntryBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEntryBoxHeightForAngular__update' + this.computeHash([]), () => this.getEntryBoxHeightForAngular__update())
        )).then(__v => this.getEntryBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEntryBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEntryBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initIt9Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initIt11Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTimes(this.getSchedule(), this.getDay())));
            for(let index = 0; index < array.length; index++) {
                let time = array[index];
                {
                }
            }
        }
    }

    async initSelected() {
        if (!this._selectedSetExternally){
        }
        await this.initIt1Iterable();
        await this.initIt3Iterable();
        await this.initIt5Iterable();
        await this.initIt7Iterable();
        await this.initIt9Iterable();
        await this.initIt11Iterable();
    }

    async initDay() {
        if (!this._daySetExternally){
        }
        await this.initSelected();
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_CalendarEntry_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_CalendarEntry_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        await this.initDay();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
CalendarEntryTOP["__class"] = "gui.scheduling.CalendarEntryTOP";



