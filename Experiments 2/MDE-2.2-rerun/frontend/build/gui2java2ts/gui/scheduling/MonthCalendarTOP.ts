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
export abstract class MonthCalendarTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MonthCalendarTOP.nextId++;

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
            let hash: number = MonthCalendarTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _picked: (p1: Schedule) => void;

    _pickedSetExternally: boolean;

    /*private*/ _year: number;

    _yearSetExternally: boolean;

    /*private*/ _month: number;

    _monthSetExternally: boolean;

    public constructor() {
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
        if (this._year === undefined) { this._year = null; }
        this._yearSetExternally = false;
        if (this._month === undefined) { this._month = null; }
        this._monthSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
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

    public getYear(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._year;
    }

    private getYearForAngular__CachedResult: number = undefined;
    public getYearForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getYearForAngular__CachedResult === undefined) {
            this.getYearForAngular__CachedResult = null;
            this.getYearForAngular__update();
        }
        return this.getYearForAngular__CachedResult;
    }

    public getYearForAngular__update(): void {
        
        Promise.resolve(this.getYearForAngular(
            this.createDomainObserverRegisterFunction('getYearForAngular__update' + this.computeHash([]), () => this.getYearForAngular__update()),
            this.createStateVarObserverRegisterFunction('getYearForAngular__update' + this.computeHash([]), () => this.getYearForAngular__update())
        )).then(__v => this.getYearForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getYearForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year");
    }

    public notifyYearObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_year", "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
        this.getYearForAngular__update();
    }

    public setYear(val: number) {
        this._yearSetExternally = true;
        this._year = val;
        this.notifyYearObservers();
    }

    setYearInternal(val: number) {
        this._year = val;
    }

    public getMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._month;
    }

    private getMonthForAngular__CachedResult: number = undefined;
    public getMonthForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthForAngular__CachedResult === undefined) {
            this.getMonthForAngular__CachedResult = null;
            this.getMonthForAngular__update();
        }
        return this.getMonthForAngular__CachedResult;
    }

    public getMonthForAngular__update(): void {
        
        Promise.resolve(this.getMonthForAngular(
            this.createDomainObserverRegisterFunction('getMonthForAngular__update' + this.computeHash([]), () => this.getMonthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthForAngular__update' + this.computeHash([]), () => this.getMonthForAngular__update())
        )).then(__v => this.getMonthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month");
    }

    public notifyMonthObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_month", "gui.scheduling.MonthCalendar" + this.uniqueIdentifier);
        this.getMonthForAngular__update();
    }

    public setMonth(val: number) {
        this._monthSetExternally = true;
        this._month = val;
        this.notifyMonthObservers();
    }

    setMonthInternal(val: number) {
        this._month = val;
    }

    public previousMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getPreviousButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Previous";
        return val_$;
    }

    private getPreviousButtonLabelForAngular__CachedResult: string = undefined;
    public getPreviousButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviousButtonLabelForAngular__CachedResult === undefined) {
            this.getPreviousButtonLabelForAngular__CachedResult = null;
            this.getPreviousButtonLabelForAngular__update();
        }
        return this.getPreviousButtonLabelForAngular__CachedResult;
    }

    public getPreviousButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getPreviousButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getPreviousButtonLabelForAngular__update' + this.computeHash([]), () => this.getPreviousButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviousButtonLabelForAngular__update' + this.computeHash([]), () => this.getPreviousButtonLabelForAngular__update())
        )).then(__v => this.getPreviousButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviousButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviousButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public previousButtonLeftClick(event_$: void) {
        if (this.previousMonth() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.previousMonth());
        }
    }

    public showToday(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getTodayButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Today";
        return val_$;
    }

    private getTodayButtonLabelForAngular__CachedResult: string = undefined;
    public getTodayButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTodayButtonLabelForAngular__CachedResult === undefined) {
            this.getTodayButtonLabelForAngular__CachedResult = null;
            this.getTodayButtonLabelForAngular__update();
        }
        return this.getTodayButtonLabelForAngular__CachedResult;
    }

    public getTodayButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getTodayButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getTodayButtonLabelForAngular__update' + this.computeHash([]), () => this.getTodayButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTodayButtonLabelForAngular__update' + this.computeHash([]), () => this.getTodayButtonLabelForAngular__update())
        )).then(__v => this.getTodayButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTodayButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTodayButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public todayButtonLeftClick(event_$: void) {
        if (this.showToday() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showToday());
        }
    }

    public nextMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getNextButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Next";
        return val_$;
    }

    private getNextButtonLabelForAngular__CachedResult: string = undefined;
    public getNextButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNextButtonLabelForAngular__CachedResult === undefined) {
            this.getNextButtonLabelForAngular__CachedResult = null;
            this.getNextButtonLabelForAngular__update();
        }
        return this.getNextButtonLabelForAngular__CachedResult;
    }

    public getNextButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getNextButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getNextButtonLabelForAngular__update' + this.computeHash([]), () => this.getNextButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNextButtonLabelForAngular__update' + this.computeHash([]), () => this.getNextButtonLabelForAngular__update())
        )).then(__v => this.getNextButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNextButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNextButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public nextButtonLeftClick(event_$: void) {
        if (this.nextMonth() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.nextMonth());
        }
    }

    public title(val_$_$0: number, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMonthTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.title(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMonthTitleValueForAngular__CachedResult: string = undefined;
    public getMonthTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleValueForAngular__CachedResult === undefined) {
            this.getMonthTitleValueForAngular__CachedResult = null;
            this.getMonthTitleValueForAngular__update();
        }
        return this.getMonthTitleValueForAngular__CachedResult;
    }

    public getMonthTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleValueForAngular__update())
        )).then(__v => this.getMonthTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonthTitleWidthForAngular__CachedResult: string = undefined;
    public getMonthTitleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleWidthForAngular__CachedResult === undefined) {
            this.getMonthTitleWidthForAngular__CachedResult = null;
            this.getMonthTitleWidthForAngular__update();
        }
        return this.getMonthTitleWidthForAngular__CachedResult;
    }

    public getMonthTitleWidthForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleWidthForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleWidthForAngular__update' + this.computeHash([]), () => this.getMonthTitleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleWidthForAngular__update' + this.computeHash([]), () => this.getMonthTitleWidthForAngular__update())
        )).then(__v => this.getMonthTitleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonthTitleHeightForAngular__CachedResult: string = undefined;
    public getMonthTitleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleHeightForAngular__CachedResult === undefined) {
            this.getMonthTitleHeightForAngular__CachedResult = null;
            this.getMonthTitleHeightForAngular__update();
        }
        return this.getMonthTitleHeightForAngular__CachedResult;
    }

    public getMonthTitleHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleHeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleHeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleHeightForAngular__update())
        )).then(__v => this.getMonthTitleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getNavigationRowColGapForAngular__CachedResult: string = undefined;
    public getNavigationRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationRowColGapForAngular__CachedResult === undefined) {
            this.getNavigationRowColGapForAngular__CachedResult = null;
            this.getNavigationRowColGapForAngular__update();
        }
        return this.getNavigationRowColGapForAngular__CachedResult;
    }

    public getNavigationRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getNavigationRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getNavigationRowColGapForAngular__update' + this.computeHash([]), () => this.getNavigationRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationRowColGapForAngular__update' + this.computeHash([]), () => this.getNavigationRowColGapForAngular__update())
        )).then(__v => this.getNavigationRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getNavigationRowRowGapForAngular__CachedResult: string = undefined;
    public getNavigationRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationRowRowGapForAngular__CachedResult === undefined) {
            this.getNavigationRowRowGapForAngular__CachedResult = null;
            this.getNavigationRowRowGapForAngular__update();
        }
        return this.getNavigationRowRowGapForAngular__CachedResult;
    }

    public getNavigationRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getNavigationRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getNavigationRowRowGapForAngular__update' + this.computeHash([]), () => this.getNavigationRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationRowRowGapForAngular__update' + this.computeHash([]), () => this.getNavigationRowRowGapForAngular__update())
        )).then(__v => this.getNavigationRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getNavigationRowWrapForAngular__CachedResult: string = undefined;
    public getNavigationRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationRowWrapForAngular__CachedResult === undefined) {
            this.getNavigationRowWrapForAngular__CachedResult = null;
            this.getNavigationRowWrapForAngular__update();
        }
        return this.getNavigationRowWrapForAngular__CachedResult;
    }

    public getNavigationRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getNavigationRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getNavigationRowWrapForAngular__update' + this.computeHash([]), () => this.getNavigationRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationRowWrapForAngular__update' + this.computeHash([]), () => this.getNavigationRowWrapForAngular__update())
        )).then(__v => this.getNavigationRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNavigationRowHeightForAngular__CachedResult: string = undefined;
    public getNavigationRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationRowHeightForAngular__CachedResult === undefined) {
            this.getNavigationRowHeightForAngular__CachedResult = null;
            this.getNavigationRowHeightForAngular__update();
        }
        return this.getNavigationRowHeightForAngular__CachedResult;
    }

    public getNavigationRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getNavigationRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getNavigationRowHeightForAngular__update' + this.computeHash([]), () => this.getNavigationRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationRowHeightForAngular__update' + this.computeHash([]), () => this.getNavigationRowHeightForAngular__update())
        )).then(__v => this.getNavigationRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayMonValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mon";
        return val_$;
    }

    private getWeekdayMonValueForAngular__CachedResult: string = undefined;
    public getWeekdayMonValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayMonValueForAngular__CachedResult === undefined) {
            this.getWeekdayMonValueForAngular__CachedResult = null;
            this.getWeekdayMonValueForAngular__update();
        }
        return this.getWeekdayMonValueForAngular__CachedResult;
    }

    public getWeekdayMonValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayMonValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayMonValueForAngular__update' + this.computeHash([]), () => this.getWeekdayMonValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayMonValueForAngular__update' + this.computeHash([]), () => this.getWeekdayMonValueForAngular__update())
        )).then(__v => this.getWeekdayMonValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayMonValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayMonValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayMonHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayMonHeightForAngular__CachedResult: string = undefined;
    public getWeekdayMonHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayMonHeightForAngular__CachedResult === undefined) {
            this.getWeekdayMonHeightForAngular__CachedResult = null;
            this.getWeekdayMonHeightForAngular__update();
        }
        return this.getWeekdayMonHeightForAngular__CachedResult;
    }

    public getWeekdayMonHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayMonHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayMonHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayMonHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayMonHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayMonHeightForAngular__update())
        )).then(__v => this.getWeekdayMonHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayMonHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayMonHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayTueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Tue";
        return val_$;
    }

    private getWeekdayTueValueForAngular__CachedResult: string = undefined;
    public getWeekdayTueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayTueValueForAngular__CachedResult === undefined) {
            this.getWeekdayTueValueForAngular__CachedResult = null;
            this.getWeekdayTueValueForAngular__update();
        }
        return this.getWeekdayTueValueForAngular__CachedResult;
    }

    public getWeekdayTueValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayTueValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayTueValueForAngular__update' + this.computeHash([]), () => this.getWeekdayTueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayTueValueForAngular__update' + this.computeHash([]), () => this.getWeekdayTueValueForAngular__update())
        )).then(__v => this.getWeekdayTueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayTueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayTueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayTueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayTueHeightForAngular__CachedResult: string = undefined;
    public getWeekdayTueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayTueHeightForAngular__CachedResult === undefined) {
            this.getWeekdayTueHeightForAngular__CachedResult = null;
            this.getWeekdayTueHeightForAngular__update();
        }
        return this.getWeekdayTueHeightForAngular__CachedResult;
    }

    public getWeekdayTueHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayTueHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayTueHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayTueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayTueHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayTueHeightForAngular__update())
        )).then(__v => this.getWeekdayTueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayTueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayTueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayWedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Wed";
        return val_$;
    }

    private getWeekdayWedValueForAngular__CachedResult: string = undefined;
    public getWeekdayWedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayWedValueForAngular__CachedResult === undefined) {
            this.getWeekdayWedValueForAngular__CachedResult = null;
            this.getWeekdayWedValueForAngular__update();
        }
        return this.getWeekdayWedValueForAngular__CachedResult;
    }

    public getWeekdayWedValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayWedValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayWedValueForAngular__update' + this.computeHash([]), () => this.getWeekdayWedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayWedValueForAngular__update' + this.computeHash([]), () => this.getWeekdayWedValueForAngular__update())
        )).then(__v => this.getWeekdayWedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayWedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayWedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayWedHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayWedHeightForAngular__CachedResult: string = undefined;
    public getWeekdayWedHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayWedHeightForAngular__CachedResult === undefined) {
            this.getWeekdayWedHeightForAngular__CachedResult = null;
            this.getWeekdayWedHeightForAngular__update();
        }
        return this.getWeekdayWedHeightForAngular__CachedResult;
    }

    public getWeekdayWedHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayWedHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayWedHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayWedHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayWedHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayWedHeightForAngular__update())
        )).then(__v => this.getWeekdayWedHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayWedHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayWedHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayThuValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Thu";
        return val_$;
    }

    private getWeekdayThuValueForAngular__CachedResult: string = undefined;
    public getWeekdayThuValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayThuValueForAngular__CachedResult === undefined) {
            this.getWeekdayThuValueForAngular__CachedResult = null;
            this.getWeekdayThuValueForAngular__update();
        }
        return this.getWeekdayThuValueForAngular__CachedResult;
    }

    public getWeekdayThuValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayThuValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayThuValueForAngular__update' + this.computeHash([]), () => this.getWeekdayThuValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayThuValueForAngular__update' + this.computeHash([]), () => this.getWeekdayThuValueForAngular__update())
        )).then(__v => this.getWeekdayThuValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayThuValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayThuValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayThuHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayThuHeightForAngular__CachedResult: string = undefined;
    public getWeekdayThuHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayThuHeightForAngular__CachedResult === undefined) {
            this.getWeekdayThuHeightForAngular__CachedResult = null;
            this.getWeekdayThuHeightForAngular__update();
        }
        return this.getWeekdayThuHeightForAngular__CachedResult;
    }

    public getWeekdayThuHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayThuHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayThuHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayThuHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayThuHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayThuHeightForAngular__update())
        )).then(__v => this.getWeekdayThuHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayThuHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayThuHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayFriValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Fri";
        return val_$;
    }

    private getWeekdayFriValueForAngular__CachedResult: string = undefined;
    public getWeekdayFriValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayFriValueForAngular__CachedResult === undefined) {
            this.getWeekdayFriValueForAngular__CachedResult = null;
            this.getWeekdayFriValueForAngular__update();
        }
        return this.getWeekdayFriValueForAngular__CachedResult;
    }

    public getWeekdayFriValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayFriValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayFriValueForAngular__update' + this.computeHash([]), () => this.getWeekdayFriValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayFriValueForAngular__update' + this.computeHash([]), () => this.getWeekdayFriValueForAngular__update())
        )).then(__v => this.getWeekdayFriValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayFriValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayFriValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayFriHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayFriHeightForAngular__CachedResult: string = undefined;
    public getWeekdayFriHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayFriHeightForAngular__CachedResult === undefined) {
            this.getWeekdayFriHeightForAngular__CachedResult = null;
            this.getWeekdayFriHeightForAngular__update();
        }
        return this.getWeekdayFriHeightForAngular__CachedResult;
    }

    public getWeekdayFriHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayFriHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayFriHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayFriHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayFriHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayFriHeightForAngular__update())
        )).then(__v => this.getWeekdayFriHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayFriHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayFriHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdaySatValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sat";
        return val_$;
    }

    private getWeekdaySatValueForAngular__CachedResult: string = undefined;
    public getWeekdaySatValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdaySatValueForAngular__CachedResult === undefined) {
            this.getWeekdaySatValueForAngular__CachedResult = null;
            this.getWeekdaySatValueForAngular__update();
        }
        return this.getWeekdaySatValueForAngular__CachedResult;
    }

    public getWeekdaySatValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdaySatValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdaySatValueForAngular__update' + this.computeHash([]), () => this.getWeekdaySatValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdaySatValueForAngular__update' + this.computeHash([]), () => this.getWeekdaySatValueForAngular__update())
        )).then(__v => this.getWeekdaySatValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdaySatValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdaySatValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdaySatHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdaySatHeightForAngular__CachedResult: string = undefined;
    public getWeekdaySatHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdaySatHeightForAngular__CachedResult === undefined) {
            this.getWeekdaySatHeightForAngular__CachedResult = null;
            this.getWeekdaySatHeightForAngular__update();
        }
        return this.getWeekdaySatHeightForAngular__CachedResult;
    }

    public getWeekdaySatHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdaySatHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdaySatHeightForAngular__update' + this.computeHash([]), () => this.getWeekdaySatHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdaySatHeightForAngular__update' + this.computeHash([]), () => this.getWeekdaySatHeightForAngular__update())
        )).then(__v => this.getWeekdaySatHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdaySatHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdaySatHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdaySunValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sun";
        return val_$;
    }

    private getWeekdaySunValueForAngular__CachedResult: string = undefined;
    public getWeekdaySunValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdaySunValueForAngular__CachedResult === undefined) {
            this.getWeekdaySunValueForAngular__CachedResult = null;
            this.getWeekdaySunValueForAngular__update();
        }
        return this.getWeekdaySunValueForAngular__CachedResult;
    }

    public getWeekdaySunValueForAngular__update(): void {
        
        Promise.resolve(this.getWeekdaySunValueForAngular(
            this.createDomainObserverRegisterFunction('getWeekdaySunValueForAngular__update' + this.computeHash([]), () => this.getWeekdaySunValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdaySunValueForAngular__update' + this.computeHash([]), () => this.getWeekdaySunValueForAngular__update())
        )).then(__v => this.getWeekdaySunValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdaySunValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdaySunValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdaySunHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdaySunHeightForAngular__CachedResult: string = undefined;
    public getWeekdaySunHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdaySunHeightForAngular__CachedResult === undefined) {
            this.getWeekdaySunHeightForAngular__CachedResult = null;
            this.getWeekdaySunHeightForAngular__update();
        }
        return this.getWeekdaySunHeightForAngular__CachedResult;
    }

    public getWeekdaySunHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdaySunHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdaySunHeightForAngular__update' + this.computeHash([]), () => this.getWeekdaySunHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdaySunHeightForAngular__update' + this.computeHash([]), () => this.getWeekdaySunHeightForAngular__update())
        )).then(__v => this.getWeekdaySunHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdaySunHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdaySunHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWeekdayRowHeightForAngular__CachedResult: string = undefined;
    public getWeekdayRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayRowHeightForAngular__CachedResult === undefined) {
            this.getWeekdayRowHeightForAngular__CachedResult = null;
            this.getWeekdayRowHeightForAngular__update();
        }
        return this.getWeekdayRowHeightForAngular__CachedResult;
    }

    public getWeekdayRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getWeekdayRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getWeekdayRowHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWeekdayRowHeightForAngular__update' + this.computeHash([]), () => this.getWeekdayRowHeightForAngular__update())
        )).then(__v => this.getWeekdayRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWeekdayRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async weeks(val_$_$0: number, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public async cells(val_$_$0: number, val_$_$1: number, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public async getDaySchedules(cell: string, week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules")));
        return val_$;
    }

    private getDaySchedulesForAngular__CachedResult: ManyKeysMap<any, Array<Schedule>> = new ManyKeysMap()
    public getDaySchedulesForAngular__ChangeDetection(cell: string, week: string): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaySchedulesForAngular__CachedResult.get([cell, week]) === undefined) {
            this.getDaySchedulesForAngular__CachedResult.set([cell, week], null);
            this.getDaySchedulesForAngular__update(cell, week);
        }
        return this.getDaySchedulesForAngular__CachedResult.get([cell, week]);
    }

    public getDaySchedulesForAngular__update(cell: string, week: string): void {
        
        Promise.resolve(this.getDaySchedulesForAngular(cell, week,
            this.createDomainObserverRegisterFunction('getDaySchedulesForAngular__update' + this.computeHash([cell, week]), () => this.getDaySchedulesForAngular__update(cell, week)),
            this.createStateVarObserverRegisterFunction('getDaySchedulesForAngular__update' + this.computeHash([cell, week]), () => this.getDaySchedulesForAngular__update(cell, week))
        )).then(__v => this.getDaySchedulesForAngular__CachedResult.set([cell, week], __v === undefined ? null : __v));
    }

    /*private*/ async getDaySchedulesForAngular(cell: string, week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDaySchedules(cell, week, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDayCell(cell: string, week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = cell;
        return val_$;
    }

    private getDayCellForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDayCellForAngular__ChangeDetection(cell: string, week: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayCellForAngular__CachedResult.get([cell, week]) === undefined) {
            this.getDayCellForAngular__CachedResult.set([cell, week], null);
            this.getDayCellForAngular__update(cell, week);
        }
        return this.getDayCellForAngular__CachedResult.get([cell, week]);
    }

    public getDayCellForAngular__update(cell: string, week: string): void {
        
        Promise.resolve(this.getDayCellForAngular(cell, week,
            this.createDomainObserverRegisterFunction('getDayCellForAngular__update' + this.computeHash([cell, week]), () => this.getDayCellForAngular__update(cell, week)),
            this.createStateVarObserverRegisterFunction('getDayCellForAngular__update' + this.computeHash([cell, week]), () => this.getDayCellForAngular__update(cell, week))
        )).then(__v => this.getDayCellForAngular__CachedResult.set([cell, week], __v === undefined ? null : __v));
    }

    /*private*/ getDayCellForAngular(cell: string, week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayCell(cell, week, __regObsToDomainObj, __regObsToStateVar);
    }

    public dayPicked(event_$: Schedule, cell: string, week: string) {
        if (this.getPicked() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getPicked());
        }
    }

    public async getIt1Iterable(week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.cells(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), week, __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: ManyKeysMap<any, Array<string>> = new ManyKeysMap()
    public getIt1IterableForAngular__ChangeDetection(week: string): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult.get([week]) === undefined) {
            this.getIt1IterableForAngular__CachedResult.set([week], null);
            this.getIt1IterableForAngular__update(week);
        }
        return this.getIt1IterableForAngular__CachedResult.get([week]);
    }

    public getIt1IterableForAngular__update(week: string): void {
        
        Promise.resolve(this.getIt1IterableForAngular(week,
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([week]), () => this.getIt1IterableForAngular__update(week)),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([week]), () => this.getIt1IterableForAngular__update(week))
        )).then(__v => this.getIt1IterableForAngular__CachedResult.set([week], __v === undefined ? null : __v));
    }

    /*private*/ async getIt1IterableForAngular(week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(week, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getWeekRowHeight(week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWeekRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getWeekRowHeightForAngular__ChangeDetection(week: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekRowHeightForAngular__CachedResult.get([week]) === undefined) {
            this.getWeekRowHeightForAngular__CachedResult.set([week], null);
            this.getWeekRowHeightForAngular__update(week);
        }
        return this.getWeekRowHeightForAngular__CachedResult.get([week]);
    }

    public getWeekRowHeightForAngular__update(week: string): void {
        
        Promise.resolve(this.getWeekRowHeightForAngular(week,
            this.createDomainObserverRegisterFunction('getWeekRowHeightForAngular__update' + this.computeHash([week]), () => this.getWeekRowHeightForAngular__update(week)),
            this.createStateVarObserverRegisterFunction('getWeekRowHeightForAngular__update' + this.computeHash([week]), () => this.getWeekRowHeightForAngular__update(week))
        )).then(__v => this.getWeekRowHeightForAngular__CachedResult.set([week], __v === undefined ? null : __v));
    }

    /*private*/ getWeekRowHeightForAngular(week: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekRowHeight(week, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.weeks(__regObsToStateVar(this.getYear(__regObsToDomainObj, __regObsToStateVar), "_year"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMonthBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMonthBodyHeightForAngular__CachedResult: string = undefined;
    public getMonthBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthBodyHeightForAngular__CachedResult === undefined) {
            this.getMonthBodyHeightForAngular__CachedResult = null;
            this.getMonthBodyHeightForAngular__update();
        }
        return this.getMonthBodyHeightForAngular__CachedResult;
    }

    public getMonthBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonthBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonthBodyHeightForAngular__update' + this.computeHash([]), () => this.getMonthBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthBodyHeightForAngular__update' + this.computeHash([]), () => this.getMonthBodyHeightForAngular__update())
        )).then(__v => this.getMonthBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getCalendarColumnRowGapForAngular__CachedResult: string = undefined;
    public getCalendarColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarColumnRowGapForAngular__CachedResult === undefined) {
            this.getCalendarColumnRowGapForAngular__CachedResult = null;
            this.getCalendarColumnRowGapForAngular__update();
        }
        return this.getCalendarColumnRowGapForAngular__CachedResult;
    }

    public getCalendarColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCalendarColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCalendarColumnRowGapForAngular__update' + this.computeHash([]), () => this.getCalendarColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarColumnRowGapForAngular__update' + this.computeHash([]), () => this.getCalendarColumnRowGapForAngular__update())
        )).then(__v => this.getCalendarColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarColumnHeightForAngular__CachedResult: string = undefined;
    public getCalendarColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarColumnHeightForAngular__CachedResult === undefined) {
            this.getCalendarColumnHeightForAngular__CachedResult = null;
            this.getCalendarColumnHeightForAngular__update();
        }
        return this.getCalendarColumnHeightForAngular__CachedResult;
    }

    public getCalendarColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarColumnHeightForAngular__update' + this.computeHash([]), () => this.getCalendarColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarColumnHeightForAngular__update' + this.computeHash([]), () => this.getCalendarColumnHeightForAngular__update())
        )).then(__v => this.getCalendarColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable(week: string) {
        {
            let array = (await GemListUtil.toArraySync(await this.cells(this.getYear(), this.getMonth(), week)));
            for(let index = 0; index < array.length; index++) {
                let cell = array[index];
                {
                }
            }
        }
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.weeks(this.getYear(), this.getMonth())));
            for(let index = 0; index < array.length; index++) {
                let week = array[index];
                {
                    await this.initIt1Iterable(week);
                }
            }
        }
    }

    async initMonth() {
        if (!this._monthSetExternally){
            this.setMonth(0);
        }
        await this.initIt0Iterable();
    }

    async initYear() {
        if (!this._yearSetExternally){
            this.setYear(0);
        }
        await this.initMonth();
    }

    async initPicked() {
        if (!this._pickedSetExternally){
        }
        await this.initYear();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initPicked();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedules();
    }

    public destroy() {
    }
}
MonthCalendarTOP["__class"] = "gui.scheduling.MonthCalendarTOP";



