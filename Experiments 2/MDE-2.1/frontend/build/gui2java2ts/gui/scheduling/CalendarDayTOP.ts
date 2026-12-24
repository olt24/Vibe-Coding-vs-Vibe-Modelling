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

    /*private*/ _dayText: string;

    _dayTextSetExternally: boolean;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _selected: (p1: string) => void;

    _selectedSetExternally: boolean;

    public constructor() {
        if (this._dayText === undefined) { this._dayText = null; }
        this._dayTextSetExternally = false;
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._selected === undefined) { this._selected = null; }
        this._selectedSetExternally = false;
    }

    public getDayText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._dayText;
    }

    private getDayTextForAngular__CachedResult: string = undefined;
    public getDayTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayTextForAngular__CachedResult === undefined) {
            this.getDayTextForAngular__CachedResult = null;
            this.getDayTextForAngular__update();
        }
        return this.getDayTextForAngular__CachedResult;
    }

    public getDayTextForAngular__update(): void {
        
        Promise.resolve(this.getDayTextForAngular(
            this.createDomainObserverRegisterFunction('getDayTextForAngular__update' + this.computeHash([]), () => this.getDayTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayTextForAngular__update' + this.computeHash([]), () => this.getDayTextForAngular__update())
        )).then(__v => this.getDayTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDayText(__regObsToDomainObj, __regObsToStateVar), "_dayText");
    }

    public notifyDayTextObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_dayText", "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
        this.getDayTextForAngular__update();
    }

    public setDayText(val: string) {
        this._dayTextSetExternally = true;
        this._dayText = val;
        this.notifyDayTextObservers();
    }

    setDayTextInternal(val: string) {
        this._dayText = val;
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

    public getSelected(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._selected));
    }

    private getSelectedForAngular__CachedResult: (p1: string) => void = undefined;
    public getSelectedForAngular__ChangeDetection(): (p1: string) => void {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getSelected(), "_selected")));
    }

    public notifySelectedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selected", "gui.scheduling.CalendarDay" + this.uniqueIdentifier);
        this.getSelectedForAngular__update();
    }

    public setSelected(val: (p1: string) => void) {
        this._selectedSetExternally = true;
        this._selected = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifySelectedObservers();
    }

    setSelectedInternal(val: (p1: string) => void) {
        this._selected = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getDayNumber(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDayNumberTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDayNumber(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDayNumberTextValueForAngular__CachedResult: string = undefined;
    public getDayNumberTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberTextValueForAngular__CachedResult === undefined) {
            this.getDayNumberTextValueForAngular__CachedResult = null;
            this.getDayNumberTextValueForAngular__update();
        }
        return this.getDayNumberTextValueForAngular__CachedResult;
    }

    public getDayNumberTextValueForAngular__update(): void {
        
        Promise.resolve(this.getDayNumberTextValueForAngular(
            this.createDomainObserverRegisterFunction('getDayNumberTextValueForAngular__update' + this.computeHash([]), () => this.getDayNumberTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayNumberTextValueForAngular__update' + this.computeHash([]), () => this.getDayNumberTextValueForAngular__update())
        )).then(__v => this.getDayNumberTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayNumberTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayNumberTextWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDayNumberTextWeightForAngular__CachedResult: string = undefined;
    public getDayNumberTextWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberTextWeightForAngular__CachedResult === undefined) {
            this.getDayNumberTextWeightForAngular__CachedResult = null;
            this.getDayNumberTextWeightForAngular__update();
        }
        return this.getDayNumberTextWeightForAngular__CachedResult;
    }

    public getDayNumberTextWeightForAngular__update(): void {
        
        Promise.resolve(this.getDayNumberTextWeightForAngular(
            this.createDomainObserverRegisterFunction('getDayNumberTextWeightForAngular__update' + this.computeHash([]), () => this.getDayNumberTextWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayNumberTextWeightForAngular__update' + this.computeHash([]), () => this.getDayNumberTextWeightForAngular__update())
        )).then(__v => this.getDayNumberTextWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayNumberTextWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberTextWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDayNumberTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDayNumberTextHeightForAngular__CachedResult: string = undefined;
    public getDayNumberTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDayNumberTextHeightForAngular__CachedResult === undefined) {
            this.getDayNumberTextHeightForAngular__CachedResult = null;
            this.getDayNumberTextHeightForAngular__update();
        }
        return this.getDayNumberTextHeightForAngular__CachedResult;
    }

    public getDayNumberTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getDayNumberTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getDayNumberTextHeightForAngular__update' + this.computeHash([]), () => this.getDayNumberTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDayNumberTextHeightForAngular__update' + this.computeHash([]), () => this.getDayNumberTextHeightForAngular__update())
        )).then(__v => this.getDayNumberTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDayNumberTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDayNumberTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async sortingLineEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public sortingLineLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectSortingLine(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSortingLineEntryLabel(sortingLineItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.sortingLineLabel(sortingLineItem, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSortingLineEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingLineEntryLabelForAngular__ChangeDetection(sortingLineItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineEntryLabelForAngular__CachedResult.get([sortingLineItem]) === undefined) {
            this.getSortingLineEntryLabelForAngular__CachedResult.set([sortingLineItem], null);
            this.getSortingLineEntryLabelForAngular__update(sortingLineItem);
        }
        return this.getSortingLineEntryLabelForAngular__CachedResult.get([sortingLineItem]);
    }

    public getSortingLineEntryLabelForAngular__update(sortingLineItem: string): void {
        
        Promise.resolve(this.getSortingLineEntryLabelForAngular(sortingLineItem,
            this.createDomainObserverRegisterFunction('getSortingLineEntryLabelForAngular__update' + this.computeHash([sortingLineItem]), () => this.getSortingLineEntryLabelForAngular__update(sortingLineItem)),
            this.createStateVarObserverRegisterFunction('getSortingLineEntryLabelForAngular__update' + this.computeHash([sortingLineItem]), () => this.getSortingLineEntryLabelForAngular__update(sortingLineItem))
        )).then(__v => this.getSortingLineEntryLabelForAngular__CachedResult.set([sortingLineItem], __v === undefined ? null : __v));
    }

    /*private*/ getSortingLineEntryLabelForAngular(sortingLineItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineEntryLabel(sortingLineItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public sortingLineEntryLeftClick(event_$: void, sortingLineItem: string) {
        if (this.selectSortingLine(sortingLineItem) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectSortingLine(sortingLineItem));
        }
    }

    public getSortingLineEntryMargin(sortingLineItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getSortingLineEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSortingLineEntryMarginForAngular__ChangeDetection(sortingLineItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineEntryMarginForAngular__CachedResult.get([sortingLineItem]) === undefined) {
            this.getSortingLineEntryMarginForAngular__CachedResult.set([sortingLineItem], null);
            this.getSortingLineEntryMarginForAngular__update(sortingLineItem);
        }
        return this.getSortingLineEntryMarginForAngular__CachedResult.get([sortingLineItem]);
    }

    public getSortingLineEntryMarginForAngular__update(sortingLineItem: string): void {
        
        Promise.resolve(this.getSortingLineEntryMarginForAngular(sortingLineItem,
            this.createDomainObserverRegisterFunction('getSortingLineEntryMarginForAngular__update' + this.computeHash([sortingLineItem]), () => this.getSortingLineEntryMarginForAngular__update(sortingLineItem)),
            this.createStateVarObserverRegisterFunction('getSortingLineEntryMarginForAngular__update' + this.computeHash([sortingLineItem]), () => this.getSortingLineEntryMarginForAngular__update(sortingLineItem))
        )).then(__v => this.getSortingLineEntryMarginForAngular__CachedResult.set([sortingLineItem], __v === undefined ? null : __v));
    }

    /*private*/ getSortingLineEntryMarginForAngular(sortingLineItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineEntryMargin(sortingLineItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.sortingLineEntries(__regObsToDomainObj, __regObsToStateVar)));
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

    public getSortingLineColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getSortingLineColumnRowGapForAngular__CachedResult: string = undefined;
    public getSortingLineColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineColumnRowGapForAngular__CachedResult === undefined) {
            this.getSortingLineColumnRowGapForAngular__CachedResult = null;
            this.getSortingLineColumnRowGapForAngular__update();
        }
        return this.getSortingLineColumnRowGapForAngular__CachedResult;
    }

    public getSortingLineColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSortingLineColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSortingLineColumnRowGapForAngular__update())
        )).then(__v => this.getSortingLineColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSortingLineColumnHeightForAngular__CachedResult: string = undefined;
    public getSortingLineColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineColumnHeightForAngular__CachedResult === undefined) {
            this.getSortingLineColumnHeightForAngular__CachedResult = null;
            this.getSortingLineColumnHeightForAngular__update();
        }
        return this.getSortingLineColumnHeightForAngular__CachedResult;
    }

    public getSortingLineColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineColumnHeightForAngular__update' + this.computeHash([]), () => this.getSortingLineColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineColumnHeightForAngular__update' + this.computeHash([]), () => this.getSortingLineColumnHeightForAngular__update())
        )).then(__v => this.getSortingLineColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async vacuumGripper1Entries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public vacuumGripper1Label(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectVacuumGripper1(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getVacuumGripper1EntryLabel(vacuumGripper1Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.vacuumGripper1Label(vacuumGripper1Item, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getVacuumGripper1EntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper1EntryLabelForAngular__ChangeDetection(vacuumGripper1Item: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1EntryLabelForAngular__CachedResult.get([vacuumGripper1Item]) === undefined) {
            this.getVacuumGripper1EntryLabelForAngular__CachedResult.set([vacuumGripper1Item], null);
            this.getVacuumGripper1EntryLabelForAngular__update(vacuumGripper1Item);
        }
        return this.getVacuumGripper1EntryLabelForAngular__CachedResult.get([vacuumGripper1Item]);
    }

    public getVacuumGripper1EntryLabelForAngular__update(vacuumGripper1Item: string): void {
        
        Promise.resolve(this.getVacuumGripper1EntryLabelForAngular(vacuumGripper1Item,
            this.createDomainObserverRegisterFunction('getVacuumGripper1EntryLabelForAngular__update' + this.computeHash([vacuumGripper1Item]), () => this.getVacuumGripper1EntryLabelForAngular__update(vacuumGripper1Item)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1EntryLabelForAngular__update' + this.computeHash([vacuumGripper1Item]), () => this.getVacuumGripper1EntryLabelForAngular__update(vacuumGripper1Item))
        )).then(__v => this.getVacuumGripper1EntryLabelForAngular__CachedResult.set([vacuumGripper1Item], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper1EntryLabelForAngular(vacuumGripper1Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1EntryLabel(vacuumGripper1Item, __regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper1EntryLeftClick(event_$: void, vacuumGripper1Item: string) {
        if (this.selectVacuumGripper1(vacuumGripper1Item) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectVacuumGripper1(vacuumGripper1Item));
        }
    }

    public getVacuumGripper1EntryMargin(vacuumGripper1Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getVacuumGripper1EntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper1EntryMarginForAngular__ChangeDetection(vacuumGripper1Item: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1EntryMarginForAngular__CachedResult.get([vacuumGripper1Item]) === undefined) {
            this.getVacuumGripper1EntryMarginForAngular__CachedResult.set([vacuumGripper1Item], null);
            this.getVacuumGripper1EntryMarginForAngular__update(vacuumGripper1Item);
        }
        return this.getVacuumGripper1EntryMarginForAngular__CachedResult.get([vacuumGripper1Item]);
    }

    public getVacuumGripper1EntryMarginForAngular__update(vacuumGripper1Item: string): void {
        
        Promise.resolve(this.getVacuumGripper1EntryMarginForAngular(vacuumGripper1Item,
            this.createDomainObserverRegisterFunction('getVacuumGripper1EntryMarginForAngular__update' + this.computeHash([vacuumGripper1Item]), () => this.getVacuumGripper1EntryMarginForAngular__update(vacuumGripper1Item)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1EntryMarginForAngular__update' + this.computeHash([vacuumGripper1Item]), () => this.getVacuumGripper1EntryMarginForAngular__update(vacuumGripper1Item))
        )).then(__v => this.getVacuumGripper1EntryMarginForAngular__CachedResult.set([vacuumGripper1Item], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper1EntryMarginForAngular(vacuumGripper1Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1EntryMargin(vacuumGripper1Item, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.vacuumGripper1Entries(__regObsToDomainObj, __regObsToStateVar)));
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

    public getVacuumGripper1ColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getVacuumGripper1ColumnRowGapForAngular__CachedResult: string = undefined;
    public getVacuumGripper1ColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1ColumnRowGapForAngular__CachedResult === undefined) {
            this.getVacuumGripper1ColumnRowGapForAngular__CachedResult = null;
            this.getVacuumGripper1ColumnRowGapForAngular__update();
        }
        return this.getVacuumGripper1ColumnRowGapForAngular__CachedResult;
    }

    public getVacuumGripper1ColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1ColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1ColumnRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1ColumnRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ColumnRowGapForAngular__update())
        )).then(__v => this.getVacuumGripper1ColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1ColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1ColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper1ColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getVacuumGripper1ColumnHeightForAngular__CachedResult: string = undefined;
    public getVacuumGripper1ColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper1ColumnHeightForAngular__CachedResult === undefined) {
            this.getVacuumGripper1ColumnHeightForAngular__CachedResult = null;
            this.getVacuumGripper1ColumnHeightForAngular__update();
        }
        return this.getVacuumGripper1ColumnHeightForAngular__CachedResult;
    }

    public getVacuumGripper1ColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper1ColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper1ColumnHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper1ColumnHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper1ColumnHeightForAngular__update())
        )).then(__v => this.getVacuumGripper1ColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper1ColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper1ColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async conveyorBeltEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public conveyorBeltLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectConveyorBelt(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getConveyorBeltEntryLabel(conveyorBeltItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.conveyorBeltLabel(conveyorBeltItem, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConveyorBeltEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConveyorBeltEntryLabelForAngular__ChangeDetection(conveyorBeltItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltEntryLabelForAngular__CachedResult.get([conveyorBeltItem]) === undefined) {
            this.getConveyorBeltEntryLabelForAngular__CachedResult.set([conveyorBeltItem], null);
            this.getConveyorBeltEntryLabelForAngular__update(conveyorBeltItem);
        }
        return this.getConveyorBeltEntryLabelForAngular__CachedResult.get([conveyorBeltItem]);
    }

    public getConveyorBeltEntryLabelForAngular__update(conveyorBeltItem: string): void {
        
        Promise.resolve(this.getConveyorBeltEntryLabelForAngular(conveyorBeltItem,
            this.createDomainObserverRegisterFunction('getConveyorBeltEntryLabelForAngular__update' + this.computeHash([conveyorBeltItem]), () => this.getConveyorBeltEntryLabelForAngular__update(conveyorBeltItem)),
            this.createStateVarObserverRegisterFunction('getConveyorBeltEntryLabelForAngular__update' + this.computeHash([conveyorBeltItem]), () => this.getConveyorBeltEntryLabelForAngular__update(conveyorBeltItem))
        )).then(__v => this.getConveyorBeltEntryLabelForAngular__CachedResult.set([conveyorBeltItem], __v === undefined ? null : __v));
    }

    /*private*/ getConveyorBeltEntryLabelForAngular(conveyorBeltItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltEntryLabel(conveyorBeltItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public conveyorBeltEntryLeftClick(event_$: void, conveyorBeltItem: string) {
        if (this.selectConveyorBelt(conveyorBeltItem) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectConveyorBelt(conveyorBeltItem));
        }
    }

    public getConveyorBeltEntryMargin(conveyorBeltItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getConveyorBeltEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConveyorBeltEntryMarginForAngular__ChangeDetection(conveyorBeltItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltEntryMarginForAngular__CachedResult.get([conveyorBeltItem]) === undefined) {
            this.getConveyorBeltEntryMarginForAngular__CachedResult.set([conveyorBeltItem], null);
            this.getConveyorBeltEntryMarginForAngular__update(conveyorBeltItem);
        }
        return this.getConveyorBeltEntryMarginForAngular__CachedResult.get([conveyorBeltItem]);
    }

    public getConveyorBeltEntryMarginForAngular__update(conveyorBeltItem: string): void {
        
        Promise.resolve(this.getConveyorBeltEntryMarginForAngular(conveyorBeltItem,
            this.createDomainObserverRegisterFunction('getConveyorBeltEntryMarginForAngular__update' + this.computeHash([conveyorBeltItem]), () => this.getConveyorBeltEntryMarginForAngular__update(conveyorBeltItem)),
            this.createStateVarObserverRegisterFunction('getConveyorBeltEntryMarginForAngular__update' + this.computeHash([conveyorBeltItem]), () => this.getConveyorBeltEntryMarginForAngular__update(conveyorBeltItem))
        )).then(__v => this.getConveyorBeltEntryMarginForAngular__CachedResult.set([conveyorBeltItem], __v === undefined ? null : __v));
    }

    /*private*/ getConveyorBeltEntryMarginForAngular(conveyorBeltItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltEntryMargin(conveyorBeltItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.conveyorBeltEntries(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getConveyorBeltColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getConveyorBeltColumnRowGapForAngular__CachedResult: string = undefined;
    public getConveyorBeltColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltColumnRowGapForAngular__CachedResult === undefined) {
            this.getConveyorBeltColumnRowGapForAngular__CachedResult = null;
            this.getConveyorBeltColumnRowGapForAngular__update();
        }
        return this.getConveyorBeltColumnRowGapForAngular__CachedResult;
    }

    public getConveyorBeltColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltColumnRowGapForAngular__update' + this.computeHash([]), () => this.getConveyorBeltColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltColumnRowGapForAngular__update' + this.computeHash([]), () => this.getConveyorBeltColumnRowGapForAngular__update())
        )).then(__v => this.getConveyorBeltColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBeltColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getConveyorBeltColumnHeightForAngular__CachedResult: string = undefined;
    public getConveyorBeltColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBeltColumnHeightForAngular__CachedResult === undefined) {
            this.getConveyorBeltColumnHeightForAngular__CachedResult = null;
            this.getConveyorBeltColumnHeightForAngular__update();
        }
        return this.getConveyorBeltColumnHeightForAngular__CachedResult;
    }

    public getConveyorBeltColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBeltColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBeltColumnHeightForAngular__update' + this.computeHash([]), () => this.getConveyorBeltColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBeltColumnHeightForAngular__update' + this.computeHash([]), () => this.getConveyorBeltColumnHeightForAngular__update())
        )).then(__v => this.getConveyorBeltColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBeltColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBeltColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async vacuumGripper2Entries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public vacuumGripper2Label(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectVacuumGripper2(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getVacuumGripper2EntryLabel(vacuumGripper2Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.vacuumGripper2Label(vacuumGripper2Item, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getVacuumGripper2EntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper2EntryLabelForAngular__ChangeDetection(vacuumGripper2Item: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2EntryLabelForAngular__CachedResult.get([vacuumGripper2Item]) === undefined) {
            this.getVacuumGripper2EntryLabelForAngular__CachedResult.set([vacuumGripper2Item], null);
            this.getVacuumGripper2EntryLabelForAngular__update(vacuumGripper2Item);
        }
        return this.getVacuumGripper2EntryLabelForAngular__CachedResult.get([vacuumGripper2Item]);
    }

    public getVacuumGripper2EntryLabelForAngular__update(vacuumGripper2Item: string): void {
        
        Promise.resolve(this.getVacuumGripper2EntryLabelForAngular(vacuumGripper2Item,
            this.createDomainObserverRegisterFunction('getVacuumGripper2EntryLabelForAngular__update' + this.computeHash([vacuumGripper2Item]), () => this.getVacuumGripper2EntryLabelForAngular__update(vacuumGripper2Item)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2EntryLabelForAngular__update' + this.computeHash([vacuumGripper2Item]), () => this.getVacuumGripper2EntryLabelForAngular__update(vacuumGripper2Item))
        )).then(__v => this.getVacuumGripper2EntryLabelForAngular__CachedResult.set([vacuumGripper2Item], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper2EntryLabelForAngular(vacuumGripper2Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2EntryLabel(vacuumGripper2Item, __regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper2EntryLeftClick(event_$: void, vacuumGripper2Item: string) {
        if (this.selectVacuumGripper2(vacuumGripper2Item) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectVacuumGripper2(vacuumGripper2Item));
        }
    }

    public getVacuumGripper2EntryMargin(vacuumGripper2Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getVacuumGripper2EntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getVacuumGripper2EntryMarginForAngular__ChangeDetection(vacuumGripper2Item: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2EntryMarginForAngular__CachedResult.get([vacuumGripper2Item]) === undefined) {
            this.getVacuumGripper2EntryMarginForAngular__CachedResult.set([vacuumGripper2Item], null);
            this.getVacuumGripper2EntryMarginForAngular__update(vacuumGripper2Item);
        }
        return this.getVacuumGripper2EntryMarginForAngular__CachedResult.get([vacuumGripper2Item]);
    }

    public getVacuumGripper2EntryMarginForAngular__update(vacuumGripper2Item: string): void {
        
        Promise.resolve(this.getVacuumGripper2EntryMarginForAngular(vacuumGripper2Item,
            this.createDomainObserverRegisterFunction('getVacuumGripper2EntryMarginForAngular__update' + this.computeHash([vacuumGripper2Item]), () => this.getVacuumGripper2EntryMarginForAngular__update(vacuumGripper2Item)),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2EntryMarginForAngular__update' + this.computeHash([vacuumGripper2Item]), () => this.getVacuumGripper2EntryMarginForAngular__update(vacuumGripper2Item))
        )).then(__v => this.getVacuumGripper2EntryMarginForAngular__CachedResult.set([vacuumGripper2Item], __v === undefined ? null : __v));
    }

    /*private*/ getVacuumGripper2EntryMarginForAngular(vacuumGripper2Item: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2EntryMargin(vacuumGripper2Item, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.vacuumGripper2Entries(__regObsToDomainObj, __regObsToStateVar)));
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

    public getVacuumGripper2ColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getVacuumGripper2ColumnRowGapForAngular__CachedResult: string = undefined;
    public getVacuumGripper2ColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2ColumnRowGapForAngular__CachedResult === undefined) {
            this.getVacuumGripper2ColumnRowGapForAngular__CachedResult = null;
            this.getVacuumGripper2ColumnRowGapForAngular__update();
        }
        return this.getVacuumGripper2ColumnRowGapForAngular__CachedResult;
    }

    public getVacuumGripper2ColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2ColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2ColumnRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2ColumnRowGapForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ColumnRowGapForAngular__update())
        )).then(__v => this.getVacuumGripper2ColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2ColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2ColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper2ColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getVacuumGripper2ColumnHeightForAngular__CachedResult: string = undefined;
    public getVacuumGripper2ColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper2ColumnHeightForAngular__CachedResult === undefined) {
            this.getVacuumGripper2ColumnHeightForAngular__CachedResult = null;
            this.getVacuumGripper2ColumnHeightForAngular__update();
        }
        return this.getVacuumGripper2ColumnHeightForAngular__CachedResult;
    }

    public getVacuumGripper2ColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper2ColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper2ColumnHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper2ColumnHeightForAngular__update' + this.computeHash([]), () => this.getVacuumGripper2ColumnHeightForAngular__update())
        )).then(__v => this.getVacuumGripper2ColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper2ColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper2ColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async multiProcessingEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public multiProcessingLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectMultiProcessing(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getMultiProcessingEntryLabel(multiProcessingItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.multiProcessingLabel(multiProcessingItem, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMultiProcessingEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMultiProcessingEntryLabelForAngular__ChangeDetection(multiProcessingItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingEntryLabelForAngular__CachedResult.get([multiProcessingItem]) === undefined) {
            this.getMultiProcessingEntryLabelForAngular__CachedResult.set([multiProcessingItem], null);
            this.getMultiProcessingEntryLabelForAngular__update(multiProcessingItem);
        }
        return this.getMultiProcessingEntryLabelForAngular__CachedResult.get([multiProcessingItem]);
    }

    public getMultiProcessingEntryLabelForAngular__update(multiProcessingItem: string): void {
        
        Promise.resolve(this.getMultiProcessingEntryLabelForAngular(multiProcessingItem,
            this.createDomainObserverRegisterFunction('getMultiProcessingEntryLabelForAngular__update' + this.computeHash([multiProcessingItem]), () => this.getMultiProcessingEntryLabelForAngular__update(multiProcessingItem)),
            this.createStateVarObserverRegisterFunction('getMultiProcessingEntryLabelForAngular__update' + this.computeHash([multiProcessingItem]), () => this.getMultiProcessingEntryLabelForAngular__update(multiProcessingItem))
        )).then(__v => this.getMultiProcessingEntryLabelForAngular__CachedResult.set([multiProcessingItem], __v === undefined ? null : __v));
    }

    /*private*/ getMultiProcessingEntryLabelForAngular(multiProcessingItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingEntryLabel(multiProcessingItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public multiProcessingEntryLeftClick(event_$: void, multiProcessingItem: string) {
        if (this.selectMultiProcessing(multiProcessingItem) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectMultiProcessing(multiProcessingItem));
        }
    }

    public getMultiProcessingEntryMargin(multiProcessingItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getMultiProcessingEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMultiProcessingEntryMarginForAngular__ChangeDetection(multiProcessingItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingEntryMarginForAngular__CachedResult.get([multiProcessingItem]) === undefined) {
            this.getMultiProcessingEntryMarginForAngular__CachedResult.set([multiProcessingItem], null);
            this.getMultiProcessingEntryMarginForAngular__update(multiProcessingItem);
        }
        return this.getMultiProcessingEntryMarginForAngular__CachedResult.get([multiProcessingItem]);
    }

    public getMultiProcessingEntryMarginForAngular__update(multiProcessingItem: string): void {
        
        Promise.resolve(this.getMultiProcessingEntryMarginForAngular(multiProcessingItem,
            this.createDomainObserverRegisterFunction('getMultiProcessingEntryMarginForAngular__update' + this.computeHash([multiProcessingItem]), () => this.getMultiProcessingEntryMarginForAngular__update(multiProcessingItem)),
            this.createStateVarObserverRegisterFunction('getMultiProcessingEntryMarginForAngular__update' + this.computeHash([multiProcessingItem]), () => this.getMultiProcessingEntryMarginForAngular__update(multiProcessingItem))
        )).then(__v => this.getMultiProcessingEntryMarginForAngular__CachedResult.set([multiProcessingItem], __v === undefined ? null : __v));
    }

    /*private*/ getMultiProcessingEntryMarginForAngular(multiProcessingItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingEntryMargin(multiProcessingItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.multiProcessingEntries(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt4IterableForAngular__CachedResult === undefined) {
            this.getIt4IterableForAngular__CachedResult = null;
            this.getIt4IterableForAngular__update();
        }
        return this.getIt4IterableForAngular__CachedResult;
    }

    public getIt4IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt4IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update())
        )).then(__v => this.getIt4IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt4IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMultiProcessingColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getMultiProcessingColumnRowGapForAngular__CachedResult: string = undefined;
    public getMultiProcessingColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingColumnRowGapForAngular__CachedResult === undefined) {
            this.getMultiProcessingColumnRowGapForAngular__CachedResult = null;
            this.getMultiProcessingColumnRowGapForAngular__update();
        }
        return this.getMultiProcessingColumnRowGapForAngular__CachedResult;
    }

    public getMultiProcessingColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingColumnRowGapForAngular__update' + this.computeHash([]), () => this.getMultiProcessingColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingColumnRowGapForAngular__update' + this.computeHash([]), () => this.getMultiProcessingColumnRowGapForAngular__update())
        )).then(__v => this.getMultiProcessingColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessingColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMultiProcessingColumnHeightForAngular__CachedResult: string = undefined;
    public getMultiProcessingColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessingColumnHeightForAngular__CachedResult === undefined) {
            this.getMultiProcessingColumnHeightForAngular__CachedResult = null;
            this.getMultiProcessingColumnHeightForAngular__update();
        }
        return this.getMultiProcessingColumnHeightForAngular__CachedResult;
    }

    public getMultiProcessingColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessingColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessingColumnHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessingColumnHeightForAngular__update' + this.computeHash([]), () => this.getMultiProcessingColumnHeightForAngular__update())
        )).then(__v => this.getMultiProcessingColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessingColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessingColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async highBayEntries(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public highBayLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public selectHighBay(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getHighBayEntryLabel(highBayItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.highBayLabel(highBayItem, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHighBayEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayEntryLabelForAngular__ChangeDetection(highBayItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayEntryLabelForAngular__CachedResult.get([highBayItem]) === undefined) {
            this.getHighBayEntryLabelForAngular__CachedResult.set([highBayItem], null);
            this.getHighBayEntryLabelForAngular__update(highBayItem);
        }
        return this.getHighBayEntryLabelForAngular__CachedResult.get([highBayItem]);
    }

    public getHighBayEntryLabelForAngular__update(highBayItem: string): void {
        
        Promise.resolve(this.getHighBayEntryLabelForAngular(highBayItem,
            this.createDomainObserverRegisterFunction('getHighBayEntryLabelForAngular__update' + this.computeHash([highBayItem]), () => this.getHighBayEntryLabelForAngular__update(highBayItem)),
            this.createStateVarObserverRegisterFunction('getHighBayEntryLabelForAngular__update' + this.computeHash([highBayItem]), () => this.getHighBayEntryLabelForAngular__update(highBayItem))
        )).then(__v => this.getHighBayEntryLabelForAngular__CachedResult.set([highBayItem], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayEntryLabelForAngular(highBayItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayEntryLabel(highBayItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public highBayEntryLeftClick(event_$: void, highBayItem: string) {
        if (this.selectHighBay(highBayItem) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectHighBay(highBayItem));
        }
    }

    public getHighBayEntryMargin(highBayItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getHighBayEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getHighBayEntryMarginForAngular__ChangeDetection(highBayItem: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayEntryMarginForAngular__CachedResult.get([highBayItem]) === undefined) {
            this.getHighBayEntryMarginForAngular__CachedResult.set([highBayItem], null);
            this.getHighBayEntryMarginForAngular__update(highBayItem);
        }
        return this.getHighBayEntryMarginForAngular__CachedResult.get([highBayItem]);
    }

    public getHighBayEntryMarginForAngular__update(highBayItem: string): void {
        
        Promise.resolve(this.getHighBayEntryMarginForAngular(highBayItem,
            this.createDomainObserverRegisterFunction('getHighBayEntryMarginForAngular__update' + this.computeHash([highBayItem]), () => this.getHighBayEntryMarginForAngular__update(highBayItem)),
            this.createStateVarObserverRegisterFunction('getHighBayEntryMarginForAngular__update' + this.computeHash([highBayItem]), () => this.getHighBayEntryMarginForAngular__update(highBayItem))
        )).then(__v => this.getHighBayEntryMarginForAngular__CachedResult.set([highBayItem], __v === undefined ? null : __v));
    }

    /*private*/ getHighBayEntryMarginForAngular(highBayItem: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayEntryMargin(highBayItem, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.highBayEntries(__regObsToDomainObj, __regObsToStateVar)));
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

    public getHighBayColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getHighBayColumnRowGapForAngular__CachedResult: string = undefined;
    public getHighBayColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayColumnRowGapForAngular__CachedResult === undefined) {
            this.getHighBayColumnRowGapForAngular__CachedResult = null;
            this.getHighBayColumnRowGapForAngular__update();
        }
        return this.getHighBayColumnRowGapForAngular__CachedResult;
    }

    public getHighBayColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getHighBayColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getHighBayColumnRowGapForAngular__update' + this.computeHash([]), () => this.getHighBayColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayColumnRowGapForAngular__update' + this.computeHash([]), () => this.getHighBayColumnRowGapForAngular__update())
        )).then(__v => this.getHighBayColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHighBayColumnHeightForAngular__CachedResult: string = undefined;
    public getHighBayColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayColumnHeightForAngular__CachedResult === undefined) {
            this.getHighBayColumnHeightForAngular__CachedResult = null;
            this.getHighBayColumnHeightForAngular__update();
        }
        return this.getHighBayColumnHeightForAngular__CachedResult;
    }

    public getHighBayColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getHighBayColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getHighBayColumnHeightForAngular__update' + this.computeHash([]), () => this.getHighBayColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayColumnHeightForAngular__update' + this.computeHash([]), () => this.getHighBayColumnHeightForAngular__update())
        )).then(__v => this.getHighBayColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarDayWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getCalendarDayWidthForAngular__CachedResult: string = undefined;
    public getCalendarDayWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarDayWidthForAngular__CachedResult === undefined) {
            this.getCalendarDayWidthForAngular__CachedResult = null;
            this.getCalendarDayWidthForAngular__update();
        }
        return this.getCalendarDayWidthForAngular__CachedResult;
    }

    public getCalendarDayWidthForAngular__update(): void {
        
        Promise.resolve(this.getCalendarDayWidthForAngular(
            this.createDomainObserverRegisterFunction('getCalendarDayWidthForAngular__update' + this.computeHash([]), () => this.getCalendarDayWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarDayWidthForAngular__update' + this.computeHash([]), () => this.getCalendarDayWidthForAngular__update())
        )).then(__v => this.getCalendarDayWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarDayWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarDayWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarDayRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getCalendarDayRowGapForAngular__CachedResult: string = undefined;
    public getCalendarDayRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarDayRowGapForAngular__CachedResult === undefined) {
            this.getCalendarDayRowGapForAngular__CachedResult = null;
            this.getCalendarDayRowGapForAngular__update();
        }
        return this.getCalendarDayRowGapForAngular__CachedResult;
    }

    public getCalendarDayRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCalendarDayRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCalendarDayRowGapForAngular__update' + this.computeHash([]), () => this.getCalendarDayRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarDayRowGapForAngular__update' + this.computeHash([]), () => this.getCalendarDayRowGapForAngular__update())
        )).then(__v => this.getCalendarDayRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarDayRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarDayRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarDayHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarDayHeightForAngular__CachedResult: string = undefined;
    public getCalendarDayHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarDayHeightForAngular__CachedResult === undefined) {
            this.getCalendarDayHeightForAngular__CachedResult = null;
            this.getCalendarDayHeightForAngular__update();
        }
        return this.getCalendarDayHeightForAngular__CachedResult;
    }

    public getCalendarDayHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarDayHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarDayHeightForAngular__update' + this.computeHash([]), () => this.getCalendarDayHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarDayHeightForAngular__update' + this.computeHash([]), () => this.getCalendarDayHeightForAngular__update())
        )).then(__v => this.getCalendarDayHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarDayHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarDayHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.sortingLineEntries()));
            for(let index = 0; index < array.length; index++) {
                let sortingLineItem = array[index];
                {
                }
            }
        }
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.vacuumGripper1Entries()));
            for(let index = 0; index < array.length; index++) {
                let vacuumGripper1Item = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.conveyorBeltEntries()));
            for(let index = 0; index < array.length; index++) {
                let conveyorBeltItem = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.vacuumGripper2Entries()));
            for(let index = 0; index < array.length; index++) {
                let vacuumGripper2Item = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.multiProcessingEntries()));
            for(let index = 0; index < array.length; index++) {
                let multiProcessingItem = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.highBayEntries()));
            for(let index = 0; index < array.length; index++) {
                let highBayItem = array[index];
                {
                }
            }
        }
    }

    async initSelected() {
        if (!this._selectedSetExternally){
        }
        await this.initIt0Iterable();
        await this.initIt1Iterable();
        await this.initIt2Iterable();
        await this.initIt3Iterable();
        await this.initIt4Iterable();
        await this.initIt5Iterable();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initSelected();
    }

    async initDayText() {
        if (!this._dayTextSetExternally){
        }
        await this.initSchedules();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initDayText();
    }

    public destroy() {
    }
}
CalendarDayTOP["__class"] = "gui.scheduling.CalendarDayTOP";



