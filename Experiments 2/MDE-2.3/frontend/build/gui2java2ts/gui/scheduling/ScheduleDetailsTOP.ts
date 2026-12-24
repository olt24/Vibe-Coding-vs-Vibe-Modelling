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
export abstract class ScheduleDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleDetailsTOP.nextId++;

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
            let hash: number = ScheduleDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_ScheduleDetails_schedule_RoutingId: number;

    /*private*/ _closed: (p1: void) => void;

    _closedSetExternally: boolean;

    /*private*/ _editRequested: (p1: void) => void;

    _editRequestedSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId === undefined) { this.gui_scheduling_ScheduleDetails_schedule_RoutingId = null; }
        if (this._closed === undefined) { this._closed = null; }
        this._closedSetExternally = false;
        if (this._editRequested === undefined) { this._editRequested = null; }
        this._editRequestedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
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

    public getClosed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._closed));
    }

    private getClosedForAngular__CachedResult: (p1: void) => void = undefined;
    public getClosedForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getClosedForAngular__CachedResult === undefined) {
            this.getClosedForAngular__CachedResult = null;
            this.getClosedForAngular__update();
        }
        return this.getClosedForAngular__CachedResult;
    }

    public getClosedForAngular__update(): void {
        
        Promise.resolve(this.getClosedForAngular(
            this.createDomainObserverRegisterFunction('getClosedForAngular__update' + this.computeHash([]), () => this.getClosedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getClosedForAngular__update' + this.computeHash([]), () => this.getClosedForAngular__update())
        )).then(__v => this.getClosedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getClosedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getClosed(), "_closed")));
    }

    public notifyClosedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_closed", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        this.getClosedForAngular__update();
    }

    public setClosed(val: (p1: void) => void) {
        this._closedSetExternally = true;
        this._closed = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyClosedObservers();
    }

    setClosedInternal(val: (p1: void) => void) {
        this._closed = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getEditRequested(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._editRequested));
    }

    private getEditRequestedForAngular__CachedResult: (p1: void) => void = undefined;
    public getEditRequestedForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRequestedForAngular__CachedResult === undefined) {
            this.getEditRequestedForAngular__CachedResult = null;
            this.getEditRequestedForAngular__update();
        }
        return this.getEditRequestedForAngular__CachedResult;
    }

    public getEditRequestedForAngular__update(): void {
        
        Promise.resolve(this.getEditRequestedForAngular(
            this.createDomainObserverRegisterFunction('getEditRequestedForAngular__update' + this.computeHash([]), () => this.getEditRequestedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRequestedForAngular__update' + this.computeHash([]), () => this.getEditRequestedForAngular__update())
        )).then(__v => this.getEditRequestedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRequestedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getEditRequested(), "_editRequested")));
    }

    public notifyEditRequestedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editRequested", "gui.scheduling.ScheduleDetails" + this.uniqueIdentifier);
        this.getEditRequestedForAngular__update();
    }

    public setEditRequested(val: (p1: void) => void) {
        this._editRequestedSetExternally = true;
        this._editRequested = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyEditRequestedObservers();
    }

    setEditRequestedInternal(val: (p1: void) => void) {
        this._editRequested = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getDetailsTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Maintenance schedule";
        return val_$;
    }

    private getDetailsTitleValueForAngular__CachedResult: string = undefined;
    public getDetailsTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsTitleValueForAngular__CachedResult === undefined) {
            this.getDetailsTitleValueForAngular__CachedResult = null;
            this.getDetailsTitleValueForAngular__update();
        }
        return this.getDetailsTitleValueForAngular__CachedResult;
    }

    public getDetailsTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsTitleValueForAngular__update' + this.computeHash([]), () => this.getDetailsTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsTitleValueForAngular__update' + this.computeHash([]), () => this.getDetailsTitleValueForAngular__update())
        )).then(__v => this.getDetailsTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDetailLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getDetailLabelValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getDetailLabelValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLabelValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLabelValueForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLabelValueForAngular__CachedResult.set([label], null);
            this.getDetailLabelValueForAngular__update(label);
        }
        return this.getDetailLabelValueForAngular__CachedResult.get([label]);
    }

    public getDetailLabelValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLabelValueForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLabelValueForAngular__update' + this.computeHash([label]), () => this.getDetailLabelValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLabelValueForAngular__update' + this.computeHash([label]), () => this.getDetailLabelValueForAngular__update(label))
        )).then(__v => this.getDetailLabelValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLabelValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLabelValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getDetailValue(val_$_$0: Schedule, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getDetailValueValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getDetailValue(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), label, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailValueValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailValueValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailValueValueForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailValueValueForAngular__CachedResult.set([label], null);
            this.getDetailValueValueForAngular__update(label);
        }
        return this.getDetailValueValueForAngular__CachedResult.get([label]);
    }

    public getDetailValueValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailValueValueForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailValueValueForAngular__update' + this.computeHash([label]), () => this.getDetailValueValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailValueValueForAngular__update' + this.computeHash([label]), () => this.getDetailValueValueForAngular__update(label))
        )).then(__v => this.getDetailValueValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ async getDetailValueValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getDetailValueValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLineHeight(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailLineHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLineHeightForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLineHeightForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLineHeightForAngular__CachedResult.set([label], null);
            this.getDetailLineHeightForAngular__update(label);
        }
        return this.getDetailLineHeightForAngular__CachedResult.get([label]);
    }

    public getDetailLineHeightForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLineHeightForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLineHeightForAngular__update' + this.computeHash([label]), () => this.getDetailLineHeightForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLineHeightForAngular__update' + this.computeHash([label]), () => this.getDetailLineHeightForAngular__update(label))
        )).then(__v => this.getDetailLineHeightForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLineHeightForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLineHeight(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLineHAlign(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getDetailLineHAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLineHAlignForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLineHAlignForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLineHAlignForAngular__CachedResult.set([label], null);
            this.getDetailLineHAlignForAngular__update(label);
        }
        return this.getDetailLineHAlignForAngular__CachedResult.get([label]);
    }

    public getDetailLineHAlignForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLineHAlignForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLineHAlignForAngular__update' + this.computeHash([label]), () => this.getDetailLineHAlignForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLineHAlignForAngular__update' + this.computeHash([label]), () => this.getDetailLineHAlignForAngular__update(label))
        )).then(__v => this.getDetailLineHAlignForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLineHAlignForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLineHAlign(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLineColGap(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getDetailLineColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailLineColGapForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLineColGapForAngular__CachedResult.get([label]) === undefined) {
            this.getDetailLineColGapForAngular__CachedResult.set([label], null);
            this.getDetailLineColGapForAngular__update(label);
        }
        return this.getDetailLineColGapForAngular__CachedResult.get([label]);
    }

    public getDetailLineColGapForAngular__update(label: string): void {
        
        Promise.resolve(this.getDetailLineColGapForAngular(label,
            this.createDomainObserverRegisterFunction('getDetailLineColGapForAngular__update' + this.computeHash([label]), () => this.getDetailLineColGapForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getDetailLineColGapForAngular__update' + this.computeHash([label]), () => this.getDetailLineColGapForAngular__update(label))
        )).then(__v => this.getDetailLineColGapForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getDetailLineColGapForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLineColGap(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDetailLabels(__regObsToDomainObj, __regObsToStateVar)));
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

    public getDetailLinesHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailLinesHeightForAngular__CachedResult: string = undefined;
    public getDetailLinesHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLinesHeightForAngular__CachedResult === undefined) {
            this.getDetailLinesHeightForAngular__CachedResult = null;
            this.getDetailLinesHeightForAngular__update();
        }
        return this.getDetailLinesHeightForAngular__CachedResult;
    }

    public getDetailLinesHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailLinesHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailLinesHeightForAngular__update' + this.computeHash([]), () => this.getDetailLinesHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailLinesHeightForAngular__update' + this.computeHash([]), () => this.getDetailLinesHeightForAngular__update())
        )).then(__v => this.getDetailLinesHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailLinesHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLinesHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailLinesRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getDetailLinesRowGapForAngular__CachedResult: string = undefined;
    public getDetailLinesRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailLinesRowGapForAngular__CachedResult === undefined) {
            this.getDetailLinesRowGapForAngular__CachedResult = null;
            this.getDetailLinesRowGapForAngular__update();
        }
        return this.getDetailLinesRowGapForAngular__CachedResult;
    }

    public getDetailLinesRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailLinesRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailLinesRowGapForAngular__update' + this.computeHash([]), () => this.getDetailLinesRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailLinesRowGapForAngular__update' + this.computeHash([]), () => this.getDetailLinesRowGapForAngular__update())
        )).then(__v => this.getDetailLinesRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailLinesRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailLinesRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isUnconfirmed(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getConfirmHintValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "\u26a0 Unconfirmed: edit the schedule to fix its time.";
        return val_$;
    }

    private getConfirmHintValueForAngular__CachedResult: string = undefined;
    public getConfirmHintValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmHintValueForAngular__CachedResult === undefined) {
            this.getConfirmHintValueForAngular__CachedResult = null;
            this.getConfirmHintValueForAngular__update();
        }
        return this.getConfirmHintValueForAngular__CachedResult;
    }

    public getConfirmHintValueForAngular__update(): void {
        
        Promise.resolve(this.getConfirmHintValueForAngular(
            this.createDomainObserverRegisterFunction('getConfirmHintValueForAngular__update' + this.computeHash([]), () => this.getConfirmHintValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmHintValueForAngular__update' + this.computeHash([]), () => this.getConfirmHintValueForAngular__update())
        )).then(__v => this.getConfirmHintValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmHintValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmHintValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isUnconfirmed(__regObsToDomainObj(__regObsToStateVar(this.getSchedule(__regObsToDomainObj, __regObsToStateVar), "_schedule")), __regObsToDomainObj, __regObsToStateVar);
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

    public edit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getEditButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Edit";
        return val_$;
    }

    private getEditButtonLabelForAngular__CachedResult: string = undefined;
    public getEditButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditButtonLabelForAngular__CachedResult === undefined) {
            this.getEditButtonLabelForAngular__CachedResult = null;
            this.getEditButtonLabelForAngular__update();
        }
        return this.getEditButtonLabelForAngular__CachedResult;
    }

    public getEditButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getEditButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getEditButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getEditButtonLabelForAngular__update())
        )).then(__v => this.getEditButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public editButtonLeftClick(event_$: void) {
        if (this.edit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.edit());
        }
    }

    public async discard(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDeleteButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Delete";
        return val_$;
    }

    private getDeleteButtonLabelForAngular__CachedResult: string = undefined;
    public getDeleteButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDeleteButtonLabelForAngular__CachedResult === undefined) {
            this.getDeleteButtonLabelForAngular__CachedResult = null;
            this.getDeleteButtonLabelForAngular__update();
        }
        return this.getDeleteButtonLabelForAngular__CachedResult;
    }

    public getDeleteButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDeleteButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDeleteButtonLabelForAngular__update' + this.computeHash([]), () => this.getDeleteButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDeleteButtonLabelForAngular__update' + this.computeHash([]), () => this.getDeleteButtonLabelForAngular__update())
        )).then(__v => this.getDeleteButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDeleteButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDeleteButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async deleteButtonLeftClick(event_$: void) {
        if (await this.discard(this.getSchedule()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.discard(this.getSchedule())));
        }
    }

    public close(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseButtonLabelForAngular__CachedResult = null;
            this.getCloseButtonLabelForAngular__update();
        }
        return this.getCloseButtonLabelForAngular__CachedResult;
    }

    public getCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update())
        )).then(__v => this.getCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeButtonLeftClick(event_$: void) {
        if (this.close() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.close());
        }
    }

    public getDetailActionsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailActionsHeightForAngular__CachedResult: string = undefined;
    public getDetailActionsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailActionsHeightForAngular__CachedResult === undefined) {
            this.getDetailActionsHeightForAngular__CachedResult = null;
            this.getDetailActionsHeightForAngular__update();
        }
        return this.getDetailActionsHeightForAngular__CachedResult;
    }

    public getDetailActionsHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailActionsHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailActionsHeightForAngular__update' + this.computeHash([]), () => this.getDetailActionsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailActionsHeightForAngular__update' + this.computeHash([]), () => this.getDetailActionsHeightForAngular__update())
        )).then(__v => this.getDetailActionsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailActionsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailActionsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getDetailActionsColGapForAngular__CachedResult: string = undefined;
    public getDetailActionsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailActionsColGapForAngular__CachedResult === undefined) {
            this.getDetailActionsColGapForAngular__CachedResult = null;
            this.getDetailActionsColGapForAngular__update();
        }
        return this.getDetailActionsColGapForAngular__CachedResult;
    }

    public getDetailActionsColGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailActionsColGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailActionsColGapForAngular__update' + this.computeHash([]), () => this.getDetailActionsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailActionsColGapForAngular__update' + this.computeHash([]), () => this.getDetailActionsColGapForAngular__update())
        )).then(__v => this.getDetailActionsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailActionsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailActionsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsBoxHeightForAngular__CachedResult: string = undefined;
    public getDetailsBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBoxHeightForAngular__CachedResult === undefined) {
            this.getDetailsBoxHeightForAngular__CachedResult = null;
            this.getDetailsBoxHeightForAngular__update();
        }
        return this.getDetailsBoxHeightForAngular__CachedResult;
    }

    public getDetailsBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBoxHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBoxHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBoxHeightForAngular__update())
        )).then(__v => this.getDetailsBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getDetailsBoxRowGapForAngular__CachedResult: string = undefined;
    public getDetailsBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBoxRowGapForAngular__CachedResult === undefined) {
            this.getDetailsBoxRowGapForAngular__CachedResult = null;
            this.getDetailsBoxRowGapForAngular__update();
        }
        return this.getDetailsBoxRowGapForAngular__CachedResult;
    }

    public getDetailsBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBoxRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBoxRowGapForAngular__update())
        )).then(__v => this.getDetailsBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDetailLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initEditRequested() {
        if (!this._editRequestedSetExternally){
        }
        await this.initIt0Iterable();
    }

    async initClosed() {
        if (!this._closedSetExternally){
        }
        await this.initEditRequested();
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_ScheduleDetails_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_ScheduleDetails_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        await this.initClosed();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
ScheduleDetailsTOP["__class"] = "gui.scheduling.ScheduleDetailsTOP";



