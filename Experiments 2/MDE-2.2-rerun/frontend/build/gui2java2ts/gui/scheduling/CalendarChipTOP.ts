/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { RepeatUnit } from 'dtps/RepeatUnit';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class CalendarChipTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = CalendarChipTOP.nextId++;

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
            let hash: number = CalendarChipTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.CalendarChip" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.CalendarChip" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_CalendarChip_schedule_RoutingId: number;

    /*private*/ _cell: string;

    _cellSetExternally: boolean;

    /*private*/ _picked: (p1: Schedule) => void;

    _pickedSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_CalendarChip_schedule_RoutingId === undefined) { this.gui_scheduling_CalendarChip_schedule_RoutingId = null; }
        if (this._cell === undefined) { this._cell = null; }
        this._cellSetExternally = false;
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.CalendarChip" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_cell", "gui.scheduling.CalendarChip" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.scheduling.CalendarChip" + this.uniqueIdentifier);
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

    public pick(val_$_$0: Schedule, val_$_$1: (p1: Schedule) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public isSortingLine(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeySortingLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeySortingLineValueForAngular__CachedResult: string = undefined;
    public getKeySortingLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeySortingLineValueForAngular__CachedResult === undefined) {
            this.getKeySortingLineValueForAngular__CachedResult = null;
            this.getKeySortingLineValueForAngular__update();
        }
        return this.getKeySortingLineValueForAngular__CachedResult;
    }

    public getKeySortingLineValueForAngular__update(): void {
        
        Promise.resolve(this.getKeySortingLineValueForAngular(
            this.createDomainObserverRegisterFunction('getKeySortingLineValueForAngular__update' + this.computeHash([]), () => this.getKeySortingLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeySortingLineValueForAngular__update' + this.computeHash([]), () => this.getKeySortingLineValueForAngular__update())
        )).then(__v => this.getKeySortingLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeySortingLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeySortingLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeySortingLineWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeySortingLineWidthForAngular__CachedResult: string = undefined;
    public getKeySortingLineWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeySortingLineWidthForAngular__CachedResult === undefined) {
            this.getKeySortingLineWidthForAngular__CachedResult = null;
            this.getKeySortingLineWidthForAngular__update();
        }
        return this.getKeySortingLineWidthForAngular__CachedResult;
    }

    public getKeySortingLineWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeySortingLineWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeySortingLineWidthForAngular__update' + this.computeHash([]), () => this.getKeySortingLineWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeySortingLineWidthForAngular__update' + this.computeHash([]), () => this.getKeySortingLineWidthForAngular__update())
        )).then(__v => this.getKeySortingLineWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeySortingLineWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeySortingLineWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeySortingLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeySortingLineHeightForAngular__CachedResult: string = undefined;
    public getKeySortingLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeySortingLineHeightForAngular__CachedResult === undefined) {
            this.getKeySortingLineHeightForAngular__CachedResult = null;
            this.getKeySortingLineHeightForAngular__update();
        }
        return this.getKeySortingLineHeightForAngular__CachedResult;
    }

    public getKeySortingLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeySortingLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeySortingLineHeightForAngular__update' + this.computeHash([]), () => this.getKeySortingLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeySortingLineHeightForAngular__update' + this.computeHash([]), () => this.getKeySortingLineHeightForAngular__update())
        )).then(__v => this.getKeySortingLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeySortingLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeySortingLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isSortingLine(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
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

    public isVacuumGripper1(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeyVacuumGripper1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeyVacuumGripper1ValueForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper1ValueForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper1ValueForAngular__CachedResult = null;
            this.getKeyVacuumGripper1ValueForAngular__update();
        }
        return this.getKeyVacuumGripper1ValueForAngular__CachedResult;
    }

    public getKeyVacuumGripper1ValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper1ValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper1ValueForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper1ValueForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1ValueForAngular__update())
        )).then(__v => this.getKeyVacuumGripper1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyVacuumGripper1Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyVacuumGripper1WidthForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper1WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper1WidthForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper1WidthForAngular__CachedResult = null;
            this.getKeyVacuumGripper1WidthForAngular__update();
        }
        return this.getKeyVacuumGripper1WidthForAngular__CachedResult;
    }

    public getKeyVacuumGripper1WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper1WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper1WidthForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper1WidthForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1WidthForAngular__update())
        )).then(__v => this.getKeyVacuumGripper1WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper1WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper1Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyVacuumGripper1Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyVacuumGripper1HeightForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper1HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper1HeightForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper1HeightForAngular__CachedResult = null;
            this.getKeyVacuumGripper1HeightForAngular__update();
        }
        return this.getKeyVacuumGripper1HeightForAngular__CachedResult;
    }

    public getKeyVacuumGripper1HeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper1HeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper1HeightForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper1HeightForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper1HeightForAngular__update())
        )).then(__v => this.getKeyVacuumGripper1HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper1HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper1Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isVacuumGripper1(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isConveyorBelt(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeyConveyorBeltValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeyConveyorBeltValueForAngular__CachedResult: string = undefined;
    public getKeyConveyorBeltValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyConveyorBeltValueForAngular__CachedResult === undefined) {
            this.getKeyConveyorBeltValueForAngular__CachedResult = null;
            this.getKeyConveyorBeltValueForAngular__update();
        }
        return this.getKeyConveyorBeltValueForAngular__CachedResult;
    }

    public getKeyConveyorBeltValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyConveyorBeltValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyConveyorBeltValueForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyConveyorBeltValueForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltValueForAngular__update())
        )).then(__v => this.getKeyConveyorBeltValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyConveyorBeltValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyConveyorBeltValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyConveyorBeltWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyConveyorBeltWidthForAngular__CachedResult: string = undefined;
    public getKeyConveyorBeltWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyConveyorBeltWidthForAngular__CachedResult === undefined) {
            this.getKeyConveyorBeltWidthForAngular__CachedResult = null;
            this.getKeyConveyorBeltWidthForAngular__update();
        }
        return this.getKeyConveyorBeltWidthForAngular__CachedResult;
    }

    public getKeyConveyorBeltWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyConveyorBeltWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyConveyorBeltWidthForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyConveyorBeltWidthForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltWidthForAngular__update())
        )).then(__v => this.getKeyConveyorBeltWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyConveyorBeltWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyConveyorBeltWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyConveyorBeltHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyConveyorBeltHeightForAngular__CachedResult: string = undefined;
    public getKeyConveyorBeltHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyConveyorBeltHeightForAngular__CachedResult === undefined) {
            this.getKeyConveyorBeltHeightForAngular__CachedResult = null;
            this.getKeyConveyorBeltHeightForAngular__update();
        }
        return this.getKeyConveyorBeltHeightForAngular__CachedResult;
    }

    public getKeyConveyorBeltHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyConveyorBeltHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyConveyorBeltHeightForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyConveyorBeltHeightForAngular__update' + this.computeHash([]), () => this.getKeyConveyorBeltHeightForAngular__update())
        )).then(__v => this.getKeyConveyorBeltHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyConveyorBeltHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyConveyorBeltHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isConveyorBelt(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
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

    public isVacuumGripper2(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeyVacuumGripper2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeyVacuumGripper2ValueForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper2ValueForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper2ValueForAngular__CachedResult = null;
            this.getKeyVacuumGripper2ValueForAngular__update();
        }
        return this.getKeyVacuumGripper2ValueForAngular__CachedResult;
    }

    public getKeyVacuumGripper2ValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper2ValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper2ValueForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper2ValueForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2ValueForAngular__update())
        )).then(__v => this.getKeyVacuumGripper2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyVacuumGripper2Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyVacuumGripper2WidthForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper2WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper2WidthForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper2WidthForAngular__CachedResult = null;
            this.getKeyVacuumGripper2WidthForAngular__update();
        }
        return this.getKeyVacuumGripper2WidthForAngular__CachedResult;
    }

    public getKeyVacuumGripper2WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper2WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper2WidthForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper2WidthForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2WidthForAngular__update())
        )).then(__v => this.getKeyVacuumGripper2WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper2WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper2Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyVacuumGripper2Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyVacuumGripper2HeightForAngular__CachedResult: string = undefined;
    public getKeyVacuumGripper2HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyVacuumGripper2HeightForAngular__CachedResult === undefined) {
            this.getKeyVacuumGripper2HeightForAngular__CachedResult = null;
            this.getKeyVacuumGripper2HeightForAngular__update();
        }
        return this.getKeyVacuumGripper2HeightForAngular__CachedResult;
    }

    public getKeyVacuumGripper2HeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyVacuumGripper2HeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyVacuumGripper2HeightForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyVacuumGripper2HeightForAngular__update' + this.computeHash([]), () => this.getKeyVacuumGripper2HeightForAngular__update())
        )).then(__v => this.getKeyVacuumGripper2HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyVacuumGripper2HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyVacuumGripper2Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isVacuumGripper2(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isMultiProcessing(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeyMultiProcessingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeyMultiProcessingValueForAngular__CachedResult: string = undefined;
    public getKeyMultiProcessingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyMultiProcessingValueForAngular__CachedResult === undefined) {
            this.getKeyMultiProcessingValueForAngular__CachedResult = null;
            this.getKeyMultiProcessingValueForAngular__update();
        }
        return this.getKeyMultiProcessingValueForAngular__CachedResult;
    }

    public getKeyMultiProcessingValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyMultiProcessingValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyMultiProcessingValueForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyMultiProcessingValueForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingValueForAngular__update())
        )).then(__v => this.getKeyMultiProcessingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyMultiProcessingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyMultiProcessingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyMultiProcessingWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyMultiProcessingWidthForAngular__CachedResult: string = undefined;
    public getKeyMultiProcessingWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyMultiProcessingWidthForAngular__CachedResult === undefined) {
            this.getKeyMultiProcessingWidthForAngular__CachedResult = null;
            this.getKeyMultiProcessingWidthForAngular__update();
        }
        return this.getKeyMultiProcessingWidthForAngular__CachedResult;
    }

    public getKeyMultiProcessingWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyMultiProcessingWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyMultiProcessingWidthForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyMultiProcessingWidthForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingWidthForAngular__update())
        )).then(__v => this.getKeyMultiProcessingWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyMultiProcessingWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyMultiProcessingWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyMultiProcessingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyMultiProcessingHeightForAngular__CachedResult: string = undefined;
    public getKeyMultiProcessingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyMultiProcessingHeightForAngular__CachedResult === undefined) {
            this.getKeyMultiProcessingHeightForAngular__CachedResult = null;
            this.getKeyMultiProcessingHeightForAngular__update();
        }
        return this.getKeyMultiProcessingHeightForAngular__CachedResult;
    }

    public getKeyMultiProcessingHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyMultiProcessingHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyMultiProcessingHeightForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyMultiProcessingHeightForAngular__update' + this.computeHash([]), () => this.getKeyMultiProcessingHeightForAngular__update())
        )).then(__v => this.getKeyMultiProcessingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyMultiProcessingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyMultiProcessingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isMultiProcessing(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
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

    public isHighBay(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getKeyHighBayValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getKeyHighBayValueForAngular__CachedResult: string = undefined;
    public getKeyHighBayValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHighBayValueForAngular__CachedResult === undefined) {
            this.getKeyHighBayValueForAngular__CachedResult = null;
            this.getKeyHighBayValueForAngular__update();
        }
        return this.getKeyHighBayValueForAngular__CachedResult;
    }

    public getKeyHighBayValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyHighBayValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyHighBayValueForAngular__update' + this.computeHash([]), () => this.getKeyHighBayValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHighBayValueForAngular__update' + this.computeHash([]), () => this.getKeyHighBayValueForAngular__update())
        )).then(__v => this.getKeyHighBayValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHighBayValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHighBayValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHighBayWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyHighBayWidthForAngular__CachedResult: string = undefined;
    public getKeyHighBayWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHighBayWidthForAngular__CachedResult === undefined) {
            this.getKeyHighBayWidthForAngular__CachedResult = null;
            this.getKeyHighBayWidthForAngular__update();
        }
        return this.getKeyHighBayWidthForAngular__CachedResult;
    }

    public getKeyHighBayWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyHighBayWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyHighBayWidthForAngular__update' + this.computeHash([]), () => this.getKeyHighBayWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHighBayWidthForAngular__update' + this.computeHash([]), () => this.getKeyHighBayWidthForAngular__update())
        )).then(__v => this.getKeyHighBayWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHighBayWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHighBayWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHighBayHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyHighBayHeightForAngular__CachedResult: string = undefined;
    public getKeyHighBayHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHighBayHeightForAngular__CachedResult === undefined) {
            this.getKeyHighBayHeightForAngular__CachedResult = null;
            this.getKeyHighBayHeightForAngular__update();
        }
        return this.getKeyHighBayHeightForAngular__CachedResult;
    }

    public getKeyHighBayHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyHighBayHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyHighBayHeightForAngular__update' + this.computeHash([]), () => this.getKeyHighBayHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHighBayHeightForAngular__update' + this.computeHash([]), () => this.getKeyHighBayHeightForAngular__update())
        )).then(__v => this.getKeyHighBayHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHighBayHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHighBayHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isHighBay(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard5ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard5ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard5ConditionForAngular__CachedResult === undefined) {
            this.getGuard5ConditionForAngular__CachedResult = null;
            this.getGuard5ConditionForAngular__update();
        }
        return this.getGuard5ConditionForAngular__CachedResult;
    }

    public getGuard5ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard5ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update())
        )).then(__v => this.getGuard5ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard5ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard5Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isUnconfirmed(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getWarningMarkName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "warning";
        return val_$;
    }

    private getWarningMarkNameForAngular__CachedResult: string = undefined;
    public getWarningMarkNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWarningMarkNameForAngular__CachedResult === undefined) {
            this.getWarningMarkNameForAngular__CachedResult = null;
            this.getWarningMarkNameForAngular__update();
        }
        return this.getWarningMarkNameForAngular__CachedResult;
    }

    public getWarningMarkNameForAngular__update(): void {
        
        Promise.resolve(this.getWarningMarkNameForAngular(
            this.createDomainObserverRegisterFunction('getWarningMarkNameForAngular__update' + this.computeHash([]), () => this.getWarningMarkNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWarningMarkNameForAngular__update' + this.computeHash([]), () => this.getWarningMarkNameForAngular__update())
        )).then(__v => this.getWarningMarkNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWarningMarkNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWarningMarkName(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        return this.isUnconfirmed(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).isExactTimeSpecified(), __regObsToDomainObj, __regObsToStateVar);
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

    public async label(val_$_$0: string, val_$_$1: number, val_$_$2: RepeatUnit, val_$_$3: string, val_$_$4: string, val_$_$5: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getChipLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null || __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")) == null){
            return null;
        }
        const val_$: string = await this.label(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getStartTime(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatEvery(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getRepeatUnit(), __regObsToStateVar(this.getCell(__regObsToDomainObj, __regObsToStateVar), "_cell"), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getDescription(), __regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")).getMachine(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getChipLabelValueForAngular__CachedResult: string = undefined;
    public getChipLabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipLabelValueForAngular__CachedResult === undefined) {
            this.getChipLabelValueForAngular__CachedResult = null;
            this.getChipLabelValueForAngular__update();
        }
        return this.getChipLabelValueForAngular__CachedResult;
    }

    public getChipLabelValueForAngular__update(): void {
        
        Promise.resolve(this.getChipLabelValueForAngular(
            this.createDomainObserverRegisterFunction('getChipLabelValueForAngular__update' + this.computeHash([]), () => this.getChipLabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChipLabelValueForAngular__update' + this.computeHash([]), () => this.getChipLabelValueForAngular__update())
        )).then(__v => this.getChipLabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getChipLabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getChipLabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChipLabelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getChipLabelHeightForAngular__CachedResult: string = undefined;
    public getChipLabelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipLabelHeightForAngular__CachedResult === undefined) {
            this.getChipLabelHeightForAngular__CachedResult = null;
            this.getChipLabelHeightForAngular__update();
        }
        return this.getChipLabelHeightForAngular__CachedResult;
    }

    public getChipLabelHeightForAngular__update(): void {
        
        Promise.resolve(this.getChipLabelHeightForAngular(
            this.createDomainObserverRegisterFunction('getChipLabelHeightForAngular__update' + this.computeHash([]), () => this.getChipLabelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChipLabelHeightForAngular__update' + this.computeHash([]), () => this.getChipLabelHeightForAngular__update())
        )).then(__v => this.getChipLabelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChipLabelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChipLabelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChipBoxWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getChipBoxWidthForAngular__CachedResult: string = undefined;
    public getChipBoxWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipBoxWidthForAngular__CachedResult === undefined) {
            this.getChipBoxWidthForAngular__CachedResult = null;
            this.getChipBoxWidthForAngular__update();
        }
        return this.getChipBoxWidthForAngular__CachedResult;
    }

    public getChipBoxWidthForAngular__update(): void {
        
        Promise.resolve(this.getChipBoxWidthForAngular(
            this.createDomainObserverRegisterFunction('getChipBoxWidthForAngular__update' + this.computeHash([]), () => this.getChipBoxWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChipBoxWidthForAngular__update' + this.computeHash([]), () => this.getChipBoxWidthForAngular__update())
        )).then(__v => this.getChipBoxWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChipBoxWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChipBoxWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChipBoxMargin(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getChipBoxMarginForAngular__CachedResult: string = undefined;
    public getChipBoxMarginForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChipBoxMarginForAngular__CachedResult === undefined) {
            this.getChipBoxMarginForAngular__CachedResult = null;
            this.getChipBoxMarginForAngular__update();
        }
        return this.getChipBoxMarginForAngular__CachedResult;
    }

    public getChipBoxMarginForAngular__update(): void {
        
        Promise.resolve(this.getChipBoxMarginForAngular(
            this.createDomainObserverRegisterFunction('getChipBoxMarginForAngular__update' + this.computeHash([]), () => this.getChipBoxMarginForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChipBoxMarginForAngular__update' + this.computeHash([]), () => this.getChipBoxMarginForAngular__update())
        )).then(__v => this.getChipBoxMarginForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChipBoxMarginForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChipBoxMargin(__regObsToDomainObj, __regObsToStateVar);
    }

    public chipBoxLeftClick(event_$: void) {
        if (this.pick(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getPicked()))) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pick(this.getSchedule(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getPicked()))));
        }
    }

    initPicked() {
        if (!this._pickedSetExternally){
        }
    }

    initCell() {
        if (!this._cellSetExternally){
        }
        this.initPicked();
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_CalendarChip_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_CalendarChip_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        this.initCell();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
CalendarChipTOP["__class"] = "gui.scheduling.CalendarChipTOP";



