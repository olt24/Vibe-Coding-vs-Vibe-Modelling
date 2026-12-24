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

    /*private*/ _machineEntry: string;

    _machineEntrySetExternally: boolean;

    /*private*/ _draftText: string;

    _draftTextSetExternally: boolean;

    public constructor() {
        super();
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._machineEntry === undefined) { this._machineEntry = null; }
        this._machineEntrySetExternally = false;
        if (this._draftText === undefined) { this._draftText = null; }
        this._draftTextSetExternally = false;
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

    public async setSchedules(val: Array<Schedule>) {
        this._schedulesSetExternally = true;
        this._schedules = val;
        this.notifySchedulesObservers();
    }

    async setSchedulesInternal(val: Array<Schedule>) {
        this._schedules = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getMachineEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._machineEntry;
    }

    private getMachineEntryForAngular__CachedResult: string = undefined;
    public getMachineEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEntryForAngular__CachedResult === undefined) {
            this.getMachineEntryForAngular__CachedResult = null;
            this.getMachineEntryForAngular__update();
        }
        return this.getMachineEntryForAngular__CachedResult;
    }

    public getMachineEntryForAngular__update(): void {
        
        Promise.resolve(this.getMachineEntryForAngular(
            this.createDomainObserverRegisterFunction('getMachineEntryForAngular__update' + this.computeHash([]), () => this.getMachineEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEntryForAngular__update' + this.computeHash([]), () => this.getMachineEntryForAngular__update())
        )).then(__v => this.getMachineEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMachineEntry(__regObsToDomainObj, __regObsToStateVar), "_machineEntry");
    }

    public notifyMachineEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machineEntry", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        this.getMachineEntryForAngular__update();
    }

    public setMachineEntry(val: string) {
        this._machineEntrySetExternally = true;
        this._machineEntry = val;
        this.notifyMachineEntryObservers();
    }

    setMachineEntryInternal(val: string) {
        this._machineEntry = val;
    }

    public getDraftText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._draftText;
    }

    private getDraftTextForAngular__CachedResult: string = undefined;
    public getDraftTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftTextForAngular__CachedResult === undefined) {
            this.getDraftTextForAngular__CachedResult = null;
            this.getDraftTextForAngular__update();
        }
        return this.getDraftTextForAngular__CachedResult;
    }

    public getDraftTextForAngular__update(): void {
        
        Promise.resolve(this.getDraftTextForAngular(
            this.createDomainObserverRegisterFunction('getDraftTextForAngular__update' + this.computeHash([]), () => this.getDraftTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftTextForAngular__update' + this.computeHash([]), () => this.getDraftTextForAngular__update())
        )).then(__v => this.getDraftTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDraftText(__regObsToDomainObj, __regObsToStateVar), "_draftText");
    }

    public notifyDraftTextObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_draftText", "gui.scheduling.TimePlanning" + this.uniqueIdentifier);
        this.getDraftTextForAngular__update();
    }

    public setDraftText(val: string) {
        this._draftTextSetExternally = true;
        this._draftText = val;
        this.notifyDraftTextObservers();
    }

    setDraftTextInternal(val: string) {
        this._draftText = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time Planning";
        return val_$;
    }

    private getPageHeadingValueForAngular__CachedResult: string = undefined;
    public getPageHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingValueForAngular__CachedResult === undefined) {
            this.getPageHeadingValueForAngular__CachedResult = null;
            this.getPageHeadingValueForAngular__update();
        }
        return this.getPageHeadingValueForAngular__CachedResult;
    }

    public getPageHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update())
        )).then(__v => this.getPageHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getPageHeadingSizeForAngular__CachedResult: string = undefined;
    public getPageHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingSizeForAngular__CachedResult === undefined) {
            this.getPageHeadingSizeForAngular__CachedResult = null;
            this.getPageHeadingSizeForAngular__update();
        }
        return this.getPageHeadingSizeForAngular__CachedResult;
    }

    public getPageHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update())
        )).then(__v => this.getPageHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPageHeadingWeightForAngular__CachedResult: string = undefined;
    public getPageHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingWeightForAngular__CachedResult === undefined) {
            this.getPageHeadingWeightForAngular__CachedResult = null;
            this.getPageHeadingWeightForAngular__update();
        }
        return this.getPageHeadingWeightForAngular__CachedResult;
    }

    public getPageHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update())
        )).then(__v => this.getPageHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPageHeadingHeightForAngular__CachedResult: string = undefined;
    public getPageHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingHeightForAngular__CachedResult === undefined) {
            this.getPageHeadingHeightForAngular__CachedResult = null;
            this.getPageHeadingHeightForAngular__update();
        }
        return this.getPageHeadingHeightForAngular__CachedResult;
    }

    public getPageHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update())
        )).then(__v => this.getPageHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPrototypeNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Prototype: the throughput below is simulated for the current month. Applying an hour only records a draft on this page.";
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

    public getPrototypeNoteHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPrototypeNoteHeightForAngular__CachedResult: string = undefined;
    public getPrototypeNoteHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPrototypeNoteHeightForAngular__CachedResult === undefined) {
            this.getPrototypeNoteHeightForAngular__CachedResult = null;
            this.getPrototypeNoteHeightForAngular__update();
        }
        return this.getPrototypeNoteHeightForAngular__CachedResult;
    }

    public getPrototypeNoteHeightForAngular__update(): void {
        
        Promise.resolve(this.getPrototypeNoteHeightForAngular(
            this.createDomainObserverRegisterFunction('getPrototypeNoteHeightForAngular__update' + this.computeHash([]), () => this.getPrototypeNoteHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPrototypeNoteHeightForAngular__update' + this.computeHash([]), () => this.getPrototypeNoteHeightForAngular__update())
        )).then(__v => this.getPrototypeNoteHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPrototypeNoteHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPrototypeNoteHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getMachineInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getMachineInputLabelTextForAngular__CachedResult: string = undefined;
    public getMachineInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineInputLabelTextForAngular__CachedResult === undefined) {
            this.getMachineInputLabelTextForAngular__CachedResult = null;
            this.getMachineInputLabelTextForAngular__update();
        }
        return this.getMachineInputLabelTextForAngular__CachedResult;
    }

    public getMachineInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMachineInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineInputLabelTextForAngular__update())
        )).then(__v => this.getMachineInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getMachineInputWidthForAngular__CachedResult: string = undefined;
    public getMachineInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineInputWidthForAngular__CachedResult === undefined) {
            this.getMachineInputWidthForAngular__CachedResult = null;
            this.getMachineInputWidthForAngular__update();
        }
        return this.getMachineInputWidthForAngular__CachedResult;
    }

    public getMachineInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachineInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getMachineInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getMachineInputWidthForAngular__update())
        )).then(__v => this.getMachineInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getMachineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getMachineInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getMachineInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineInputOptionsForAngular__CachedResult === undefined) {
            this.getMachineInputOptionsForAngular__CachedResult = null;
            this.getMachineInputOptionsForAngular__update();
        }
        return this.getMachineInputOptionsForAngular__CachedResult;
    }

    public getMachineInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getMachineInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getMachineInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getMachineInputOptionsForAngular__update())
        )).then(__v => this.getMachineInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMachineInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineEntry(__regObsToDomainObj, __regObsToStateVar), "_machineEntry");
        return val_$;
    }

    private getMachineInputEntryForAngular__CachedResult: string = undefined;
    public getMachineInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineInputEntryForAngular__CachedResult === undefined) {
            this.getMachineInputEntryForAngular__CachedResult = null;
            this.getMachineInputEntryForAngular__update();
        }
        return this.getMachineInputEntryForAngular__CachedResult;
    }

    public getMachineInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getMachineInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getMachineInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getMachineInputEntryForAngular__update())
        )).then(__v => this.getMachineInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMachineInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMachineInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMachineInputEntry(conv_val_$);
        this.setMachineEntry(val_$);
    }

    public getTimelineChart(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        return null;
    }

    public getTimelineChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        if (false){
            return null;
        }
        const val_$: TimeSeriesData = this.getTimelineChart(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getTimelineChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): TimeSeriesData {
        return this.getTimelineChartData(__regObsToDomainObj, __regObsToStateVar);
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

    public getTimelineChartHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "320px";
        return val_$;
    }

    private getTimelineChartHeightForAngular__CachedResult: string = undefined;
    public getTimelineChartHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimelineChartHeightForAngular__CachedResult === undefined) {
            this.getTimelineChartHeightForAngular__CachedResult = null;
            this.getTimelineChartHeightForAngular__update();
        }
        return this.getTimelineChartHeightForAngular__CachedResult;
    }

    public getTimelineChartHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimelineChartHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimelineChartHeightForAngular__update' + this.computeHash([]), () => this.getTimelineChartHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimelineChartHeightForAngular__update' + this.computeHash([]), () => this.getTimelineChartHeightForAngular__update())
        )).then(__v => this.getTimelineChartHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimelineChartHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimelineChartHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggested maintenance hours";
        return val_$;
    }

    private getSuggestionHeadingValueForAngular__CachedResult: string = undefined;
    public getSuggestionHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionHeadingValueForAngular__CachedResult === undefined) {
            this.getSuggestionHeadingValueForAngular__CachedResult = null;
            this.getSuggestionHeadingValueForAngular__update();
        }
        return this.getSuggestionHeadingValueForAngular__CachedResult;
    }

    public getSuggestionHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionHeadingValueForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionHeadingValueForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingValueForAngular__update())
        )).then(__v => this.getSuggestionHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getSuggestionHeadingSizeForAngular__CachedResult: string = undefined;
    public getSuggestionHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionHeadingSizeForAngular__CachedResult === undefined) {
            this.getSuggestionHeadingSizeForAngular__CachedResult = null;
            this.getSuggestionHeadingSizeForAngular__update();
        }
        return this.getSuggestionHeadingSizeForAngular__CachedResult;
    }

    public getSuggestionHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionHeadingSizeForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionHeadingSizeForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingSizeForAngular__update())
        )).then(__v => this.getSuggestionHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getSuggestionHeadingWeightForAngular__CachedResult: string = undefined;
    public getSuggestionHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionHeadingWeightForAngular__CachedResult === undefined) {
            this.getSuggestionHeadingWeightForAngular__CachedResult = null;
            this.getSuggestionHeadingWeightForAngular__update();
        }
        return this.getSuggestionHeadingWeightForAngular__CachedResult;
    }

    public getSuggestionHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingWeightForAngular__update())
        )).then(__v => this.getSuggestionHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSuggestionHeadingHeightForAngular__CachedResult: string = undefined;
    public getSuggestionHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionHeadingHeightForAngular__CachedResult === undefined) {
            this.getSuggestionHeadingHeightForAngular__CachedResult = null;
            this.getSuggestionHeadingHeightForAngular__update();
        }
        return this.getSuggestionHeadingHeightForAngular__CachedResult;
    }

    public getSuggestionHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionHeadingHeightForAngular__update())
        )).then(__v => this.getSuggestionHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getBestTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getBestText(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getBestTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBestTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBestTextHeightForAngular__CachedResult: string = undefined;
    public getBestTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestTextHeightForAngular__CachedResult === undefined) {
            this.getBestTextHeightForAngular__CachedResult = null;
            this.getBestTextHeightForAngular__update();
        }
        return this.getBestTextHeightForAngular__CachedResult;
    }

    public getBestTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getBestTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getBestTextHeightForAngular__update' + this.computeHash([]), () => this.getBestTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestTextHeightForAngular__update' + this.computeHash([]), () => this.getBestTextHeightForAngular__update())
        )).then(__v => this.getBestTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public applyBest(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getApplyBestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply best hour";
        return val_$;
    }

    private getApplyBestButtonLabelForAngular__CachedResult: string = undefined;
    public getApplyBestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplyBestButtonLabelForAngular__CachedResult === undefined) {
            this.getApplyBestButtonLabelForAngular__CachedResult = null;
            this.getApplyBestButtonLabelForAngular__update();
        }
        return this.getApplyBestButtonLabelForAngular__CachedResult;
    }

    public getApplyBestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getApplyBestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getApplyBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplyBestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplyBestButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplyBestButtonLabelForAngular__update())
        )).then(__v => this.getApplyBestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplyBestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplyBestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public applyBestButtonLeftClick(event_$: void) {
        if (this.applyBest() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.applyBest());
        }
    }

    public getBestRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getBestRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getBestRowRowGapForAngular__CachedResult: string = undefined;
    public getBestRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBestRowRowGapForAngular__CachedResult === undefined) {
            this.getBestRowRowGapForAngular__CachedResult = null;
            this.getBestRowRowGapForAngular__update();
        }
        return this.getBestRowRowGapForAngular__CachedResult;
    }

    public getBestRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getBestRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBestRowRowGapForAngular__update' + this.computeHash([]), () => this.getBestRowRowGapForAngular__update())
        )).then(__v => this.getBestRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBestRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBestRowRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getSecondText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSecondTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSecondText(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getSecondTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSecondTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSecondTextHeightForAngular__CachedResult: string = undefined;
    public getSecondTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondTextHeightForAngular__CachedResult === undefined) {
            this.getSecondTextHeightForAngular__CachedResult = null;
            this.getSecondTextHeightForAngular__update();
        }
        return this.getSecondTextHeightForAngular__CachedResult;
    }

    public getSecondTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getSecondTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getSecondTextHeightForAngular__update' + this.computeHash([]), () => this.getSecondTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondTextHeightForAngular__update' + this.computeHash([]), () => this.getSecondTextHeightForAngular__update())
        )).then(__v => this.getSecondTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public applySecond(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getApplySecondButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply second-best hour";
        return val_$;
    }

    private getApplySecondButtonLabelForAngular__CachedResult: string = undefined;
    public getApplySecondButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplySecondButtonLabelForAngular__CachedResult === undefined) {
            this.getApplySecondButtonLabelForAngular__CachedResult = null;
            this.getApplySecondButtonLabelForAngular__update();
        }
        return this.getApplySecondButtonLabelForAngular__CachedResult;
    }

    public getApplySecondButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getApplySecondButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getApplySecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplySecondButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplySecondButtonLabelForAngular__update' + this.computeHash([]), () => this.getApplySecondButtonLabelForAngular__update())
        )).then(__v => this.getApplySecondButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplySecondButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplySecondButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public applySecondButtonLeftClick(event_$: void) {
        if (this.applySecond() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.applySecond());
        }
    }

    public getSecondRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getSecondRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getSecondRowRowGapForAngular__CachedResult: string = undefined;
    public getSecondRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSecondRowRowGapForAngular__CachedResult === undefined) {
            this.getSecondRowRowGapForAngular__CachedResult = null;
            this.getSecondRowRowGapForAngular__update();
        }
        return this.getSecondRowRowGapForAngular__CachedResult;
    }

    public getSecondRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSecondRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSecondRowRowGapForAngular__update' + this.computeHash([]), () => this.getSecondRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSecondRowRowGapForAngular__update' + this.computeHash([]), () => this.getSecondRowRowGapForAngular__update())
        )).then(__v => this.getSecondRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSecondRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSecondRowRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getDraftLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDraftLineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDraftLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDraftLineValueForAngular__CachedResult: string = undefined;
    public getDraftLineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftLineValueForAngular__CachedResult === undefined) {
            this.getDraftLineValueForAngular__CachedResult = null;
            this.getDraftLineValueForAngular__update();
        }
        return this.getDraftLineValueForAngular__CachedResult;
    }

    public getDraftLineValueForAngular__update(): void {
        
        Promise.resolve(this.getDraftLineValueForAngular(
            this.createDomainObserverRegisterFunction('getDraftLineValueForAngular__update' + this.computeHash([]), () => this.getDraftLineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftLineValueForAngular__update' + this.computeHash([]), () => this.getDraftLineValueForAngular__update())
        )).then(__v => this.getDraftLineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftLineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftLineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftLineHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDraftLineHeightForAngular__CachedResult: string = undefined;
    public getDraftLineHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftLineHeightForAngular__CachedResult === undefined) {
            this.getDraftLineHeightForAngular__CachedResult = null;
            this.getDraftLineHeightForAngular__update();
        }
        return this.getDraftLineHeightForAngular__CachedResult;
    }

    public getDraftLineHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftLineHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftLineHeightForAngular__update' + this.computeHash([]), () => this.getDraftLineHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftLineHeightForAngular__update' + this.computeHash([]), () => this.getDraftLineHeightForAngular__update())
        )).then(__v => this.getDraftLineHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftLineHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftLineHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftLineWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDraftLineWeightForAngular__CachedResult: string = undefined;
    public getDraftLineWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftLineWeightForAngular__CachedResult === undefined) {
            this.getDraftLineWeightForAngular__CachedResult = null;
            this.getDraftLineWeightForAngular__update();
        }
        return this.getDraftLineWeightForAngular__CachedResult;
    }

    public getDraftLineWeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftLineWeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftLineWeightForAngular__update' + this.computeHash([]), () => this.getDraftLineWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftLineWeightForAngular__update' + this.computeHash([]), () => this.getDraftLineWeightForAngular__update())
        )).then(__v => this.getDraftLineWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftLineWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftLineWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public clearDraft(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getClearDraftButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Clear draft";
        return val_$;
    }

    private getClearDraftButtonLabelForAngular__CachedResult: string = undefined;
    public getClearDraftButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getClearDraftButtonLabelForAngular__CachedResult === undefined) {
            this.getClearDraftButtonLabelForAngular__CachedResult = null;
            this.getClearDraftButtonLabelForAngular__update();
        }
        return this.getClearDraftButtonLabelForAngular__CachedResult;
    }

    public getClearDraftButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getClearDraftButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getClearDraftButtonLabelForAngular__update' + this.computeHash([]), () => this.getClearDraftButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getClearDraftButtonLabelForAngular__update' + this.computeHash([]), () => this.getClearDraftButtonLabelForAngular__update())
        )).then(__v => this.getClearDraftButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getClearDraftButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getClearDraftButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public clearDraftButtonLeftClick(event_$: void) {
        if (this.clearDraft() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.clearDraft());
        }
    }

    public getDraftRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getDraftRowColGapForAngular__CachedResult: string = undefined;
    public getDraftRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftRowColGapForAngular__CachedResult === undefined) {
            this.getDraftRowColGapForAngular__CachedResult = null;
            this.getDraftRowColGapForAngular__update();
        }
        return this.getDraftRowColGapForAngular__CachedResult;
    }

    public getDraftRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getDraftRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getDraftRowColGapForAngular__update' + this.computeHash([]), () => this.getDraftRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftRowColGapForAngular__update' + this.computeHash([]), () => this.getDraftRowColGapForAngular__update())
        )).then(__v => this.getDraftRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getDraftRowRowGapForAngular__CachedResult: string = undefined;
    public getDraftRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftRowRowGapForAngular__CachedResult === undefined) {
            this.getDraftRowRowGapForAngular__CachedResult = null;
            this.getDraftRowRowGapForAngular__update();
        }
        return this.getDraftRowRowGapForAngular__CachedResult;
    }

    public getDraftRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDraftRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDraftRowRowGapForAngular__update' + this.computeHash([]), () => this.getDraftRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftRowRowGapForAngular__update' + this.computeHash([]), () => this.getDraftRowRowGapForAngular__update())
        )).then(__v => this.getDraftRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getDraftRowWrapForAngular__CachedResult: string = undefined;
    public getDraftRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftRowWrapForAngular__CachedResult === undefined) {
            this.getDraftRowWrapForAngular__CachedResult = null;
            this.getDraftRowWrapForAngular__update();
        }
        return this.getDraftRowWrapForAngular__CachedResult;
    }

    public getDraftRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getDraftRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getDraftRowWrapForAngular__update' + this.computeHash([]), () => this.getDraftRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftRowWrapForAngular__update' + this.computeHash([]), () => this.getDraftRowWrapForAngular__update())
        )).then(__v => this.getDraftRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDraftRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDraftRowHeightForAngular__CachedResult: string = undefined;
    public getDraftRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDraftRowHeightForAngular__CachedResult === undefined) {
            this.getDraftRowHeightForAngular__CachedResult = null;
            this.getDraftRowHeightForAngular__update();
        }
        return this.getDraftRowHeightForAngular__CachedResult;
    }

    public getDraftRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getDraftRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getDraftRowHeightForAngular__update' + this.computeHash([]), () => this.getDraftRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDraftRowHeightForAngular__update' + this.computeHash([]), () => this.getDraftRowHeightForAngular__update())
        )).then(__v => this.getDraftRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDraftRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDraftRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Schedules (read only)";
        return val_$;
    }

    private getScheduleHeadingValueForAngular__CachedResult: string = undefined;
    public getScheduleHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleHeadingValueForAngular__CachedResult === undefined) {
            this.getScheduleHeadingValueForAngular__CachedResult = null;
            this.getScheduleHeadingValueForAngular__update();
        }
        return this.getScheduleHeadingValueForAngular__CachedResult;
    }

    public getScheduleHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getScheduleHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getScheduleHeadingValueForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleHeadingValueForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingValueForAngular__update())
        )).then(__v => this.getScheduleHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getScheduleHeadingSizeForAngular__CachedResult: string = undefined;
    public getScheduleHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleHeadingSizeForAngular__CachedResult === undefined) {
            this.getScheduleHeadingSizeForAngular__CachedResult = null;
            this.getScheduleHeadingSizeForAngular__update();
        }
        return this.getScheduleHeadingSizeForAngular__CachedResult;
    }

    public getScheduleHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getScheduleHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getScheduleHeadingSizeForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleHeadingSizeForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingSizeForAngular__update())
        )).then(__v => this.getScheduleHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getScheduleHeadingWeightForAngular__CachedResult: string = undefined;
    public getScheduleHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleHeadingWeightForAngular__CachedResult === undefined) {
            this.getScheduleHeadingWeightForAngular__CachedResult = null;
            this.getScheduleHeadingWeightForAngular__update();
        }
        return this.getScheduleHeadingWeightForAngular__CachedResult;
    }

    public getScheduleHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleHeadingWeightForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleHeadingWeightForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingWeightForAngular__update())
        )).then(__v => this.getScheduleHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getScheduleHeadingHeightForAngular__CachedResult: string = undefined;
    public getScheduleHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleHeadingHeightForAngular__CachedResult === undefined) {
            this.getScheduleHeadingHeightForAngular__CachedResult = null;
            this.getScheduleHeadingHeightForAngular__update();
        }
        return this.getScheduleHeadingHeightForAngular__CachedResult;
    }

    public getScheduleHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleHeadingHeightForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleHeadingHeightForAngular__update' + this.computeHash([]), () => this.getScheduleHeadingHeightForAngular__update())
        )).then(__v => this.getScheduleHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getScheduleLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getScheduleLineValue(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getScheduleLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getScheduleLineValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleLineValueForAngular__CachedResult.get([line]) === undefined) {
            this.getScheduleLineValueForAngular__CachedResult.set([line], null);
            this.getScheduleLineValueForAngular__update(line);
        }
        return this.getScheduleLineValueForAngular__CachedResult.get([line]);
    }

    public getScheduleLineValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getScheduleLineValueForAngular(line,
            this.createDomainObserverRegisterFunction('getScheduleLineValueForAngular__update' + this.computeHash([line]), () => this.getScheduleLineValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getScheduleLineValueForAngular__update' + this.computeHash([line]), () => this.getScheduleLineValueForAngular__update(line))
        )).then(__v => this.getScheduleLineValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getScheduleLineValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleLineValue(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleLineHeight(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getScheduleLineHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getScheduleLineHeightForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleLineHeightForAngular__CachedResult.get([line]) === undefined) {
            this.getScheduleLineHeightForAngular__CachedResult.set([line], null);
            this.getScheduleLineHeightForAngular__update(line);
        }
        return this.getScheduleLineHeightForAngular__CachedResult.get([line]);
    }

    public getScheduleLineHeightForAngular__update(line: string): void {
        
        Promise.resolve(this.getScheduleLineHeightForAngular(line,
            this.createDomainObserverRegisterFunction('getScheduleLineHeightForAngular__update' + this.computeHash([line]), () => this.getScheduleLineHeightForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getScheduleLineHeightForAngular__update' + this.computeHash([line]), () => this.getScheduleLineHeightForAngular__update(line))
        )).then(__v => this.getScheduleLineHeightForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getScheduleLineHeightForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleLineHeight(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getScheduleLines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getScheduleListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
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

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getScheduleLines()));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initDraftText() {
        if (!this._draftTextSetExternally){
        }
        await this.initIt1Iterable();
    }

    async initMachineEntry() {
        if (!this._machineEntrySetExternally){
        }
        await this.initDraftText();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            await this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initMachineEntry();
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




