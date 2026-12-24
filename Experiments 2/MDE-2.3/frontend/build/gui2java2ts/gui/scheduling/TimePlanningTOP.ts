/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { Schedule } from 'dtps/Schedule';
import { Schedule_subscribeManagerEvents } from 'dtps/commands/Schedule_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { TimeSeriesData } from '@umlp/charts';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class TimePlanningTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = TimePlanningTOP.nextId++;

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
            let hash: number = TimePlanningTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _machine: string;

    _machineSetExternally: boolean;

    /*private*/ _month: string;

    _monthSetExternally: boolean;

    /*private*/ _drafts: string;

    _draftsSetExternally: boolean;

    public constructor() {
        super();
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this._month === undefined) { this._month = null; }
        this._monthSetExternally = false;
        if (this._drafts === undefined) { this._drafts = null; }
        this._draftsSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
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

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._machine;
    }

    private getMachineForAngular__CachedResult: string = undefined;
    public getMachineForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineForAngular__CachedResult === undefined) {
            this.getMachineForAngular__CachedResult = null;
            this.getMachineForAngular__update();
        }
        return this.getMachineForAngular__CachedResult;
    }

    public getMachineForAngular__update(): void {
        
        Promise.resolve(this.getMachineForAngular(
            this.createDomainObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update())
        )).then(__v => this.getMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
    }

    public notifyMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        this.getMachineForAngular__update();
    }

    public setMachine(val: string) {
        this._machineSetExternally = true;
        this._machine = val;
        this.notifyMachineObservers();
    }

    setMachineInternal(val: string) {
        this._machine = val;
    }

    public getMonth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._month;
    }

    private getMonthForAngular__CachedResult: string = undefined;
    public getMonthForAngular__ChangeDetection(): string {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month");
    }

    public notifyMonthObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_month", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        this.getMonthForAngular__update();
    }

    public setMonth(val: string) {
        this._monthSetExternally = true;
        this._month = val;
        this.notifyMonthObservers();
    }

    setMonthInternal(val: string) {
        this._month = val;
    }

    public getDrafts(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._drafts;
    }

    private getDraftsForAngular__CachedResult: string = undefined;
    public getDraftsForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftsForAngular__CachedResult === undefined) {
            this.getDraftsForAngular__CachedResult = null;
            this.getDraftsForAngular__update();
        }
        return this.getDraftsForAngular__CachedResult;
    }

    public getDraftsForAngular__update(): void {
        
        Promise.resolve(this.getDraftsForAngular(
            this.createDomainObserverRegisterFunction('getDraftsForAngular__update' + this.computeHash([]), () => this.getDraftsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftsForAngular__update' + this.computeHash([]), () => this.getDraftsForAngular__update())
        )).then(__v => this.getDraftsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDrafts(__regObsToDomainObj, __regObsToStateVar), "_drafts");
    }

    public notifyDraftsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_drafts", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        this.getDraftsForAngular__update();
    }

    public setDrafts(val: string) {
        this._draftsSetExternally = true;
        this._drafts = val;
        this.notifyDraftsObservers();
    }

    setDraftsInternal(val: string) {
        this._drafts = val;
    }

    public getPrototypeNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Prototype: the throughput is simulated and not measured on the line.";
        return val_$;
    }

    private getPrototypeNoteValueForAngular__CachedResult: string = undefined;
    public getPrototypeNoteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPrototypeNoteValueForAngular__CachedResult === undefined) {
            this.getPrototypeNoteValueForAngular__CachedResult = null;
            this.getPrototypeNoteValueForAngular__update();
        }
        return this.getPrototypeNoteValueForAngular__CachedResult;
    }

    public getPrototypeNoteValueForAngular__update(): void {
        
        Promise.resolve(this.getPrototypeNoteValueForAngular(
            this.createDomainObserverRegisterFunction('getPrototypeNoteValueForAngular__update' + this.computeHash([]), () => this.getPrototypeNoteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPrototypeNoteValueForAngular__update' + this.computeHash([]), () => this.getPrototypeNoteValueForAngular__update())
        )).then(__v => this.getPrototypeNoteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPrototypeNoteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPrototypeNoteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getMachineChoiceLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getMachineChoiceLabelTextForAngular__CachedResult: string = undefined;
    public getMachineChoiceLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceLabelTextForAngular__CachedResult === undefined) {
            this.getMachineChoiceLabelTextForAngular__CachedResult = null;
            this.getMachineChoiceLabelTextForAngular__update();
        }
        return this.getMachineChoiceLabelTextForAngular__CachedResult;
    }

    public getMachineChoiceLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineChoiceLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineChoiceLabelTextForAngular__update())
        )).then(__v => this.getMachineChoiceLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineChoiceLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineChoiceLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineChoiceOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getMachineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getMachineChoiceOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getMachineChoiceOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceOptionsForAngular__CachedResult === undefined) {
            this.getMachineChoiceOptionsForAngular__CachedResult = null;
            this.getMachineChoiceOptionsForAngular__update();
        }
        return this.getMachineChoiceOptionsForAngular__CachedResult;
    }

    public getMachineChoiceOptionsForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceOptionsForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getMachineChoiceOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceOptionsForAngular__update' + this.computeHash([]), () => this.getMachineChoiceOptionsForAngular__update())
        )).then(__v => this.getMachineChoiceOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineChoiceOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMachineChoiceOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineChoiceEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        return val_$;
    }

    private getMachineChoiceEntryForAngular__CachedResult: string = undefined;
    public getMachineChoiceEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceEntryForAngular__CachedResult === undefined) {
            this.getMachineChoiceEntryForAngular__CachedResult = null;
            this.getMachineChoiceEntryForAngular__update();
        }
        return this.getMachineChoiceEntryForAngular__CachedResult;
    }

    public getMachineChoiceEntryForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceEntryForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceEntryForAngular__update' + this.computeHash([]), () => this.getMachineChoiceEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceEntryForAngular__update' + this.computeHash([]), () => this.getMachineChoiceEntryForAngular__update())
        )).then(__v => this.getMachineChoiceEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineChoiceEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineChoiceEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMachineChoiceEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMachineChoiceEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMachineChoiceEntry(conv_val_$);
        this.setMachine(val_$);
    }

    public getMachineChoiceWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getMachineChoiceWidthForAngular__CachedResult: string = undefined;
    public getMachineChoiceWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineChoiceWidthForAngular__CachedResult === undefined) {
            this.getMachineChoiceWidthForAngular__CachedResult = null;
            this.getMachineChoiceWidthForAngular__update();
        }
        return this.getMachineChoiceWidthForAngular__CachedResult;
    }

    public getMachineChoiceWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachineChoiceWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachineChoiceWidthForAngular__update' + this.computeHash([]), () => this.getMachineChoiceWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineChoiceWidthForAngular__update' + this.computeHash([]), () => this.getMachineChoiceWidthForAngular__update())
        )).then(__v => this.getMachineChoiceWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineChoiceWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineChoiceWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getTimelineTitle(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getTimelineTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTimelineTitle(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimelineTitleValueForAngular__CachedResult: string = undefined;
    public getTimelineTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineTitleValueForAngular__CachedResult === undefined) {
            this.getTimelineTitleValueForAngular__CachedResult = null;
            this.getTimelineTitleValueForAngular__update();
        }
        return this.getTimelineTitleValueForAngular__CachedResult;
    }

    public getTimelineTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTimelineTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTimelineTitleValueForAngular__update' + this.computeHash([]), () => this.getTimelineTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineTitleValueForAngular__update' + this.computeHash([]), () => this.getTimelineTitleValueForAngular__update())
        )).then(__v => this.getTimelineTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getTimelineTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getTimelineTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getChartData(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return null;
    }

    public async getTimelineChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        if (false){
            return null;
        }
        const val_$: TimeSeriesData = await this.getChartData(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimelineChartDataForAngular__CachedResult: TimeSeriesData = undefined;
    public getTimelineChartDataForAngular__ChangeDetection(): TimeSeriesData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartDataForAngular__CachedResult === undefined) {
            this.getTimelineChartDataForAngular__CachedResult = null;
            this.getTimelineChartDataForAngular__update();
        }
        return this.getTimelineChartDataForAngular__CachedResult;
    }

    public getTimelineChartDataForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartDataForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartDataForAngular__update' + this.computeHash([]), () => this.getTimelineChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartDataForAngular__update' + this.computeHash([]), () => this.getTimelineChartDataForAngular__update())
        )).then(__v => this.getTimelineChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getTimelineChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<TimeSeriesData> {
        return await this.getTimelineChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimelineChartHideLiveDataToggle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = true;
        return val_$;
    }

    private getTimelineChartHideLiveDataToggleForAngular__CachedResult: boolean = undefined;
    public getTimelineChartHideLiveDataToggleForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartHideLiveDataToggleForAngular__CachedResult === undefined) {
            this.getTimelineChartHideLiveDataToggleForAngular__CachedResult = null;
            this.getTimelineChartHideLiveDataToggleForAngular__update();
        }
        return this.getTimelineChartHideLiveDataToggleForAngular__CachedResult;
    }

    public getTimelineChartHideLiveDataToggleForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartHideLiveDataToggleForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartHideLiveDataToggleForAngular__update' + this.computeHash([]), () => this.getTimelineChartHideLiveDataToggleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartHideLiveDataToggleForAngular__update' + this.computeHash([]), () => this.getTimelineChartHideLiveDataToggleForAngular__update())
        )).then(__v => this.getTimelineChartHideLiveDataToggleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineChartHideLiveDataToggleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getTimelineChartHideLiveDataToggle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChartBoxHeightForAngular__CachedResult: string = undefined;
    public getChartBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartBoxHeightForAngular__CachedResult === undefined) {
            this.getChartBoxHeightForAngular__CachedResult = null;
            this.getChartBoxHeightForAngular__update();
        }
        return this.getChartBoxHeightForAngular__CachedResult;
    }

    public getChartBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getChartBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getChartBoxHeightForAngular__update' + this.computeHash([]), () => this.getChartBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartBoxHeightForAngular__update' + this.computeHash([]), () => this.getChartBoxHeightForAngular__update())
        )).then(__v => this.getChartBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggested maintenance hours";
        return val_$;
    }

    private getSuggestionTitleValueForAngular__CachedResult: string = undefined;
    public getSuggestionTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionTitleValueForAngular__CachedResult === undefined) {
            this.getSuggestionTitleValueForAngular__CachedResult = null;
            this.getSuggestionTitleValueForAngular__update();
        }
        return this.getSuggestionTitleValueForAngular__CachedResult;
    }

    public getSuggestionTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionTitleValueForAngular__update' + this.computeHash([]), () => this.getSuggestionTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionTitleValueForAngular__update' + this.computeHash([]), () => this.getSuggestionTitleValueForAngular__update())
        )).then(__v => this.getSuggestionTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getBestText(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getBestTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getBestText(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getBestTextValueForAngular__CachedResult: string = undefined;
    public getBestTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestTextValueForAngular__CachedResult === undefined) {
            this.getBestTextValueForAngular__CachedResult = null;
            this.getBestTextValueForAngular__update();
        }
        return this.getBestTextValueForAngular__CachedResult;
    }

    public getBestTextValueForAngular__update(): void {
        
        Promise.resolve(this.getBestTextValueForAngular(
            this.createDomainObserverRegisterFunction('getBestTextValueForAngular__update' + this.computeHash([]), () => this.getBestTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestTextValueForAngular__update' + this.computeHash([]), () => this.getBestTextValueForAngular__update())
        )).then(__v => this.getBestTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getBestTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getBestTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async applyBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getBestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply best";
        return val_$;
    }

    private getBestButtonLabelForAngular__CachedResult: string = undefined;
    public getBestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestButtonLabelForAngular__CachedResult === undefined) {
            this.getBestButtonLabelForAngular__CachedResult = null;
            this.getBestButtonLabelForAngular__update();
        }
        return this.getBestButtonLabelForAngular__CachedResult;
    }

    public getBestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getBestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getBestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getBestButtonLabelForAngular__update())
        )).then(__v => this.getBestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async bestButtonLeftClick(event_$: void) {
        if (await this.applyBest() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.applyBest()));
        }
    }

    public getBestRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBestRowHeightForAngular__CachedResult: string = undefined;
    public getBestRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowHeightForAngular__CachedResult === undefined) {
            this.getBestRowHeightForAngular__CachedResult = null;
            this.getBestRowHeightForAngular__update();
        }
        return this.getBestRowHeightForAngular__CachedResult;
    }

    public getBestRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowHeightForAngular__update' + this.computeHash([]), () => this.getBestRowHeightForAngular__update())
        )).then(__v => this.getBestRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getBestRowWrapForAngular__CachedResult: string = undefined;
    public getBestRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowWrapForAngular__CachedResult === undefined) {
            this.getBestRowWrapForAngular__CachedResult = null;
            this.getBestRowWrapForAngular__update();
        }
        return this.getBestRowWrapForAngular__CachedResult;
    }

    public getBestRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowWrapForAngular__update' + this.computeHash([]), () => this.getBestRowWrapForAngular__update())
        )).then(__v => this.getBestRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getBestRowVAlignForAngular__CachedResult: string = undefined;
    public getBestRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowVAlignForAngular__CachedResult === undefined) {
            this.getBestRowVAlignForAngular__CachedResult = null;
            this.getBestRowVAlignForAngular__update();
        }
        return this.getBestRowVAlignForAngular__CachedResult;
    }

    public getBestRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getBestRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getBestRowVAlignForAngular__update' + this.computeHash([]), () => this.getBestRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowVAlignForAngular__update' + this.computeHash([]), () => this.getBestRowVAlignForAngular__update())
        )).then(__v => this.getBestRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getBestRowColGapForAngular__CachedResult: string = undefined;
    public getBestRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowColGapForAngular__CachedResult === undefined) {
            this.getBestRowColGapForAngular__CachedResult = null;
            this.getBestRowColGapForAngular__update();
        }
        return this.getBestRowColGapForAngular__CachedResult;
    }

    public getBestRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowColGapForAngular__update' + this.computeHash([]), () => this.getBestRowColGapForAngular__update())
        )).then(__v => this.getBestRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSecondText(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getSecondTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSecondText(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"), __regObsToStateVar(this.getMonth(__regObsToDomainObj, __regObsToStateVar), "_month"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSecondTextValueForAngular__CachedResult: string = undefined;
    public getSecondTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondTextValueForAngular__CachedResult === undefined) {
            this.getSecondTextValueForAngular__CachedResult = null;
            this.getSecondTextValueForAngular__update();
        }
        return this.getSecondTextValueForAngular__CachedResult;
    }

    public getSecondTextValueForAngular__update(): void {
        
        Promise.resolve(this.getSecondTextValueForAngular(
            this.createDomainObserverRegisterFunction('getSecondTextValueForAngular__update' + this.computeHash([]), () => this.getSecondTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondTextValueForAngular__update' + this.computeHash([]), () => this.getSecondTextValueForAngular__update())
        )).then(__v => this.getSecondTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSecondTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getSecondTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async applySecond(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSecondButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply second best";
        return val_$;
    }

    private getSecondButtonLabelForAngular__CachedResult: string = undefined;
    public getSecondButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondButtonLabelForAngular__CachedResult === undefined) {
            this.getSecondButtonLabelForAngular__CachedResult = null;
            this.getSecondButtonLabelForAngular__update();
        }
        return this.getSecondButtonLabelForAngular__CachedResult;
    }

    public getSecondButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getSecondButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getSecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getSecondButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getSecondButtonLabelForAngular__update())
        )).then(__v => this.getSecondButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async secondButtonLeftClick(event_$: void) {
        if (await this.applySecond() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.applySecond()));
        }
    }

    public getSecondRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSecondRowHeightForAngular__CachedResult: string = undefined;
    public getSecondRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowHeightForAngular__CachedResult === undefined) {
            this.getSecondRowHeightForAngular__CachedResult = null;
            this.getSecondRowHeightForAngular__update();
        }
        return this.getSecondRowHeightForAngular__CachedResult;
    }

    public getSecondRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowHeightForAngular__update' + this.computeHash([]), () => this.getSecondRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowHeightForAngular__update' + this.computeHash([]), () => this.getSecondRowHeightForAngular__update())
        )).then(__v => this.getSecondRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSecondRowWrapForAngular__CachedResult: string = undefined;
    public getSecondRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowWrapForAngular__CachedResult === undefined) {
            this.getSecondRowWrapForAngular__CachedResult = null;
            this.getSecondRowWrapForAngular__update();
        }
        return this.getSecondRowWrapForAngular__CachedResult;
    }

    public getSecondRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowWrapForAngular__update' + this.computeHash([]), () => this.getSecondRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowWrapForAngular__update' + this.computeHash([]), () => this.getSecondRowWrapForAngular__update())
        )).then(__v => this.getSecondRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getSecondRowVAlignForAngular__CachedResult: string = undefined;
    public getSecondRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowVAlignForAngular__CachedResult === undefined) {
            this.getSecondRowVAlignForAngular__CachedResult = null;
            this.getSecondRowVAlignForAngular__update();
        }
        return this.getSecondRowVAlignForAngular__CachedResult;
    }

    public getSecondRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowVAlignForAngular__update' + this.computeHash([]), () => this.getSecondRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowVAlignForAngular__update' + this.computeHash([]), () => this.getSecondRowVAlignForAngular__update())
        )).then(__v => this.getSecondRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getSecondRowColGapForAngular__CachedResult: string = undefined;
    public getSecondRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowColGapForAngular__CachedResult === undefined) {
            this.getSecondRowColGapForAngular__CachedResult = null;
            this.getSecondRowColGapForAngular__update();
        }
        return this.getSecondRowColGapForAngular__CachedResult;
    }

    public getSecondRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowColGapForAngular__update' + this.computeHash([]), () => this.getSecondRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowColGapForAngular__update' + this.computeHash([]), () => this.getSecondRowColGapForAngular__update())
        )).then(__v => this.getSecondRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Drafts (kept on this view only)";
        return val_$;
    }

    private getDraftTitleValueForAngular__CachedResult: string = undefined;
    public getDraftTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftTitleValueForAngular__CachedResult === undefined) {
            this.getDraftTitleValueForAngular__CachedResult = null;
            this.getDraftTitleValueForAngular__update();
        }
        return this.getDraftTitleValueForAngular__CachedResult;
    }

    public getDraftTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getDraftTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getDraftTitleValueForAngular__update' + this.computeHash([]), () => this.getDraftTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftTitleValueForAngular__update' + this.computeHash([]), () => this.getDraftTitleValueForAngular__update())
        )).then(__v => this.getDraftTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async hasNoDraft(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getNoDraftValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No draft";
        return val_$;
    }

    private getNoDraftValueForAngular__CachedResult: string = undefined;
    public getNoDraftValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoDraftValueForAngular__CachedResult === undefined) {
            this.getNoDraftValueForAngular__CachedResult = null;
            this.getNoDraftValueForAngular__update();
        }
        return this.getNoDraftValueForAngular__CachedResult;
    }

    public getNoDraftValueForAngular__update(): void {
        
        Promise.resolve(this.getNoDraftValueForAngular(
            this.createDomainObserverRegisterFunction('getNoDraftValueForAngular__update' + this.computeHash([]), () => this.getNoDraftValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoDraftValueForAngular__update' + this.computeHash([]), () => this.getNoDraftValueForAngular__update())
        )).then(__v => this.getNoDraftValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoDraftValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoDraftValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasNoDraft(__regObsToStateVar(this.getDrafts(__regObsToDomainObj, __regObsToStateVar), "_drafts"), __regObsToDomainObj, __regObsToStateVar);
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

    public async getDraftLines(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getDraftLineValue(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getDraftLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDraftLineValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftLineValueForAngular__CachedResult.get([line]) === undefined) {
            this.getDraftLineValueForAngular__CachedResult.set([line], null);
            this.getDraftLineValueForAngular__update(line);
        }
        return this.getDraftLineValueForAngular__CachedResult.get([line]);
    }

    public getDraftLineValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getDraftLineValueForAngular(line,
            this.createDomainObserverRegisterFunction('getDraftLineValueForAngular__update' + this.computeHash([line]), () => this.getDraftLineValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getDraftLineValueForAngular__update' + this.computeHash([line]), () => this.getDraftLineValueForAngular__update(line))
        )).then(__v => this.getDraftLineValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getDraftLineValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftLineValue(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDraftLines(__regObsToStateVar(this.getDrafts(__regObsToDomainObj, __regObsToStateVar), "_drafts"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getDraftListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDraftListHeightForAngular__CachedResult: string = undefined;
    public getDraftListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftListHeightForAngular__CachedResult === undefined) {
            this.getDraftListHeightForAngular__CachedResult = null;
            this.getDraftListHeightForAngular__update();
        }
        return this.getDraftListHeightForAngular__CachedResult;
    }

    public getDraftListHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftListHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftListHeightForAngular__update' + this.computeHash([]), () => this.getDraftListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftListHeightForAngular__update' + this.computeHash([]), () => this.getDraftListHeightForAngular__update())
        )).then(__v => this.getDraftListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getDraftListRowGapForAngular__CachedResult: string = undefined;
    public getDraftListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftListRowGapForAngular__CachedResult === undefined) {
            this.getDraftListRowGapForAngular__CachedResult = null;
            this.getDraftListRowGapForAngular__update();
        }
        return this.getDraftListRowGapForAngular__CachedResult;
    }

    public getDraftListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDraftListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDraftListRowGapForAngular__update' + this.computeHash([]), () => this.getDraftListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftListRowGapForAngular__update' + this.computeHash([]), () => this.getDraftListRowGapForAngular__update())
        )).then(__v => this.getDraftListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "All schedules";
        return val_$;
    }

    private getScheduleTitleValueForAngular__CachedResult: string = undefined;
    public getScheduleTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleTitleValueForAngular__CachedResult === undefined) {
            this.getScheduleTitleValueForAngular__CachedResult = null;
            this.getScheduleTitleValueForAngular__update();
        }
        return this.getScheduleTitleValueForAngular__CachedResult;
    }

    public getScheduleTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getScheduleTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getScheduleTitleValueForAngular__update' + this.computeHash([]), () => this.getScheduleTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleTitleValueForAngular__update' + this.computeHash([]), () => this.getScheduleTitleValueForAngular__update())
        )).then(__v => this.getScheduleTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getListed(val_$_$0: Array<Schedule>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public async getScheduleLine(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getScheduleLineValue(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        if (false){
            return null;
        }
        const val_$: string = await this.getScheduleLine(schedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getScheduleLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getScheduleLineValueForAngular__ChangeDetection(schedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleLineValueForAngular__CachedResult.get([schedule.getGemId()]) === undefined) {
            this.getScheduleLineValueForAngular__CachedResult.set([schedule.getGemId()], null);
            this.getScheduleLineValueForAngular__update(schedule);
        }
        return this.getScheduleLineValueForAngular__CachedResult.get([schedule.getGemId()]);
    }

    public getScheduleLineValueForAngular__update(schedule: Schedule): void {
        
        Promise.resolve(this.getScheduleLineValueForAngular(schedule,
            this.createDomainObserverRegisterFunction('getScheduleLineValueForAngular__update' + this.computeHash([schedule]), () => this.getScheduleLineValueForAngular__update(schedule)),
            this.createStateVarObserverRegisterFunction('getScheduleLineValueForAngular__update' + this.computeHash([schedule]), () => this.getScheduleLineValueForAngular__update(schedule))
        )).then(__v => this.getScheduleLineValueForAngular__CachedResult.set([schedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getScheduleLineValueForAngular(schedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(schedule);
        return await this.getScheduleLineValue(schedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getListed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSchedules(__regObsToDomainObj, __regObsToStateVar)), "_schedules"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<Schedule> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getScheduleListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getScheduleListHeightForAngular__CachedResult: string = undefined;
    public getScheduleListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleListHeightForAngular__CachedResult === undefined) {
            this.getScheduleListHeightForAngular__CachedResult = null;
            this.getScheduleListHeightForAngular__update();
        }
        return this.getScheduleListHeightForAngular__CachedResult;
    }

    public getScheduleListHeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleListHeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleListHeightForAngular__update' + this.computeHash([]), () => this.getScheduleListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleListHeightForAngular__update' + this.computeHash([]), () => this.getScheduleListHeightForAngular__update())
        )).then(__v => this.getScheduleListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getScheduleListRowGapForAngular__CachedResult: string = undefined;
    public getScheduleListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleListRowGapForAngular__CachedResult === undefined) {
            this.getScheduleListRowGapForAngular__CachedResult = null;
            this.getScheduleListRowGapForAngular__update();
        }
        return this.getScheduleListRowGapForAngular__CachedResult;
    }

    public getScheduleListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleListRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleListRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleListRowGapForAngular__update())
        )).then(__v => this.getScheduleListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPlanningHeightForAngular__CachedResult: string = undefined;
    public getPlanningHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningHeightForAngular__CachedResult === undefined) {
            this.getPlanningHeightForAngular__CachedResult = null;
            this.getPlanningHeightForAngular__update();
        }
        return this.getPlanningHeightForAngular__CachedResult;
    }

    public getPlanningHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlanningHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlanningHeightForAngular__update' + this.computeHash([]), () => this.getPlanningHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanningHeightForAngular__update' + this.computeHash([]), () => this.getPlanningHeightForAngular__update())
        )).then(__v => this.getPlanningHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanningHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanningHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlanningRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getPlanningRowGapForAngular__CachedResult: string = undefined;
    public getPlanningRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlanningRowGapForAngular__CachedResult === undefined) {
            this.getPlanningRowGapForAngular__CachedResult = null;
            this.getPlanningRowGapForAngular__update();
        }
        return this.getPlanningRowGapForAngular__CachedResult;
    }

    public getPlanningRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPlanningRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPlanningRowGapForAngular__update' + this.computeHash([]), () => this.getPlanningRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlanningRowGapForAngular__update' + this.computeHash([]), () => this.getPlanningRowGapForAngular__update())
        )).then(__v => this.getPlanningRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlanningRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlanningRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavContainer0Heading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time planning";
        return val_$;
    }

    private getNavContainer0HeadingForAngular__CachedResult: string = undefined;
    public getNavContainer0HeadingForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0HeadingForAngular__CachedResult === undefined) {
            this.getNavContainer0HeadingForAngular__CachedResult = null;
            this.getNavContainer0HeadingForAngular__update();
        }
        return this.getNavContainer0HeadingForAngular__CachedResult;
    }

    public getNavContainer0HeadingForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0HeadingForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update())
        )).then(__v => this.getNavContainer0HeadingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0HeadingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavContainer0Heading(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDraftLines(this.getDrafts())));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getListed((await GemListUtil.toArraySync((await this.getSchedules()))))));
            for(let index = 0; index < array.length; index++) {
                let schedule = array[index];
                {
                }
            }
        }
    }

    async initDrafts() {
        if (!this._draftsSetExternally){
            this.setDrafts("");
        }
        await this.initIt2Iterable();
        await this.initIt3Iterable();
    }

    async initMonth() {
        if (!this._monthSetExternally){
            this.setMonth("");
        }
        await this.initDrafts();
    }

    async initMachine() {
        if (!this._machineSetExternally){
            this.setMachine("sortingLine");
        }
        await this.initMonth();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initMachine();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new Schedule_subscribeManagerEvents());
        await this.initSchedules();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public async notifyScheduleDeleted(gemId_$: number) {
        this.notifySchedulesObservers();
    }

    public async notifyScheduleAdded(val_$: Schedule) {
        this.notifySchedulesObservers();
    }
}
TimePlanningTOP["__class"] = "gui.scheduling.TimePlanningTOP";
TimePlanningTOP["__interfaces"] = ["dtps.DtpsObserver"];




