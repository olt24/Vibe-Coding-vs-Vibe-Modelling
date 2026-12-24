/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { Schedule } from 'dtps/Schedule';
import { Schedule_subscribeManagerEvents } from 'dtps/commands/Schedule_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { GemLineChartData } from '@umlp/charts';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SchedulingOverviewTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SchedulingOverviewTOP.nextId++;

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
            let hash: number = SchedulingOverviewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedules: Array<Schedule>;

    _schedulesSetExternally: boolean;

    /*private*/ _year: number;

    _yearSetExternally: boolean;

    /*private*/ _month: number;

    _monthSetExternally: boolean;

    /*private*/ _descriptionEntry: string;

    _descriptionEntrySetExternally: boolean;

    /*private*/ _machineEntry: string;

    _machineEntrySetExternally: boolean;

    /*private*/ _dateEntry: string;

    _dateEntrySetExternally: boolean;

    /*private*/ _durationEntry: string;

    _durationEntrySetExternally: boolean;

    /*private*/ _durationUnitEntry: string;

    _durationUnitEntrySetExternally: boolean;

    /*private*/ _everyEntry: string;

    _everyEntrySetExternally: boolean;

    /*private*/ _repeatUnitEntry: string;

    _repeatUnitEntrySetExternally: boolean;

    /*private*/ _messageText: string;

    _messageTextSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedScheduleId: string;

    _selectedScheduleIdSetExternally: boolean;

    /*private*/ _editing: boolean;

    _editingSetExternally: boolean;

    /*private*/ _editDescription: string;

    _editDescriptionSetExternally: boolean;

    /*private*/ _editMachine: string;

    _editMachineSetExternally: boolean;

    /*private*/ _editDate: string;

    _editDateSetExternally: boolean;

    /*private*/ _editTime: string;

    _editTimeSetExternally: boolean;

    /*private*/ _editDuration: string;

    _editDurationSetExternally: boolean;

    /*private*/ _editDurationUnit: string;

    _editDurationUnitSetExternally: boolean;

    /*private*/ _editEvery: string;

    _editEverySetExternally: boolean;

    /*private*/ _editRepeatUnit: string;

    _editRepeatUnitSetExternally: boolean;

    /*private*/ _editApply: boolean;

    _editApplySetExternally: boolean;

    /*private*/ _editMessage: string;

    _editMessageSetExternally: boolean;

    /*private*/ _peakStartEntry: string;

    _peakStartEntrySetExternally: boolean;

    /*private*/ _peakEndEntry: string;

    _peakEndEntrySetExternally: boolean;

    /*private*/ _pickedTime: string;

    _pickedTimeSetExternally: boolean;

    public constructor() {
        super();
        if (this._schedules === undefined) { this._schedules = null; }
        this._schedulesSetExternally = false;
        if (this._year === undefined) { this._year = null; }
        this._yearSetExternally = false;
        if (this._month === undefined) { this._month = null; }
        this._monthSetExternally = false;
        if (this._descriptionEntry === undefined) { this._descriptionEntry = null; }
        this._descriptionEntrySetExternally = false;
        if (this._machineEntry === undefined) { this._machineEntry = null; }
        this._machineEntrySetExternally = false;
        if (this._dateEntry === undefined) { this._dateEntry = null; }
        this._dateEntrySetExternally = false;
        if (this._durationEntry === undefined) { this._durationEntry = null; }
        this._durationEntrySetExternally = false;
        if (this._durationUnitEntry === undefined) { this._durationUnitEntry = null; }
        this._durationUnitEntrySetExternally = false;
        if (this._everyEntry === undefined) { this._everyEntry = null; }
        this._everyEntrySetExternally = false;
        if (this._repeatUnitEntry === undefined) { this._repeatUnitEntry = null; }
        this._repeatUnitEntrySetExternally = false;
        if (this._messageText === undefined) { this._messageText = null; }
        this._messageTextSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedScheduleId === undefined) { this._selectedScheduleId = null; }
        this._selectedScheduleIdSetExternally = false;
        if (this._editing === undefined) { this._editing = null; }
        this._editingSetExternally = false;
        if (this._editDescription === undefined) { this._editDescription = null; }
        this._editDescriptionSetExternally = false;
        if (this._editMachine === undefined) { this._editMachine = null; }
        this._editMachineSetExternally = false;
        if (this._editDate === undefined) { this._editDate = null; }
        this._editDateSetExternally = false;
        if (this._editTime === undefined) { this._editTime = null; }
        this._editTimeSetExternally = false;
        if (this._editDuration === undefined) { this._editDuration = null; }
        this._editDurationSetExternally = false;
        if (this._editDurationUnit === undefined) { this._editDurationUnit = null; }
        this._editDurationUnitSetExternally = false;
        if (this._editEvery === undefined) { this._editEvery = null; }
        this._editEverySetExternally = false;
        if (this._editRepeatUnit === undefined) { this._editRepeatUnit = null; }
        this._editRepeatUnitSetExternally = false;
        if (this._editApply === undefined) { this._editApply = null; }
        this._editApplySetExternally = false;
        if (this._editMessage === undefined) { this._editMessage = null; }
        this._editMessageSetExternally = false;
        if (this._peakStartEntry === undefined) { this._peakStartEntry = null; }
        this._peakStartEntrySetExternally = false;
        if (this._peakEndEntry === undefined) { this._peakEndEntry = null; }
        this._peakEndEntrySetExternally = false;
        if (this._pickedTime === undefined) { this._pickedTime = null; }
        this._pickedTimeSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedules", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_year", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_month", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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

    public getDescriptionEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._descriptionEntry;
    }

    private getDescriptionEntryForAngular__CachedResult: string = undefined;
    public getDescriptionEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionEntryForAngular__CachedResult === undefined) {
            this.getDescriptionEntryForAngular__CachedResult = null;
            this.getDescriptionEntryForAngular__update();
        }
        return this.getDescriptionEntryForAngular__CachedResult;
    }

    public getDescriptionEntryForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionEntryForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionEntryForAngular__update())
        )).then(__v => this.getDescriptionEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDescriptionEntry(__regObsToDomainObj, __regObsToStateVar), "_descriptionEntry");
    }

    public notifyDescriptionEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_descriptionEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getDescriptionEntryForAngular__update();
    }

    public setDescriptionEntry(val: string) {
        this._descriptionEntrySetExternally = true;
        this._descriptionEntry = val;
        this.notifyDescriptionEntryObservers();
    }

    setDescriptionEntryInternal(val: string) {
        this._descriptionEntry = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_machineEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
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

    public getDateEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._dateEntry;
    }

    private getDateEntryForAngular__CachedResult: string = undefined;
    public getDateEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateEntryForAngular__CachedResult === undefined) {
            this.getDateEntryForAngular__CachedResult = null;
            this.getDateEntryForAngular__update();
        }
        return this.getDateEntryForAngular__CachedResult;
    }

    public getDateEntryForAngular__update(): void {
        
        Promise.resolve(this.getDateEntryForAngular(
            this.createDomainObserverRegisterFunction('getDateEntryForAngular__update' + this.computeHash([]), () => this.getDateEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateEntryForAngular__update' + this.computeHash([]), () => this.getDateEntryForAngular__update())
        )).then(__v => this.getDateEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDateEntry(__regObsToDomainObj, __regObsToStateVar), "_dateEntry");
    }

    public notifyDateEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_dateEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getDateEntryForAngular__update();
    }

    public setDateEntry(val: string) {
        this._dateEntrySetExternally = true;
        this._dateEntry = val;
        this.notifyDateEntryObservers();
    }

    setDateEntryInternal(val: string) {
        this._dateEntry = val;
    }

    public getDurationEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._durationEntry;
    }

    private getDurationEntryForAngular__CachedResult: string = undefined;
    public getDurationEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationEntryForAngular__CachedResult === undefined) {
            this.getDurationEntryForAngular__CachedResult = null;
            this.getDurationEntryForAngular__update();
        }
        return this.getDurationEntryForAngular__CachedResult;
    }

    public getDurationEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationEntryForAngular__update' + this.computeHash([]), () => this.getDurationEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationEntryForAngular__update' + this.computeHash([]), () => this.getDurationEntryForAngular__update())
        )).then(__v => this.getDurationEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDurationEntry(__regObsToDomainObj, __regObsToStateVar), "_durationEntry");
    }

    public notifyDurationEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_durationEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getDurationEntryForAngular__update();
    }

    public setDurationEntry(val: string) {
        this._durationEntrySetExternally = true;
        this._durationEntry = val;
        this.notifyDurationEntryObservers();
    }

    setDurationEntryInternal(val: string) {
        this._durationEntry = val;
    }

    public getDurationUnitEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._durationUnitEntry;
    }

    private getDurationUnitEntryForAngular__CachedResult: string = undefined;
    public getDurationUnitEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitEntryForAngular__CachedResult === undefined) {
            this.getDurationUnitEntryForAngular__CachedResult = null;
            this.getDurationUnitEntryForAngular__update();
        }
        return this.getDurationUnitEntryForAngular__CachedResult;
    }

    public getDurationUnitEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitEntryForAngular__update())
        )).then(__v => this.getDurationUnitEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDurationUnitEntry(__regObsToDomainObj, __regObsToStateVar), "_durationUnitEntry");
    }

    public notifyDurationUnitEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_durationUnitEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getDurationUnitEntryForAngular__update();
    }

    public setDurationUnitEntry(val: string) {
        this._durationUnitEntrySetExternally = true;
        this._durationUnitEntry = val;
        this.notifyDurationUnitEntryObservers();
    }

    setDurationUnitEntryInternal(val: string) {
        this._durationUnitEntry = val;
    }

    public getEveryEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._everyEntry;
    }

    private getEveryEntryForAngular__CachedResult: string = undefined;
    public getEveryEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEveryEntryForAngular__CachedResult === undefined) {
            this.getEveryEntryForAngular__CachedResult = null;
            this.getEveryEntryForAngular__update();
        }
        return this.getEveryEntryForAngular__CachedResult;
    }

    public getEveryEntryForAngular__update(): void {
        
        Promise.resolve(this.getEveryEntryForAngular(
            this.createDomainObserverRegisterFunction('getEveryEntryForAngular__update' + this.computeHash([]), () => this.getEveryEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEveryEntryForAngular__update' + this.computeHash([]), () => this.getEveryEntryForAngular__update())
        )).then(__v => this.getEveryEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEveryEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEveryEntry(__regObsToDomainObj, __regObsToStateVar), "_everyEntry");
    }

    public notifyEveryEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_everyEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEveryEntryForAngular__update();
    }

    public setEveryEntry(val: string) {
        this._everyEntrySetExternally = true;
        this._everyEntry = val;
        this.notifyEveryEntryObservers();
    }

    setEveryEntryInternal(val: string) {
        this._everyEntry = val;
    }

    public getRepeatUnitEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._repeatUnitEntry;
    }

    private getRepeatUnitEntryForAngular__CachedResult: string = undefined;
    public getRepeatUnitEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitEntryForAngular__CachedResult === undefined) {
            this.getRepeatUnitEntryForAngular__CachedResult = null;
            this.getRepeatUnitEntryForAngular__update();
        }
        return this.getRepeatUnitEntryForAngular__CachedResult;
    }

    public getRepeatUnitEntryForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitEntryForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitEntryForAngular__update' + this.computeHash([]), () => this.getRepeatUnitEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitEntryForAngular__update' + this.computeHash([]), () => this.getRepeatUnitEntryForAngular__update())
        )).then(__v => this.getRepeatUnitEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatUnitEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRepeatUnitEntry(__regObsToDomainObj, __regObsToStateVar), "_repeatUnitEntry");
    }

    public notifyRepeatUnitEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_repeatUnitEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getRepeatUnitEntryForAngular__update();
    }

    public setRepeatUnitEntry(val: string) {
        this._repeatUnitEntrySetExternally = true;
        this._repeatUnitEntry = val;
        this.notifyRepeatUnitEntryObservers();
    }

    setRepeatUnitEntryInternal(val: string) {
        this._repeatUnitEntry = val;
    }

    public getMessageText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._messageText;
    }

    private getMessageTextForAngular__CachedResult: string = undefined;
    public getMessageTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMessageTextForAngular__CachedResult === undefined) {
            this.getMessageTextForAngular__CachedResult = null;
            this.getMessageTextForAngular__update();
        }
        return this.getMessageTextForAngular__CachedResult;
    }

    public getMessageTextForAngular__update(): void {
        
        Promise.resolve(this.getMessageTextForAngular(
            this.createDomainObserverRegisterFunction('getMessageTextForAngular__update' + this.computeHash([]), () => this.getMessageTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMessageTextForAngular__update' + this.computeHash([]), () => this.getMessageTextForAngular__update())
        )).then(__v => this.getMessageTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMessageTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMessageText(__regObsToDomainObj, __regObsToStateVar), "_messageText");
    }

    public notifyMessageTextObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_messageText", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getMessageTextForAngular__update();
    }

    public setMessageText(val: string) {
        this._messageTextSetExternally = true;
        this._messageText = val;
        this.notifyMessageTextObservers();
    }

    setMessageTextInternal(val: string) {
        this._messageText = val;
    }

    public isDetailsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._detailsOpen;
    }

    private isDetailsOpenForAngular__CachedResult: boolean = undefined;
    public isDetailsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDetailsOpenForAngular__CachedResult === undefined) {
            this.isDetailsOpenForAngular__CachedResult = null;
            this.isDetailsOpenForAngular__update();
        }
        return this.isDetailsOpenForAngular__CachedResult;
    }

    public isDetailsOpenForAngular__update(): void {
        
        Promise.resolve(this.isDetailsOpenForAngular(
            this.createDomainObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update())
        )).then(__v => this.isDetailsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDetailsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
    }

    public notifyDetailsOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.isDetailsOpenForAngular__update();
    }

    public setDetailsOpen(val: boolean) {
        this._detailsOpenSetExternally = true;
        this._detailsOpen = val;
        this.notifyDetailsOpenObservers();
    }

    setDetailsOpenInternal(val: boolean) {
        this._detailsOpen = val;
    }

    public getSelectedScheduleId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedScheduleId;
    }

    private getSelectedScheduleIdForAngular__CachedResult: string = undefined;
    public getSelectedScheduleIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedScheduleIdForAngular__CachedResult === undefined) {
            this.getSelectedScheduleIdForAngular__CachedResult = null;
            this.getSelectedScheduleIdForAngular__update();
        }
        return this.getSelectedScheduleIdForAngular__CachedResult;
    }

    public getSelectedScheduleIdForAngular__update(): void {
        
        Promise.resolve(this.getSelectedScheduleIdForAngular(
            this.createDomainObserverRegisterFunction('getSelectedScheduleIdForAngular__update' + this.computeHash([]), () => this.getSelectedScheduleIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedScheduleIdForAngular__update' + this.computeHash([]), () => this.getSelectedScheduleIdForAngular__update())
        )).then(__v => this.getSelectedScheduleIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedScheduleIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedScheduleId(__regObsToDomainObj, __regObsToStateVar), "_selectedScheduleId");
    }

    public notifySelectedScheduleIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedScheduleId", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getSelectedScheduleIdForAngular__update();
    }

    public setSelectedScheduleId(val: string) {
        this._selectedScheduleIdSetExternally = true;
        this._selectedScheduleId = val;
        this.notifySelectedScheduleIdObservers();
    }

    setSelectedScheduleIdInternal(val: string) {
        this._selectedScheduleId = val;
    }

    public isEditing(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._editing;
    }

    private isEditingForAngular__CachedResult: boolean = undefined;
    public isEditingForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isEditingForAngular__CachedResult === undefined) {
            this.isEditingForAngular__CachedResult = null;
            this.isEditingForAngular__update();
        }
        return this.isEditingForAngular__CachedResult;
    }

    public isEditingForAngular__update(): void {
        
        Promise.resolve(this.isEditingForAngular(
            this.createDomainObserverRegisterFunction('isEditingForAngular__update' + this.computeHash([]), () => this.isEditingForAngular__update()),
            this.createStateVarObserverRegisterFunction('isEditingForAngular__update' + this.computeHash([]), () => this.isEditingForAngular__update())
        )).then(__v => this.isEditingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isEditingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isEditing(__regObsToDomainObj, __regObsToStateVar), "_editing");
    }

    public notifyEditingObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editing", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.isEditingForAngular__update();
    }

    public setEditing(val: boolean) {
        this._editingSetExternally = true;
        this._editing = val;
        this.notifyEditingObservers();
    }

    setEditingInternal(val: boolean) {
        this._editing = val;
    }

    public getEditDescription(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editDescription;
    }

    private getEditDescriptionForAngular__CachedResult: string = undefined;
    public getEditDescriptionForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionForAngular__CachedResult === undefined) {
            this.getEditDescriptionForAngular__CachedResult = null;
            this.getEditDescriptionForAngular__update();
        }
        return this.getEditDescriptionForAngular__CachedResult;
    }

    public getEditDescriptionForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionForAngular__update' + this.computeHash([]), () => this.getEditDescriptionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionForAngular__update' + this.computeHash([]), () => this.getEditDescriptionForAngular__update())
        )).then(__v => this.getEditDescriptionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditDescription(__regObsToDomainObj, __regObsToStateVar), "_editDescription");
    }

    public notifyEditDescriptionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editDescription", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditDescriptionForAngular__update();
    }

    public setEditDescription(val: string) {
        this._editDescriptionSetExternally = true;
        this._editDescription = val;
        this.notifyEditDescriptionObservers();
    }

    setEditDescriptionInternal(val: string) {
        this._editDescription = val;
    }

    public getEditMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editMachine;
    }

    private getEditMachineForAngular__CachedResult: string = undefined;
    public getEditMachineForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineForAngular__CachedResult === undefined) {
            this.getEditMachineForAngular__CachedResult = null;
            this.getEditMachineForAngular__update();
        }
        return this.getEditMachineForAngular__CachedResult;
    }

    public getEditMachineForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineForAngular__update' + this.computeHash([]), () => this.getEditMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineForAngular__update' + this.computeHash([]), () => this.getEditMachineForAngular__update())
        )).then(__v => this.getEditMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditMachine(__regObsToDomainObj, __regObsToStateVar), "_editMachine");
    }

    public notifyEditMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editMachine", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditMachineForAngular__update();
    }

    public setEditMachine(val: string) {
        this._editMachineSetExternally = true;
        this._editMachine = val;
        this.notifyEditMachineObservers();
    }

    setEditMachineInternal(val: string) {
        this._editMachine = val;
    }

    public getEditDate(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editDate;
    }

    private getEditDateForAngular__CachedResult: string = undefined;
    public getEditDateForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateForAngular__CachedResult === undefined) {
            this.getEditDateForAngular__CachedResult = null;
            this.getEditDateForAngular__update();
        }
        return this.getEditDateForAngular__CachedResult;
    }

    public getEditDateForAngular__update(): void {
        
        Promise.resolve(this.getEditDateForAngular(
            this.createDomainObserverRegisterFunction('getEditDateForAngular__update' + this.computeHash([]), () => this.getEditDateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateForAngular__update' + this.computeHash([]), () => this.getEditDateForAngular__update())
        )).then(__v => this.getEditDateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditDate(__regObsToDomainObj, __regObsToStateVar), "_editDate");
    }

    public notifyEditDateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editDate", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditDateForAngular__update();
    }

    public setEditDate(val: string) {
        this._editDateSetExternally = true;
        this._editDate = val;
        this.notifyEditDateObservers();
    }

    setEditDateInternal(val: string) {
        this._editDate = val;
    }

    public getEditTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editTime;
    }

    private getEditTimeForAngular__CachedResult: string = undefined;
    public getEditTimeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeForAngular__CachedResult === undefined) {
            this.getEditTimeForAngular__CachedResult = null;
            this.getEditTimeForAngular__update();
        }
        return this.getEditTimeForAngular__CachedResult;
    }

    public getEditTimeForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeForAngular__update' + this.computeHash([]), () => this.getEditTimeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeForAngular__update' + this.computeHash([]), () => this.getEditTimeForAngular__update())
        )).then(__v => this.getEditTimeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditTime(__regObsToDomainObj, __regObsToStateVar), "_editTime");
    }

    public notifyEditTimeObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editTime", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditTimeForAngular__update();
    }

    public setEditTime(val: string) {
        this._editTimeSetExternally = true;
        this._editTime = val;
        this.notifyEditTimeObservers();
    }

    setEditTimeInternal(val: string) {
        this._editTime = val;
    }

    public getEditDuration(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editDuration;
    }

    private getEditDurationForAngular__CachedResult: string = undefined;
    public getEditDurationForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationForAngular__CachedResult === undefined) {
            this.getEditDurationForAngular__CachedResult = null;
            this.getEditDurationForAngular__update();
        }
        return this.getEditDurationForAngular__CachedResult;
    }

    public getEditDurationForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationForAngular__update' + this.computeHash([]), () => this.getEditDurationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationForAngular__update' + this.computeHash([]), () => this.getEditDurationForAngular__update())
        )).then(__v => this.getEditDurationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditDuration(__regObsToDomainObj, __regObsToStateVar), "_editDuration");
    }

    public notifyEditDurationObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editDuration", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditDurationForAngular__update();
    }

    public setEditDuration(val: string) {
        this._editDurationSetExternally = true;
        this._editDuration = val;
        this.notifyEditDurationObservers();
    }

    setEditDurationInternal(val: string) {
        this._editDuration = val;
    }

    public getEditDurationUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editDurationUnit;
    }

    private getEditDurationUnitForAngular__CachedResult: string = undefined;
    public getEditDurationUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitForAngular__CachedResult === undefined) {
            this.getEditDurationUnitForAngular__CachedResult = null;
            this.getEditDurationUnitForAngular__update();
        }
        return this.getEditDurationUnitForAngular__CachedResult;
    }

    public getEditDurationUnitForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitForAngular__update())
        )).then(__v => this.getEditDurationUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_editDurationUnit");
    }

    public notifyEditDurationUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editDurationUnit", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditDurationUnitForAngular__update();
    }

    public setEditDurationUnit(val: string) {
        this._editDurationUnitSetExternally = true;
        this._editDurationUnit = val;
        this.notifyEditDurationUnitObservers();
    }

    setEditDurationUnitInternal(val: string) {
        this._editDurationUnit = val;
    }

    public getEditEvery(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editEvery;
    }

    private getEditEveryForAngular__CachedResult: string = undefined;
    public getEditEveryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryForAngular__CachedResult === undefined) {
            this.getEditEveryForAngular__CachedResult = null;
            this.getEditEveryForAngular__update();
        }
        return this.getEditEveryForAngular__CachedResult;
    }

    public getEditEveryForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryForAngular__update' + this.computeHash([]), () => this.getEditEveryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryForAngular__update' + this.computeHash([]), () => this.getEditEveryForAngular__update())
        )).then(__v => this.getEditEveryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditEvery(__regObsToDomainObj, __regObsToStateVar), "_editEvery");
    }

    public notifyEditEveryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editEvery", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditEveryForAngular__update();
    }

    public setEditEvery(val: string) {
        this._editEverySetExternally = true;
        this._editEvery = val;
        this.notifyEditEveryObservers();
    }

    setEditEveryInternal(val: string) {
        this._editEvery = val;
    }

    public getEditRepeatUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editRepeatUnit;
    }

    private getEditRepeatUnitForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitForAngular__CachedResult = null;
            this.getEditRepeatUnitForAngular__update();
        }
        return this.getEditRepeatUnitForAngular__CachedResult;
    }

    public getEditRepeatUnitForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitForAngular__update())
        )).then(__v => this.getEditRepeatUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditRepeatUnit(__regObsToDomainObj, __regObsToStateVar), "_editRepeatUnit");
    }

    public notifyEditRepeatUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editRepeatUnit", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditRepeatUnitForAngular__update();
    }

    public setEditRepeatUnit(val: string) {
        this._editRepeatUnitSetExternally = true;
        this._editRepeatUnit = val;
        this.notifyEditRepeatUnitObservers();
    }

    setEditRepeatUnitInternal(val: string) {
        this._editRepeatUnit = val;
    }

    public isEditApply(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._editApply;
    }

    private isEditApplyForAngular__CachedResult: boolean = undefined;
    public isEditApplyForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isEditApplyForAngular__CachedResult === undefined) {
            this.isEditApplyForAngular__CachedResult = null;
            this.isEditApplyForAngular__update();
        }
        return this.isEditApplyForAngular__CachedResult;
    }

    public isEditApplyForAngular__update(): void {
        
        Promise.resolve(this.isEditApplyForAngular(
            this.createDomainObserverRegisterFunction('isEditApplyForAngular__update' + this.computeHash([]), () => this.isEditApplyForAngular__update()),
            this.createStateVarObserverRegisterFunction('isEditApplyForAngular__update' + this.computeHash([]), () => this.isEditApplyForAngular__update())
        )).then(__v => this.isEditApplyForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isEditApplyForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isEditApply(__regObsToDomainObj, __regObsToStateVar), "_editApply");
    }

    public notifyEditApplyObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editApply", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.isEditApplyForAngular__update();
    }

    public setEditApply(val: boolean) {
        this._editApplySetExternally = true;
        this._editApply = val;
        this.notifyEditApplyObservers();
    }

    setEditApplyInternal(val: boolean) {
        this._editApply = val;
    }

    public getEditMessage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._editMessage;
    }

    private getEditMessageForAngular__CachedResult: string = undefined;
    public getEditMessageForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMessageForAngular__CachedResult === undefined) {
            this.getEditMessageForAngular__CachedResult = null;
            this.getEditMessageForAngular__update();
        }
        return this.getEditMessageForAngular__CachedResult;
    }

    public getEditMessageForAngular__update(): void {
        
        Promise.resolve(this.getEditMessageForAngular(
            this.createDomainObserverRegisterFunction('getEditMessageForAngular__update' + this.computeHash([]), () => this.getEditMessageForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMessageForAngular__update' + this.computeHash([]), () => this.getEditMessageForAngular__update())
        )).then(__v => this.getEditMessageForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMessageForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getEditMessage(__regObsToDomainObj, __regObsToStateVar), "_editMessage");
    }

    public notifyEditMessageObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_editMessage", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getEditMessageForAngular__update();
    }

    public setEditMessage(val: string) {
        this._editMessageSetExternally = true;
        this._editMessage = val;
        this.notifyEditMessageObservers();
    }

    setEditMessageInternal(val: string) {
        this._editMessage = val;
    }

    public getPeakStartEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._peakStartEntry;
    }

    private getPeakStartEntryForAngular__CachedResult: string = undefined;
    public getPeakStartEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartEntryForAngular__CachedResult === undefined) {
            this.getPeakStartEntryForAngular__CachedResult = null;
            this.getPeakStartEntryForAngular__update();
        }
        return this.getPeakStartEntryForAngular__CachedResult;
    }

    public getPeakStartEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartEntryForAngular__update())
        )).then(__v => this.getPeakStartEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPeakStartEntry(__regObsToDomainObj, __regObsToStateVar), "_peakStartEntry");
    }

    public notifyPeakStartEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_peakStartEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getPeakStartEntryForAngular__update();
    }

    public setPeakStartEntry(val: string) {
        this._peakStartEntrySetExternally = true;
        this._peakStartEntry = val;
        this.notifyPeakStartEntryObservers();
    }

    setPeakStartEntryInternal(val: string) {
        this._peakStartEntry = val;
    }

    public getPeakEndEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._peakEndEntry;
    }

    private getPeakEndEntryForAngular__CachedResult: string = undefined;
    public getPeakEndEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndEntryForAngular__CachedResult === undefined) {
            this.getPeakEndEntryForAngular__CachedResult = null;
            this.getPeakEndEntryForAngular__update();
        }
        return this.getPeakEndEntryForAngular__CachedResult;
    }

    public getPeakEndEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndEntryForAngular__update())
        )).then(__v => this.getPeakEndEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPeakEndEntry(__regObsToDomainObj, __regObsToStateVar), "_peakEndEntry");
    }

    public notifyPeakEndEntryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_peakEndEntry", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getPeakEndEntryForAngular__update();
    }

    public setPeakEndEntry(val: string) {
        this._peakEndEntrySetExternally = true;
        this._peakEndEntry = val;
        this.notifyPeakEndEntryObservers();
    }

    setPeakEndEntryInternal(val: string) {
        this._peakEndEntry = val;
    }

    public getPickedTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._pickedTime;
    }

    private getPickedTimeForAngular__CachedResult: string = undefined;
    public getPickedTimeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPickedTimeForAngular__CachedResult === undefined) {
            this.getPickedTimeForAngular__CachedResult = null;
            this.getPickedTimeForAngular__update();
        }
        return this.getPickedTimeForAngular__CachedResult;
    }

    public getPickedTimeForAngular__update(): void {
        
        Promise.resolve(this.getPickedTimeForAngular(
            this.createDomainObserverRegisterFunction('getPickedTimeForAngular__update' + this.computeHash([]), () => this.getPickedTimeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPickedTimeForAngular__update' + this.computeHash([]), () => this.getPickedTimeForAngular__update())
        )).then(__v => this.getPickedTimeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPickedTimeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPickedTime(__regObsToDomainObj, __regObsToStateVar), "_pickedTime");
    }

    public notifyPickedTimeObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_pickedTime", "gui.scheduling.SchedulingOverview" + this.uniqueIdentifier);
        this.getPickedTimeForAngular__update();
    }

    public setPickedTime(val: string) {
        this._pickedTimeSetExternally = true;
        this._pickedTime = val;
        this.notifyPickedTimeObservers();
    }

    setPickedTimeInternal(val: string) {
        this._pickedTime = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling Overview";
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

    public getNewScheduleHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New schedule";
        return val_$;
    }

    private getNewScheduleHeadingValueForAngular__CachedResult: string = undefined;
    public getNewScheduleHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleHeadingValueForAngular__CachedResult === undefined) {
            this.getNewScheduleHeadingValueForAngular__CachedResult = null;
            this.getNewScheduleHeadingValueForAngular__update();
        }
        return this.getNewScheduleHeadingValueForAngular__CachedResult;
    }

    public getNewScheduleHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleHeadingValueForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleHeadingValueForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingValueForAngular__update())
        )).then(__v => this.getNewScheduleHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewScheduleHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getNewScheduleHeadingSizeForAngular__CachedResult: string = undefined;
    public getNewScheduleHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleHeadingSizeForAngular__CachedResult === undefined) {
            this.getNewScheduleHeadingSizeForAngular__CachedResult = null;
            this.getNewScheduleHeadingSizeForAngular__update();
        }
        return this.getNewScheduleHeadingSizeForAngular__CachedResult;
    }

    public getNewScheduleHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleHeadingSizeForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleHeadingSizeForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingSizeForAngular__update())
        )).then(__v => this.getNewScheduleHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewScheduleHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getNewScheduleHeadingWeightForAngular__CachedResult: string = undefined;
    public getNewScheduleHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleHeadingWeightForAngular__CachedResult === undefined) {
            this.getNewScheduleHeadingWeightForAngular__CachedResult = null;
            this.getNewScheduleHeadingWeightForAngular__update();
        }
        return this.getNewScheduleHeadingWeightForAngular__CachedResult;
    }

    public getNewScheduleHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleHeadingWeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleHeadingWeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingWeightForAngular__update())
        )).then(__v => this.getNewScheduleHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewScheduleHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNewScheduleHeadingHeightForAngular__CachedResult: string = undefined;
    public getNewScheduleHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleHeadingHeightForAngular__CachedResult === undefined) {
            this.getNewScheduleHeadingHeightForAngular__CachedResult = null;
            this.getNewScheduleHeadingHeightForAngular__update();
        }
        return this.getNewScheduleHeadingHeightForAngular__CachedResult;
    }

    public getNewScheduleHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleHeadingHeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleHeadingHeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleHeadingHeightForAngular__update())
        )).then(__v => this.getNewScheduleHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getDescriptionInputLabelTextForAngular__CachedResult: string = undefined;
    public getDescriptionInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionInputLabelTextForAngular__CachedResult === undefined) {
            this.getDescriptionInputLabelTextForAngular__CachedResult = null;
            this.getDescriptionInputLabelTextForAngular__update();
        }
        return this.getDescriptionInputLabelTextForAngular__CachedResult;
    }

    public getDescriptionInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionInputLabelTextForAngular__update())
        )).then(__v => this.getDescriptionInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDescriptionEntry(__regObsToDomainObj, __regObsToStateVar), "_descriptionEntry");
        return val_$;
    }

    private getDescriptionInputEntryForAngular__CachedResult: string = undefined;
    public getDescriptionInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionInputEntryForAngular__CachedResult === undefined) {
            this.getDescriptionInputEntryForAngular__CachedResult = null;
            this.getDescriptionInputEntryForAngular__update();
        }
        return this.getDescriptionInputEntryForAngular__CachedResult;
    }

    public getDescriptionInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionInputEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionInputEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionInputEntryForAngular__update())
        )).then(__v => this.getDescriptionInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDescriptionInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDescriptionInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDescriptionInputEntry(conv_val_$);
        this.setDescriptionEntry(val_$);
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

    public getDateInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getDateInputLabelTextForAngular__CachedResult: string = undefined;
    public getDateInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateInputLabelTextForAngular__CachedResult === undefined) {
            this.getDateInputLabelTextForAngular__CachedResult = null;
            this.getDateInputLabelTextForAngular__update();
        }
        return this.getDateInputLabelTextForAngular__CachedResult;
    }

    public getDateInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDateInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDateInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDateInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDateInputLabelTextForAngular__update())
        )).then(__v => this.getDateInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getDateInputInputTypeForAngular__CachedResult: string = undefined;
    public getDateInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateInputInputTypeForAngular__CachedResult === undefined) {
            this.getDateInputInputTypeForAngular__CachedResult = null;
            this.getDateInputInputTypeForAngular__update();
        }
        return this.getDateInputInputTypeForAngular__CachedResult;
    }

    public getDateInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDateInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDateInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDateInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDateInputInputTypeForAngular__update())
        )).then(__v => this.getDateInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getDateInputWidthForAngular__CachedResult: string = undefined;
    public getDateInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateInputWidthForAngular__CachedResult === undefined) {
            this.getDateInputWidthForAngular__CachedResult = null;
            this.getDateInputWidthForAngular__update();
        }
        return this.getDateInputWidthForAngular__CachedResult;
    }

    public getDateInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getDateInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getDateInputWidthForAngular__update' + this.computeHash([]), () => this.getDateInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateInputWidthForAngular__update' + this.computeHash([]), () => this.getDateInputWidthForAngular__update())
        )).then(__v => this.getDateInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDateEntry(__regObsToDomainObj, __regObsToStateVar), "_dateEntry");
        return val_$;
    }

    private getDateInputEntryForAngular__CachedResult: string = undefined;
    public getDateInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateInputEntryForAngular__CachedResult === undefined) {
            this.getDateInputEntryForAngular__CachedResult = null;
            this.getDateInputEntryForAngular__update();
        }
        return this.getDateInputEntryForAngular__CachedResult;
    }

    public getDateInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDateInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDateInputEntryForAngular__update' + this.computeHash([]), () => this.getDateInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateInputEntryForAngular__update' + this.computeHash([]), () => this.getDateInputEntryForAngular__update())
        )).then(__v => this.getDateInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDateInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDateInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDateInputEntry(conv_val_$);
        this.setDateEntry(val_$);
    }

    public getMachineRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getMachineRowColGapForAngular__CachedResult: string = undefined;
    public getMachineRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowColGapForAngular__CachedResult === undefined) {
            this.getMachineRowColGapForAngular__CachedResult = null;
            this.getMachineRowColGapForAngular__update();
        }
        return this.getMachineRowColGapForAngular__CachedResult;
    }

    public getMachineRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getMachineRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getMachineRowColGapForAngular__update())
        )).then(__v => this.getMachineRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getMachineRowRowGapForAngular__CachedResult: string = undefined;
    public getMachineRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowRowGapForAngular__CachedResult === undefined) {
            this.getMachineRowRowGapForAngular__CachedResult = null;
            this.getMachineRowRowGapForAngular__update();
        }
        return this.getMachineRowRowGapForAngular__CachedResult;
    }

    public getMachineRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getMachineRowRowGapForAngular__update())
        )).then(__v => this.getMachineRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMachineRowWrapForAngular__CachedResult: string = undefined;
    public getMachineRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowWrapForAngular__CachedResult === undefined) {
            this.getMachineRowWrapForAngular__CachedResult = null;
            this.getMachineRowWrapForAngular__update();
        }
        return this.getMachineRowWrapForAngular__CachedResult;
    }

    public getMachineRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getMachineRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getMachineRowWrapForAngular__update())
        )).then(__v => this.getMachineRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineRowHeightForAngular__CachedResult: string = undefined;
    public getMachineRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowHeightForAngular__CachedResult === undefined) {
            this.getMachineRowHeightForAngular__CachedResult = null;
            this.getMachineRowHeightForAngular__update();
        }
        return this.getMachineRowHeightForAngular__CachedResult;
    }

    public getMachineRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getMachineRowHeightForAngular__update())
        )).then(__v => this.getMachineRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getDurationInputLabelTextForAngular__CachedResult: string = undefined;
    public getDurationInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationInputLabelTextForAngular__CachedResult === undefined) {
            this.getDurationInputLabelTextForAngular__CachedResult = null;
            this.getDurationInputLabelTextForAngular__update();
        }
        return this.getDurationInputLabelTextForAngular__CachedResult;
    }

    public getDurationInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationInputLabelTextForAngular__update())
        )).then(__v => this.getDurationInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getDurationInputWidthForAngular__CachedResult: string = undefined;
    public getDurationInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationInputWidthForAngular__CachedResult === undefined) {
            this.getDurationInputWidthForAngular__CachedResult = null;
            this.getDurationInputWidthForAngular__update();
        }
        return this.getDurationInputWidthForAngular__CachedResult;
    }

    public getDurationInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationInputWidthForAngular__update' + this.computeHash([]), () => this.getDurationInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationInputWidthForAngular__update' + this.computeHash([]), () => this.getDurationInputWidthForAngular__update())
        )).then(__v => this.getDurationInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationEntry(__regObsToDomainObj, __regObsToStateVar), "_durationEntry");
        return val_$;
    }

    private getDurationInputEntryForAngular__CachedResult: string = undefined;
    public getDurationInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationInputEntryForAngular__CachedResult === undefined) {
            this.getDurationInputEntryForAngular__CachedResult = null;
            this.getDurationInputEntryForAngular__update();
        }
        return this.getDurationInputEntryForAngular__CachedResult;
    }

    public getDurationInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationInputEntryForAngular__update' + this.computeHash([]), () => this.getDurationInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationInputEntryForAngular__update' + this.computeHash([]), () => this.getDurationInputEntryForAngular__update())
        )).then(__v => this.getDurationInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationInputEntry(conv_val_$);
        this.setDurationEntry(val_$);
    }

    public getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getDurationUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration unit";
        return val_$;
    }

    private getDurationUnitInputLabelTextForAngular__CachedResult: string = undefined;
    public getDurationUnitInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitInputLabelTextForAngular__CachedResult === undefined) {
            this.getDurationUnitInputLabelTextForAngular__CachedResult = null;
            this.getDurationUnitInputLabelTextForAngular__update();
        }
        return this.getDurationUnitInputLabelTextForAngular__CachedResult;
    }

    public getDurationUnitInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputLabelTextForAngular__update())
        )).then(__v => this.getDurationUnitInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationUnitInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getDurationUnitInputWidthForAngular__CachedResult: string = undefined;
    public getDurationUnitInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitInputWidthForAngular__CachedResult === undefined) {
            this.getDurationUnitInputWidthForAngular__CachedResult = null;
            this.getDurationUnitInputWidthForAngular__update();
        }
        return this.getDurationUnitInputWidthForAngular__CachedResult;
    }

    public getDurationUnitInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputWidthForAngular__update())
        )).then(__v => this.getDurationUnitInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDurationUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getDurationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getDurationUnitInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getDurationUnitInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitInputOptionsForAngular__CachedResult === undefined) {
            this.getDurationUnitInputOptionsForAngular__CachedResult = null;
            this.getDurationUnitInputOptionsForAngular__update();
        }
        return this.getDurationUnitInputOptionsForAngular__CachedResult;
    }

    public getDurationUnitInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputOptionsForAngular__update())
        )).then(__v => this.getDurationUnitInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDurationUnitInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDurationUnitInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDurationUnitInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnitEntry(__regObsToDomainObj, __regObsToStateVar), "_durationUnitEntry");
        return val_$;
    }

    private getDurationUnitInputEntryForAngular__CachedResult: string = undefined;
    public getDurationUnitInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitInputEntryForAngular__CachedResult === undefined) {
            this.getDurationUnitInputEntryForAngular__CachedResult = null;
            this.getDurationUnitInputEntryForAngular__update();
        }
        return this.getDurationUnitInputEntryForAngular__CachedResult;
    }

    public getDurationUnitInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitInputEntryForAngular__update())
        )).then(__v => this.getDurationUnitInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationUnitInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationUnitInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationUnitInputEntry(conv_val_$);
        this.setDurationUnitEntry(val_$);
    }

    public getEveryInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Repeat every";
        return val_$;
    }

    private getEveryInputLabelTextForAngular__CachedResult: string = undefined;
    public getEveryInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEveryInputLabelTextForAngular__CachedResult === undefined) {
            this.getEveryInputLabelTextForAngular__CachedResult = null;
            this.getEveryInputLabelTextForAngular__update();
        }
        return this.getEveryInputLabelTextForAngular__CachedResult;
    }

    public getEveryInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEveryInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEveryInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEveryInputLabelTextForAngular__update())
        )).then(__v => this.getEveryInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEveryInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEveryInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEveryInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEveryInputWidthForAngular__CachedResult: string = undefined;
    public getEveryInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEveryInputWidthForAngular__CachedResult === undefined) {
            this.getEveryInputWidthForAngular__CachedResult = null;
            this.getEveryInputWidthForAngular__update();
        }
        return this.getEveryInputWidthForAngular__CachedResult;
    }

    public getEveryInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEveryInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEveryInputWidthForAngular__update' + this.computeHash([]), () => this.getEveryInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEveryInputWidthForAngular__update' + this.computeHash([]), () => this.getEveryInputWidthForAngular__update())
        )).then(__v => this.getEveryInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEveryInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEveryInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEveryInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEveryEntry(__regObsToDomainObj, __regObsToStateVar), "_everyEntry");
        return val_$;
    }

    private getEveryInputEntryForAngular__CachedResult: string = undefined;
    public getEveryInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEveryInputEntryForAngular__CachedResult === undefined) {
            this.getEveryInputEntryForAngular__CachedResult = null;
            this.getEveryInputEntryForAngular__update();
        }
        return this.getEveryInputEntryForAngular__CachedResult;
    }

    public getEveryInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEveryInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEveryInputEntryForAngular__update' + this.computeHash([]), () => this.getEveryInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEveryInputEntryForAngular__update' + this.computeHash([]), () => this.getEveryInputEntryForAngular__update())
        )).then(__v => this.getEveryInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEveryInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEveryInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEveryInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEveryInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEveryInputEntry(conv_val_$);
        this.setEveryEntry(val_$);
    }

    public getRepeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getRepeatUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval unit";
        return val_$;
    }

    private getRepeatUnitInputLabelTextForAngular__CachedResult: string = undefined;
    public getRepeatUnitInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitInputLabelTextForAngular__CachedResult === undefined) {
            this.getRepeatUnitInputLabelTextForAngular__CachedResult = null;
            this.getRepeatUnitInputLabelTextForAngular__update();
        }
        return this.getRepeatUnitInputLabelTextForAngular__CachedResult;
    }

    public getRepeatUnitInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputLabelTextForAngular__update())
        )).then(__v => this.getRepeatUnitInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatUnitInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRepeatUnitInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRepeatUnitInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getRepeatUnitInputWidthForAngular__CachedResult: string = undefined;
    public getRepeatUnitInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitInputWidthForAngular__CachedResult === undefined) {
            this.getRepeatUnitInputWidthForAngular__CachedResult = null;
            this.getRepeatUnitInputWidthForAngular__update();
        }
        return this.getRepeatUnitInputWidthForAngular__CachedResult;
    }

    public getRepeatUnitInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputWidthForAngular__update())
        )).then(__v => this.getRepeatUnitInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatUnitInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRepeatUnitInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRepeatUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getRepeatUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getRepeatUnitInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getRepeatUnitInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitInputOptionsForAngular__CachedResult === undefined) {
            this.getRepeatUnitInputOptionsForAngular__CachedResult = null;
            this.getRepeatUnitInputOptionsForAngular__update();
        }
        return this.getRepeatUnitInputOptionsForAngular__CachedResult;
    }

    public getRepeatUnitInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputOptionsForAngular__update())
        )).then(__v => this.getRepeatUnitInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getRepeatUnitInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getRepeatUnitInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRepeatUnitInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRepeatUnitEntry(__regObsToDomainObj, __regObsToStateVar), "_repeatUnitEntry");
        return val_$;
    }

    private getRepeatUnitInputEntryForAngular__CachedResult: string = undefined;
    public getRepeatUnitInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitInputEntryForAngular__CachedResult === undefined) {
            this.getRepeatUnitInputEntryForAngular__CachedResult = null;
            this.getRepeatUnitInputEntryForAngular__update();
        }
        return this.getRepeatUnitInputEntryForAngular__CachedResult;
    }

    public getRepeatUnitInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getRepeatUnitInputEntryForAngular__update())
        )).then(__v => this.getRepeatUnitInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatUnitInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRepeatUnitInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertRepeatUnitInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setRepeatUnitInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertRepeatUnitInputEntry(conv_val_$);
        this.setRepeatUnitEntry(val_$);
    }

    public getLengthRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getLengthRowColGapForAngular__CachedResult: string = undefined;
    public getLengthRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLengthRowColGapForAngular__CachedResult === undefined) {
            this.getLengthRowColGapForAngular__CachedResult = null;
            this.getLengthRowColGapForAngular__update();
        }
        return this.getLengthRowColGapForAngular__CachedResult;
    }

    public getLengthRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getLengthRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getLengthRowColGapForAngular__update' + this.computeHash([]), () => this.getLengthRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLengthRowColGapForAngular__update' + this.computeHash([]), () => this.getLengthRowColGapForAngular__update())
        )).then(__v => this.getLengthRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLengthRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLengthRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLengthRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getLengthRowRowGapForAngular__CachedResult: string = undefined;
    public getLengthRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLengthRowRowGapForAngular__CachedResult === undefined) {
            this.getLengthRowRowGapForAngular__CachedResult = null;
            this.getLengthRowRowGapForAngular__update();
        }
        return this.getLengthRowRowGapForAngular__CachedResult;
    }

    public getLengthRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getLengthRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getLengthRowRowGapForAngular__update' + this.computeHash([]), () => this.getLengthRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLengthRowRowGapForAngular__update' + this.computeHash([]), () => this.getLengthRowRowGapForAngular__update())
        )).then(__v => this.getLengthRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLengthRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLengthRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLengthRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getLengthRowWrapForAngular__CachedResult: string = undefined;
    public getLengthRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLengthRowWrapForAngular__CachedResult === undefined) {
            this.getLengthRowWrapForAngular__CachedResult = null;
            this.getLengthRowWrapForAngular__update();
        }
        return this.getLengthRowWrapForAngular__CachedResult;
    }

    public getLengthRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getLengthRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getLengthRowWrapForAngular__update' + this.computeHash([]), () => this.getLengthRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLengthRowWrapForAngular__update' + this.computeHash([]), () => this.getLengthRowWrapForAngular__update())
        )).then(__v => this.getLengthRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLengthRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLengthRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLengthRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLengthRowHeightForAngular__CachedResult: string = undefined;
    public getLengthRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLengthRowHeightForAngular__CachedResult === undefined) {
            this.getLengthRowHeightForAngular__CachedResult = null;
            this.getLengthRowHeightForAngular__update();
        }
        return this.getLengthRowHeightForAngular__CachedResult;
    }

    public getLengthRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getLengthRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getLengthRowHeightForAngular__update' + this.computeHash([]), () => this.getLengthRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLengthRowHeightForAngular__update' + this.computeHash([]), () => this.getLengthRowHeightForAngular__update())
        )).then(__v => this.getLengthRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLengthRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLengthRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async createSchedule(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCreateButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Create schedule";
        return val_$;
    }

    private getCreateButtonLabelForAngular__CachedResult: string = undefined;
    public getCreateButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCreateButtonLabelForAngular__CachedResult === undefined) {
            this.getCreateButtonLabelForAngular__CachedResult = null;
            this.getCreateButtonLabelForAngular__update();
        }
        return this.getCreateButtonLabelForAngular__CachedResult;
    }

    public getCreateButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCreateButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCreateButtonLabelForAngular__update' + this.computeHash([]), () => this.getCreateButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCreateButtonLabelForAngular__update' + this.computeHash([]), () => this.getCreateButtonLabelForAngular__update())
        )).then(__v => this.getCreateButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCreateButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCreateButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async createButtonLeftClick(event_$: void) {
        if (await this.createSchedule() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.createSchedule()));
        }
    }

    public async getProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getProblemTextValue(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = problemLine;
        return val_$;
    }

    private getProblemTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextValueForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextValueForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextValueForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextValueForAngular__update(problemLine);
        }
        return this.getProblemTextValueForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextValueForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextValueForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextValueForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextValueForAngular__update(problemLine))
        )).then(__v => this.getProblemTextValueForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextValueForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextValue(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextHeight(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProblemTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextHeightForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextHeightForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextHeightForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextHeightForAngular__update(problemLine);
        }
        return this.getProblemTextHeightForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextHeightForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextHeightForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextHeightForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextHeightForAngular__update(problemLine))
        )).then(__v => this.getProblemTextHeightForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextHeightForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextHeight(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextWeight(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getProblemTextWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProblemTextWeightForAngular__ChangeDetection(problemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextWeightForAngular__CachedResult.get([problemLine]) === undefined) {
            this.getProblemTextWeightForAngular__CachedResult.set([problemLine], null);
            this.getProblemTextWeightForAngular__update(problemLine);
        }
        return this.getProblemTextWeightForAngular__CachedResult.get([problemLine]);
    }

    public getProblemTextWeightForAngular__update(problemLine: string): void {
        
        Promise.resolve(this.getProblemTextWeightForAngular(problemLine,
            this.createDomainObserverRegisterFunction('getProblemTextWeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextWeightForAngular__update(problemLine)),
            this.createStateVarObserverRegisterFunction('getProblemTextWeightForAngular__update' + this.computeHash([problemLine]), () => this.getProblemTextWeightForAngular__update(problemLine))
        )).then(__v => this.getProblemTextWeightForAngular__CachedResult.set([problemLine], __v === undefined ? null : __v));
    }

    /*private*/ getProblemTextWeightForAngular(problemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextWeight(problemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getProblemLines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getProblemListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getProblemListRowGapForAngular__CachedResult: string = undefined;
    public getProblemListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemListRowGapForAngular__CachedResult === undefined) {
            this.getProblemListRowGapForAngular__CachedResult = null;
            this.getProblemListRowGapForAngular__update();
        }
        return this.getProblemListRowGapForAngular__CachedResult;
    }

    public getProblemListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getProblemListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getProblemListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getProblemListRowGapForAngular__update())
        )).then(__v => this.getProblemListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProblemListHeightForAngular__CachedResult: string = undefined;
    public getProblemListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemListHeightForAngular__CachedResult === undefined) {
            this.getProblemListHeightForAngular__CachedResult = null;
            this.getProblemListHeightForAngular__update();
        }
        return this.getProblemListHeightForAngular__CachedResult;
    }

    public getProblemListHeightForAngular__update(): void {
        
        Promise.resolve(this.getProblemListHeightForAngular(
            this.createDomainObserverRegisterFunction('getProblemListHeightForAngular__update' + this.computeHash([]), () => this.getProblemListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemListHeightForAngular__update' + this.computeHash([]), () => this.getProblemListHeightForAngular__update())
        )).then(__v => this.getProblemListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewScheduleFormRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getNewScheduleFormRowGapForAngular__CachedResult: string = undefined;
    public getNewScheduleFormRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleFormRowGapForAngular__CachedResult === undefined) {
            this.getNewScheduleFormRowGapForAngular__CachedResult = null;
            this.getNewScheduleFormRowGapForAngular__update();
        }
        return this.getNewScheduleFormRowGapForAngular__CachedResult;
    }

    public getNewScheduleFormRowGapForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleFormRowGapForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleFormRowGapForAngular__update' + this.computeHash([]), () => this.getNewScheduleFormRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleFormRowGapForAngular__update' + this.computeHash([]), () => this.getNewScheduleFormRowGapForAngular__update())
        )).then(__v => this.getNewScheduleFormRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleFormRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleFormRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNewScheduleFormHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNewScheduleFormHeightForAngular__CachedResult: string = undefined;
    public getNewScheduleFormHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNewScheduleFormHeightForAngular__CachedResult === undefined) {
            this.getNewScheduleFormHeightForAngular__CachedResult = null;
            this.getNewScheduleFormHeightForAngular__update();
        }
        return this.getNewScheduleFormHeightForAngular__CachedResult;
    }

    public getNewScheduleFormHeightForAngular__update(): void {
        
        Promise.resolve(this.getNewScheduleFormHeightForAngular(
            this.createDomainObserverRegisterFunction('getNewScheduleFormHeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleFormHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNewScheduleFormHeightForAngular__update' + this.computeHash([]), () => this.getNewScheduleFormHeightForAngular__update())
        )).then(__v => this.getNewScheduleFormHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNewScheduleFormHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNewScheduleFormHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCsvFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public async getCsvText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getExportButtonFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getCsvFileName(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExportButtonFileNameForAngular__CachedResult: string = undefined;
    public getExportButtonFileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonFileNameForAngular__CachedResult === undefined) {
            this.getExportButtonFileNameForAngular__CachedResult = null;
            this.getExportButtonFileNameForAngular__update();
        }
        return this.getExportButtonFileNameForAngular__CachedResult;
    }

    public getExportButtonFileNameForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonFileNameForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonFileNameForAngular__update' + this.computeHash([]), () => this.getExportButtonFileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonFileNameForAngular__update' + this.computeHash([]), () => this.getExportButtonFileNameForAngular__update())
        )).then(__v => this.getExportButtonFileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonFileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonFileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getExportButtonContent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getCsvText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExportButtonContentForAngular__CachedResult: string = undefined;
    public getExportButtonContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonContentForAngular__CachedResult === undefined) {
            this.getExportButtonContentForAngular__CachedResult = null;
            this.getExportButtonContentForAngular__update();
        }
        return this.getExportButtonContentForAngular__CachedResult;
    }

    public getExportButtonContentForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonContentForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonContentForAngular__update' + this.computeHash([]), () => this.getExportButtonContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonContentForAngular__update' + this.computeHash([]), () => this.getExportButtonContentForAngular__update())
        )).then(__v => this.getExportButtonContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getExportButtonContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getExportButtonContent(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportButtonContentType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "text/csv";
        return val_$;
    }

    private getExportButtonContentTypeForAngular__CachedResult: string = undefined;
    public getExportButtonContentTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonContentTypeForAngular__CachedResult === undefined) {
            this.getExportButtonContentTypeForAngular__CachedResult = null;
            this.getExportButtonContentTypeForAngular__update();
        }
        return this.getExportButtonContentTypeForAngular__CachedResult;
    }

    public getExportButtonContentTypeForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonContentTypeForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonContentTypeForAngular__update' + this.computeHash([]), () => this.getExportButtonContentTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonContentTypeForAngular__update' + this.computeHash([]), () => this.getExportButtonContentTypeForAngular__update())
        )).then(__v => this.getExportButtonContentTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonContentTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonContentType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Export schedules (CSV)";
        return val_$;
    }

    private getExportButtonLabelForAngular__CachedResult: string = undefined;
    public getExportButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonLabelForAngular__CachedResult === undefined) {
            this.getExportButtonLabelForAngular__CachedResult = null;
            this.getExportButtonLabelForAngular__update();
        }
        return this.getExportButtonLabelForAngular__CachedResult;
    }

    public getExportButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonLabelForAngular__update' + this.computeHash([]), () => this.getExportButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonLabelForAngular__update' + this.computeHash([]), () => this.getExportButtonLabelForAngular__update())
        )).then(__v => this.getExportButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getExportRowColGapForAngular__CachedResult: string = undefined;
    public getExportRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportRowColGapForAngular__CachedResult === undefined) {
            this.getExportRowColGapForAngular__CachedResult = null;
            this.getExportRowColGapForAngular__update();
        }
        return this.getExportRowColGapForAngular__CachedResult;
    }

    public getExportRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getExportRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getExportRowColGapForAngular__update' + this.computeHash([]), () => this.getExportRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportRowColGapForAngular__update' + this.computeHash([]), () => this.getExportRowColGapForAngular__update())
        )).then(__v => this.getExportRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getExportRowHeightForAngular__CachedResult: string = undefined;
    public getExportRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportRowHeightForAngular__CachedResult === undefined) {
            this.getExportRowHeightForAngular__CachedResult = null;
            this.getExportRowHeightForAngular__update();
        }
        return this.getExportRowHeightForAngular__CachedResult;
    }

    public getExportRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getExportRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getExportRowHeightForAngular__update' + this.computeHash([]), () => this.getExportRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportRowHeightForAngular__update' + this.computeHash([]), () => this.getExportRowHeightForAngular__update())
        )).then(__v => this.getExportRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMonthTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getMonthTitle(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMonthTitleTextValueForAngular__CachedResult: string = undefined;
    public getMonthTitleTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleTextValueForAngular__CachedResult === undefined) {
            this.getMonthTitleTextValueForAngular__CachedResult = null;
            this.getMonthTitleTextValueForAngular__update();
        }
        return this.getMonthTitleTextValueForAngular__CachedResult;
    }

    public getMonthTitleTextValueForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleTextValueForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleTextValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleTextValueForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextValueForAngular__update())
        )).then(__v => this.getMonthTitleTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitleTextSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.4rem";
        return val_$;
    }

    private getMonthTitleTextSizeForAngular__CachedResult: string = undefined;
    public getMonthTitleTextSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleTextSizeForAngular__CachedResult === undefined) {
            this.getMonthTitleTextSizeForAngular__CachedResult = null;
            this.getMonthTitleTextSizeForAngular__update();
        }
        return this.getMonthTitleTextSizeForAngular__CachedResult;
    }

    public getMonthTitleTextSizeForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleTextSizeForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleTextSizeForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleTextSizeForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextSizeForAngular__update())
        )).then(__v => this.getMonthTitleTextSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleTextSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleTextSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitleTextWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getMonthTitleTextWeightForAngular__CachedResult: string = undefined;
    public getMonthTitleTextWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleTextWeightForAngular__CachedResult === undefined) {
            this.getMonthTitleTextWeightForAngular__CachedResult = null;
            this.getMonthTitleTextWeightForAngular__update();
        }
        return this.getMonthTitleTextWeightForAngular__CachedResult;
    }

    public getMonthTitleTextWeightForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleTextWeightForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleTextWeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleTextWeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextWeightForAngular__update())
        )).then(__v => this.getMonthTitleTextWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleTextWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleTextWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthTitleTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonthTitleTextHeightForAngular__CachedResult: string = undefined;
    public getMonthTitleTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthTitleTextHeightForAngular__CachedResult === undefined) {
            this.getMonthTitleTextHeightForAngular__CachedResult = null;
            this.getMonthTitleTextHeightForAngular__update();
        }
        return this.getMonthTitleTextHeightForAngular__CachedResult;
    }

    public getMonthTitleTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonthTitleTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonthTitleTextHeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthTitleTextHeightForAngular__update' + this.computeHash([]), () => this.getMonthTitleTextHeightForAngular__update())
        )).then(__v => this.getMonthTitleTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthTitleTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthTitleTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public showPrevious(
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
        if (this.showPrevious() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showPrevious());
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

    public showNext(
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
        if (this.showNext() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showNext());
        }
    }

    public getMonthNavigationColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getMonthNavigationColGapForAngular__CachedResult: string = undefined;
    public getMonthNavigationColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthNavigationColGapForAngular__CachedResult === undefined) {
            this.getMonthNavigationColGapForAngular__CachedResult = null;
            this.getMonthNavigationColGapForAngular__update();
        }
        return this.getMonthNavigationColGapForAngular__CachedResult;
    }

    public getMonthNavigationColGapForAngular__update(): void {
        
        Promise.resolve(this.getMonthNavigationColGapForAngular(
            this.createDomainObserverRegisterFunction('getMonthNavigationColGapForAngular__update' + this.computeHash([]), () => this.getMonthNavigationColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthNavigationColGapForAngular__update' + this.computeHash([]), () => this.getMonthNavigationColGapForAngular__update())
        )).then(__v => this.getMonthNavigationColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthNavigationColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthNavigationColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonthNavigationHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMonthNavigationHeightForAngular__CachedResult: string = undefined;
    public getMonthNavigationHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonthNavigationHeightForAngular__CachedResult === undefined) {
            this.getMonthNavigationHeightForAngular__CachedResult = null;
            this.getMonthNavigationHeightForAngular__update();
        }
        return this.getMonthNavigationHeightForAngular__CachedResult;
    }

    public getMonthNavigationHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonthNavigationHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonthNavigationHeightForAngular__update' + this.computeHash([]), () => this.getMonthNavigationHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonthNavigationHeightForAngular__update' + this.computeHash([]), () => this.getMonthNavigationHeightForAngular__update())
        )).then(__v => this.getMonthNavigationHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonthNavigationHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonthNavigationHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return null;
    }

    public getWeekdayCellValue(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = weekdayText;
        return val_$;
    }

    private getWeekdayCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getWeekdayCellValueForAngular__ChangeDetection(weekdayText: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayCellValueForAngular__CachedResult.get([weekdayText]) === undefined) {
            this.getWeekdayCellValueForAngular__CachedResult.set([weekdayText], null);
            this.getWeekdayCellValueForAngular__update(weekdayText);
        }
        return this.getWeekdayCellValueForAngular__CachedResult.get([weekdayText]);
    }

    public getWeekdayCellValueForAngular__update(weekdayText: string): void {
        
        Promise.resolve(this.getWeekdayCellValueForAngular(weekdayText,
            this.createDomainObserverRegisterFunction('getWeekdayCellValueForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellValueForAngular__update(weekdayText)),
            this.createStateVarObserverRegisterFunction('getWeekdayCellValueForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellValueForAngular__update(weekdayText))
        )).then(__v => this.getWeekdayCellValueForAngular__CachedResult.set([weekdayText], __v === undefined ? null : __v));
    }

    /*private*/ getWeekdayCellValueForAngular(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayCellValue(weekdayText, __regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayCellWeight(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getWeekdayCellWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getWeekdayCellWeightForAngular__ChangeDetection(weekdayText: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayCellWeightForAngular__CachedResult.get([weekdayText]) === undefined) {
            this.getWeekdayCellWeightForAngular__CachedResult.set([weekdayText], null);
            this.getWeekdayCellWeightForAngular__update(weekdayText);
        }
        return this.getWeekdayCellWeightForAngular__CachedResult.get([weekdayText]);
    }

    public getWeekdayCellWeightForAngular__update(weekdayText: string): void {
        
        Promise.resolve(this.getWeekdayCellWeightForAngular(weekdayText,
            this.createDomainObserverRegisterFunction('getWeekdayCellWeightForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellWeightForAngular__update(weekdayText)),
            this.createStateVarObserverRegisterFunction('getWeekdayCellWeightForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellWeightForAngular__update(weekdayText))
        )).then(__v => this.getWeekdayCellWeightForAngular__CachedResult.set([weekdayText], __v === undefined ? null : __v));
    }

    /*private*/ getWeekdayCellWeightForAngular(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayCellWeight(weekdayText, __regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayCellWidth(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14.28%";
        return val_$;
    }

    private getWeekdayCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getWeekdayCellWidthForAngular__ChangeDetection(weekdayText: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayCellWidthForAngular__CachedResult.get([weekdayText]) === undefined) {
            this.getWeekdayCellWidthForAngular__CachedResult.set([weekdayText], null);
            this.getWeekdayCellWidthForAngular__update(weekdayText);
        }
        return this.getWeekdayCellWidthForAngular__CachedResult.get([weekdayText]);
    }

    public getWeekdayCellWidthForAngular__update(weekdayText: string): void {
        
        Promise.resolve(this.getWeekdayCellWidthForAngular(weekdayText,
            this.createDomainObserverRegisterFunction('getWeekdayCellWidthForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellWidthForAngular__update(weekdayText)),
            this.createStateVarObserverRegisterFunction('getWeekdayCellWidthForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellWidthForAngular__update(weekdayText))
        )).then(__v => this.getWeekdayCellWidthForAngular__CachedResult.set([weekdayText], __v === undefined ? null : __v));
    }

    /*private*/ getWeekdayCellWidthForAngular(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayCellWidth(weekdayText, __regObsToDomainObj, __regObsToStateVar);
    }

    public getWeekdayCellHeight(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWeekdayCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getWeekdayCellHeightForAngular__ChangeDetection(weekdayText: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWeekdayCellHeightForAngular__CachedResult.get([weekdayText]) === undefined) {
            this.getWeekdayCellHeightForAngular__CachedResult.set([weekdayText], null);
            this.getWeekdayCellHeightForAngular__update(weekdayText);
        }
        return this.getWeekdayCellHeightForAngular__CachedResult.get([weekdayText]);
    }

    public getWeekdayCellHeightForAngular__update(weekdayText: string): void {
        
        Promise.resolve(this.getWeekdayCellHeightForAngular(weekdayText,
            this.createDomainObserverRegisterFunction('getWeekdayCellHeightForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellHeightForAngular__update(weekdayText)),
            this.createStateVarObserverRegisterFunction('getWeekdayCellHeightForAngular__update' + this.computeHash([weekdayText]), () => this.getWeekdayCellHeightForAngular__update(weekdayText))
        )).then(__v => this.getWeekdayCellHeightForAngular__CachedResult.set([weekdayText], __v === undefined ? null : __v));
    }

    /*private*/ getWeekdayCellHeightForAngular(weekdayText: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWeekdayCellHeight(weekdayText, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getWeekdays(__regObsToDomainObj, __regObsToStateVar)));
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

    public async getDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public async openOccurrence(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getShownDayDayText(gridDay: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = gridDay;
        return val_$;
    }

    private getShownDayDayTextForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getShownDayDayTextForAngular__ChangeDetection(gridDay: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownDayDayTextForAngular__CachedResult.get([gridDay]) === undefined) {
            this.getShownDayDayTextForAngular__CachedResult.set([gridDay], null);
            this.getShownDayDayTextForAngular__update(gridDay);
        }
        return this.getShownDayDayTextForAngular__CachedResult.get([gridDay]);
    }

    public getShownDayDayTextForAngular__update(gridDay: string): void {
        
        Promise.resolve(this.getShownDayDayTextForAngular(gridDay,
            this.createDomainObserverRegisterFunction('getShownDayDayTextForAngular__update' + this.computeHash([gridDay]), () => this.getShownDayDayTextForAngular__update(gridDay)),
            this.createStateVarObserverRegisterFunction('getShownDayDayTextForAngular__update' + this.computeHash([gridDay]), () => this.getShownDayDayTextForAngular__update(gridDay))
        )).then(__v => this.getShownDayDayTextForAngular__CachedResult.set([gridDay], __v === undefined ? null : __v));
    }

    /*private*/ getShownDayDayTextForAngular(gridDay: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShownDayDayText(gridDay, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getShownDaySchedules(gridDay: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        const val_$: Array<Schedule> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSchedules(__regObsToDomainObj, __regObsToStateVar), "_schedules")));
        return val_$;
    }

    private getShownDaySchedulesForAngular__CachedResult: ManyKeysMap<any, Array<Schedule>> = new ManyKeysMap()
    public getShownDaySchedulesForAngular__ChangeDetection(gridDay: string): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownDaySchedulesForAngular__CachedResult.get([gridDay]) === undefined) {
            this.getShownDaySchedulesForAngular__CachedResult.set([gridDay], null);
            this.getShownDaySchedulesForAngular__update(gridDay);
        }
        return this.getShownDaySchedulesForAngular__CachedResult.get([gridDay]);
    }

    public getShownDaySchedulesForAngular__update(gridDay: string): void {
        
        Promise.resolve(this.getShownDaySchedulesForAngular(gridDay,
            this.createDomainObserverRegisterFunction('getShownDaySchedulesForAngular__update' + this.computeHash([gridDay]), () => this.getShownDaySchedulesForAngular__update(gridDay)),
            this.createStateVarObserverRegisterFunction('getShownDaySchedulesForAngular__update' + this.computeHash([gridDay]), () => this.getShownDaySchedulesForAngular__update(gridDay))
        )).then(__v => this.getShownDaySchedulesForAngular__CachedResult.set([gridDay], __v === undefined ? null : __v));
    }

    /*private*/ async getShownDaySchedulesForAngular(gridDay: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getShownDaySchedules(gridDay, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public async shownDaySelected(event_$: string, gridDay: string) {
        if (await this.openOccurrence() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.openOccurrence()));
        }
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getDays(__regObsToDomainObj, __regObsToStateVar)));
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

    public getCalendarGridWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getCalendarGridWrapForAngular__CachedResult: string = undefined;
    public getCalendarGridWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarGridWrapForAngular__CachedResult === undefined) {
            this.getCalendarGridWrapForAngular__CachedResult = null;
            this.getCalendarGridWrapForAngular__update();
        }
        return this.getCalendarGridWrapForAngular__CachedResult;
    }

    public getCalendarGridWrapForAngular__update(): void {
        
        Promise.resolve(this.getCalendarGridWrapForAngular(
            this.createDomainObserverRegisterFunction('getCalendarGridWrapForAngular__update' + this.computeHash([]), () => this.getCalendarGridWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarGridWrapForAngular__update' + this.computeHash([]), () => this.getCalendarGridWrapForAngular__update())
        )).then(__v => this.getCalendarGridWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarGridWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarGridWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarGridHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCalendarGridHeightForAngular__CachedResult: string = undefined;
    public getCalendarGridHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarGridHeightForAngular__CachedResult === undefined) {
            this.getCalendarGridHeightForAngular__CachedResult = null;
            this.getCalendarGridHeightForAngular__update();
        }
        return this.getCalendarGridHeightForAngular__CachedResult;
    }

    public getCalendarGridHeightForAngular__update(): void {
        
        Promise.resolve(this.getCalendarGridHeightForAngular(
            this.createDomainObserverRegisterFunction('getCalendarGridHeightForAngular__update' + this.computeHash([]), () => this.getCalendarGridHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarGridHeightForAngular__update' + this.computeHash([]), () => this.getCalendarGridHeightForAngular__update())
        )).then(__v => this.getCalendarGridHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarGridHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarGridHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCalendarColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "72%";
        return val_$;
    }

    private getCalendarColumnWidthForAngular__CachedResult: string = undefined;
    public getCalendarColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCalendarColumnWidthForAngular__CachedResult === undefined) {
            this.getCalendarColumnWidthForAngular__CachedResult = null;
            this.getCalendarColumnWidthForAngular__update();
        }
        return this.getCalendarColumnWidthForAngular__CachedResult;
    }

    public getCalendarColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getCalendarColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getCalendarColumnWidthForAngular__update' + this.computeHash([]), () => this.getCalendarColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCalendarColumnWidthForAngular__update' + this.computeHash([]), () => this.getCalendarColumnWidthForAngular__update())
        )).then(__v => this.getCalendarColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCalendarColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCalendarColumnWidth(__regObsToDomainObj, __regObsToStateVar);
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

    public getConfirmedHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Next maintenance";
        return val_$;
    }

    private getConfirmedHeadingValueForAngular__CachedResult: string = undefined;
    public getConfirmedHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedHeadingValueForAngular__CachedResult === undefined) {
            this.getConfirmedHeadingValueForAngular__CachedResult = null;
            this.getConfirmedHeadingValueForAngular__update();
        }
        return this.getConfirmedHeadingValueForAngular__CachedResult;
    }

    public getConfirmedHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedHeadingValueForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedHeadingValueForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingValueForAngular__update())
        )).then(__v => this.getConfirmedHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.2rem";
        return val_$;
    }

    private getConfirmedHeadingSizeForAngular__CachedResult: string = undefined;
    public getConfirmedHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedHeadingSizeForAngular__CachedResult === undefined) {
            this.getConfirmedHeadingSizeForAngular__CachedResult = null;
            this.getConfirmedHeadingSizeForAngular__update();
        }
        return this.getConfirmedHeadingSizeForAngular__CachedResult;
    }

    public getConfirmedHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedHeadingSizeForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedHeadingSizeForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingSizeForAngular__update())
        )).then(__v => this.getConfirmedHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getConfirmedHeadingWeightForAngular__CachedResult: string = undefined;
    public getConfirmedHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedHeadingWeightForAngular__CachedResult === undefined) {
            this.getConfirmedHeadingWeightForAngular__CachedResult = null;
            this.getConfirmedHeadingWeightForAngular__update();
        }
        return this.getConfirmedHeadingWeightForAngular__CachedResult;
    }

    public getConfirmedHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedHeadingWeightForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedHeadingWeightForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingWeightForAngular__update())
        )).then(__v => this.getConfirmedHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getConfirmedHeadingHeightForAngular__CachedResult: string = undefined;
    public getConfirmedHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedHeadingHeightForAngular__CachedResult === undefined) {
            this.getConfirmedHeadingHeightForAngular__CachedResult = null;
            this.getConfirmedHeadingHeightForAngular__update();
        }
        return this.getConfirmedHeadingHeightForAngular__CachedResult;
    }

    public getConfirmedHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedHeadingHeightForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedHeadingHeightForAngular__update' + this.computeHash([]), () => this.getConfirmedHeadingHeightForAngular__update())
        )).then(__v => this.getConfirmedHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getConfirmedSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public confirmedText(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async openSchedule(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getConfirmedEntryLabel(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        if (false){
            return null;
        }
        const val_$: string = this.confirmedText(confirmedSchedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConfirmedEntryLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConfirmedEntryLabelForAngular__ChangeDetection(confirmedSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedEntryLabelForAngular__CachedResult.get([confirmedSchedule.getGemId()]) === undefined) {
            this.getConfirmedEntryLabelForAngular__CachedResult.set([confirmedSchedule.getGemId()], null);
            this.getConfirmedEntryLabelForAngular__update(confirmedSchedule);
        }
        return this.getConfirmedEntryLabelForAngular__CachedResult.get([confirmedSchedule.getGemId()]);
    }

    public getConfirmedEntryLabelForAngular__update(confirmedSchedule: Schedule): void {
        
        Promise.resolve(this.getConfirmedEntryLabelForAngular(confirmedSchedule,
            this.createDomainObserverRegisterFunction('getConfirmedEntryLabelForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryLabelForAngular__update(confirmedSchedule)),
            this.createStateVarObserverRegisterFunction('getConfirmedEntryLabelForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryLabelForAngular__update(confirmedSchedule))
        )).then(__v => this.getConfirmedEntryLabelForAngular__CachedResult.set([confirmedSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConfirmedEntryLabelForAngular(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        return this.getConfirmedEntryLabel(confirmedSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedEntryWidth(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getConfirmedEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConfirmedEntryWidthForAngular__ChangeDetection(confirmedSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedEntryWidthForAngular__CachedResult.get([confirmedSchedule.getGemId()]) === undefined) {
            this.getConfirmedEntryWidthForAngular__CachedResult.set([confirmedSchedule.getGemId()], null);
            this.getConfirmedEntryWidthForAngular__update(confirmedSchedule);
        }
        return this.getConfirmedEntryWidthForAngular__CachedResult.get([confirmedSchedule.getGemId()]);
    }

    public getConfirmedEntryWidthForAngular__update(confirmedSchedule: Schedule): void {
        
        Promise.resolve(this.getConfirmedEntryWidthForAngular(confirmedSchedule,
            this.createDomainObserverRegisterFunction('getConfirmedEntryWidthForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryWidthForAngular__update(confirmedSchedule)),
            this.createStateVarObserverRegisterFunction('getConfirmedEntryWidthForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryWidthForAngular__update(confirmedSchedule))
        )).then(__v => this.getConfirmedEntryWidthForAngular__CachedResult.set([confirmedSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConfirmedEntryWidthForAngular(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        return this.getConfirmedEntryWidth(confirmedSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedEntryMargin(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getConfirmedEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConfirmedEntryMarginForAngular__ChangeDetection(confirmedSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedEntryMarginForAngular__CachedResult.get([confirmedSchedule.getGemId()]) === undefined) {
            this.getConfirmedEntryMarginForAngular__CachedResult.set([confirmedSchedule.getGemId()], null);
            this.getConfirmedEntryMarginForAngular__update(confirmedSchedule);
        }
        return this.getConfirmedEntryMarginForAngular__CachedResult.get([confirmedSchedule.getGemId()]);
    }

    public getConfirmedEntryMarginForAngular__update(confirmedSchedule: Schedule): void {
        
        Promise.resolve(this.getConfirmedEntryMarginForAngular(confirmedSchedule,
            this.createDomainObserverRegisterFunction('getConfirmedEntryMarginForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryMarginForAngular__update(confirmedSchedule)),
            this.createStateVarObserverRegisterFunction('getConfirmedEntryMarginForAngular__update' + this.computeHash([confirmedSchedule]), () => this.getConfirmedEntryMarginForAngular__update(confirmedSchedule))
        )).then(__v => this.getConfirmedEntryMarginForAngular__CachedResult.set([confirmedSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConfirmedEntryMarginForAngular(confirmedSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(confirmedSchedule);
        return this.getConfirmedEntryMargin(confirmedSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async confirmedEntryLeftClick(event_$: void, confirmedSchedule: Schedule) {
        if (await this.openSchedule(confirmedSchedule) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.openSchedule(confirmedSchedule)));
        }
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getConfirmedSchedules(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<Schedule> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getConfirmedListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getConfirmedListRowGapForAngular__CachedResult: string = undefined;
    public getConfirmedListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedListRowGapForAngular__CachedResult === undefined) {
            this.getConfirmedListRowGapForAngular__CachedResult = null;
            this.getConfirmedListRowGapForAngular__update();
        }
        return this.getConfirmedListRowGapForAngular__CachedResult;
    }

    public getConfirmedListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getConfirmedListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getConfirmedListRowGapForAngular__update())
        )).then(__v => this.getConfirmedListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConfirmedListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getConfirmedListHeightForAngular__CachedResult: string = undefined;
    public getConfirmedListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfirmedListHeightForAngular__CachedResult === undefined) {
            this.getConfirmedListHeightForAngular__CachedResult = null;
            this.getConfirmedListHeightForAngular__update();
        }
        return this.getConfirmedListHeightForAngular__CachedResult;
    }

    public getConfirmedListHeightForAngular__update(): void {
        
        Promise.resolve(this.getConfirmedListHeightForAngular(
            this.createDomainObserverRegisterFunction('getConfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getConfirmedListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getConfirmedListHeightForAngular__update())
        )).then(__v => this.getConfirmedListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfirmedListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConfirmedListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time not confirmed";
        return val_$;
    }

    private getUnconfirmedHeadingValueForAngular__CachedResult: string = undefined;
    public getUnconfirmedHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedHeadingValueForAngular__CachedResult === undefined) {
            this.getUnconfirmedHeadingValueForAngular__CachedResult = null;
            this.getUnconfirmedHeadingValueForAngular__update();
        }
        return this.getUnconfirmedHeadingValueForAngular__CachedResult;
    }

    public getUnconfirmedHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedHeadingValueForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedHeadingValueForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingValueForAngular__update())
        )).then(__v => this.getUnconfirmedHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.2rem";
        return val_$;
    }

    private getUnconfirmedHeadingSizeForAngular__CachedResult: string = undefined;
    public getUnconfirmedHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedHeadingSizeForAngular__CachedResult === undefined) {
            this.getUnconfirmedHeadingSizeForAngular__CachedResult = null;
            this.getUnconfirmedHeadingSizeForAngular__update();
        }
        return this.getUnconfirmedHeadingSizeForAngular__CachedResult;
    }

    public getUnconfirmedHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedHeadingSizeForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedHeadingSizeForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingSizeForAngular__update())
        )).then(__v => this.getUnconfirmedHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getUnconfirmedHeadingWeightForAngular__CachedResult: string = undefined;
    public getUnconfirmedHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedHeadingWeightForAngular__CachedResult === undefined) {
            this.getUnconfirmedHeadingWeightForAngular__CachedResult = null;
            this.getUnconfirmedHeadingWeightForAngular__update();
        }
        return this.getUnconfirmedHeadingWeightForAngular__CachedResult;
    }

    public getUnconfirmedHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedHeadingWeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedHeadingWeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingWeightForAngular__update())
        )).then(__v => this.getUnconfirmedHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getUnconfirmedHeadingHeightForAngular__CachedResult: string = undefined;
    public getUnconfirmedHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedHeadingHeightForAngular__CachedResult === undefined) {
            this.getUnconfirmedHeadingHeightForAngular__CachedResult = null;
            this.getUnconfirmedHeadingHeightForAngular__update();
        }
        return this.getUnconfirmedHeadingHeightForAngular__CachedResult;
    }

    public getUnconfirmedHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedHeadingHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedHeadingHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedHeadingHeightForAngular__update())
        )).then(__v => this.getUnconfirmedHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getUnconfirmedSchedules(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public unconfirmedText(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getUnconfirmedEntryValue(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = this.unconfirmedText(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getUnconfirmedEntryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEntryValueForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEntryValueForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedEntryValueForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedEntryValueForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedEntryValueForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedEntryValueForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEntryValueForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEntryValueForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryValueForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEntryValueForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryValueForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedEntryValueForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEntryValueForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedEntryValue(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedEntryWidth(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "70%";
        return val_$;
    }

    private getUnconfirmedEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEntryWidthForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEntryWidthForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedEntryWidthForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedEntryWidthForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedEntryWidthForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedEntryWidthForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEntryWidthForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEntryWidthForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryWidthForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEntryWidthForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryWidthForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedEntryWidthForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEntryWidthForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedEntryWidth(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedEntryHeight(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getUnconfirmedEntryHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEntryHeightForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEntryHeightForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedEntryHeightForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedEntryHeightForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedEntryHeightForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedEntryHeightForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEntryHeightForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEntryHeightForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryHeightForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEntryHeightForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEntryHeightForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedEntryHeightForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEntryHeightForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedEntryHeight(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async editSchedule(val_$_$0: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getUnconfirmedEditLabel(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "Edit";
        return val_$;
    }

    private getUnconfirmedEditLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEditLabelForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEditLabelForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedEditLabelForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedEditLabelForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedEditLabelForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedEditLabelForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEditLabelForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEditLabelForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEditLabelForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEditLabelForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEditLabelForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedEditLabelForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEditLabelForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedEditLabel(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedEditMargin(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getUnconfirmedEditMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedEditMarginForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedEditMarginForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedEditMarginForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedEditMarginForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedEditMarginForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedEditMarginForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedEditMarginForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedEditMarginForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEditMarginForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedEditMarginForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedEditMarginForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedEditMarginForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedEditMarginForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedEditMargin(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async unconfirmedEditLeftClick(event_$: void, pendingSchedule: Schedule) {
        if (await this.editSchedule(pendingSchedule) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.editSchedule(pendingSchedule)));
        }
    }

    public getUnconfirmedRowColGap(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getUnconfirmedRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedRowColGapForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedRowColGapForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedRowColGapForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedRowColGapForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedRowColGapForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedRowColGapForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedRowColGapForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedRowColGapForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedRowColGapForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedRowColGapForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedRowColGapForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedRowColGapForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedRowColGapForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedRowColGap(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedRowHeight(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUnconfirmedRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getUnconfirmedRowHeightForAngular__ChangeDetection(pendingSchedule: Schedule): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedRowHeightForAngular__CachedResult.get([pendingSchedule.getGemId()]) === undefined) {
            this.getUnconfirmedRowHeightForAngular__CachedResult.set([pendingSchedule.getGemId()], null);
            this.getUnconfirmedRowHeightForAngular__update(pendingSchedule);
        }
        return this.getUnconfirmedRowHeightForAngular__CachedResult.get([pendingSchedule.getGemId()]);
    }

    public getUnconfirmedRowHeightForAngular__update(pendingSchedule: Schedule): void {
        
        Promise.resolve(this.getUnconfirmedRowHeightForAngular(pendingSchedule,
            this.createDomainObserverRegisterFunction('getUnconfirmedRowHeightForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedRowHeightForAngular__update(pendingSchedule)),
            this.createStateVarObserverRegisterFunction('getUnconfirmedRowHeightForAngular__update' + this.computeHash([pendingSchedule]), () => this.getUnconfirmedRowHeightForAngular__update(pendingSchedule))
        )).then(__v => this.getUnconfirmedRowHeightForAngular__CachedResult.set([pendingSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getUnconfirmedRowHeightForAngular(pendingSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(pendingSchedule);
        return this.getUnconfirmedRowHeight(pendingSchedule, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getUnconfirmedSchedules(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt5IterableForAngular__ChangeDetection(): Array<Schedule> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getUnconfirmedListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getUnconfirmedListRowGapForAngular__CachedResult: string = undefined;
    public getUnconfirmedListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedListRowGapForAngular__CachedResult === undefined) {
            this.getUnconfirmedListRowGapForAngular__CachedResult = null;
            this.getUnconfirmedListRowGapForAngular__update();
        }
        return this.getUnconfirmedListRowGapForAngular__CachedResult;
    }

    public getUnconfirmedListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedListRowGapForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListRowGapForAngular__update())
        )).then(__v => this.getUnconfirmedListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnconfirmedListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUnconfirmedListHeightForAngular__CachedResult: string = undefined;
    public getUnconfirmedListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnconfirmedListHeightForAngular__CachedResult === undefined) {
            this.getUnconfirmedListHeightForAngular__CachedResult = null;
            this.getUnconfirmedListHeightForAngular__update();
        }
        return this.getUnconfirmedListHeightForAngular__CachedResult;
    }

    public getUnconfirmedListHeightForAngular__update(): void {
        
        Promise.resolve(this.getUnconfirmedListHeightForAngular(
            this.createDomainObserverRegisterFunction('getUnconfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnconfirmedListHeightForAngular__update' + this.computeHash([]), () => this.getUnconfirmedListHeightForAngular__update())
        )).then(__v => this.getUnconfirmedListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnconfirmedListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnconfirmedListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24%";
        return val_$;
    }

    private getSideColumnWidthForAngular__CachedResult: string = undefined;
    public getSideColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSideColumnWidthForAngular__CachedResult === undefined) {
            this.getSideColumnWidthForAngular__CachedResult = null;
            this.getSideColumnWidthForAngular__update();
        }
        return this.getSideColumnWidthForAngular__CachedResult;
    }

    public getSideColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getSideColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getSideColumnWidthForAngular__update' + this.computeHash([]), () => this.getSideColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSideColumnWidthForAngular__update' + this.computeHash([]), () => this.getSideColumnWidthForAngular__update())
        )).then(__v => this.getSideColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSideColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSideColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSideColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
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

    public getScheduleMainColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getScheduleMainColGapForAngular__CachedResult: string = undefined;
    public getScheduleMainColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleMainColGapForAngular__CachedResult === undefined) {
            this.getScheduleMainColGapForAngular__CachedResult = null;
            this.getScheduleMainColGapForAngular__update();
        }
        return this.getScheduleMainColGapForAngular__CachedResult;
    }

    public getScheduleMainColGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleMainColGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleMainColGapForAngular__update' + this.computeHash([]), () => this.getScheduleMainColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleMainColGapForAngular__update' + this.computeHash([]), () => this.getScheduleMainColGapForAngular__update())
        )).then(__v => this.getScheduleMainColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleMainColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleMainColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleMainRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getScheduleMainRowGapForAngular__CachedResult: string = undefined;
    public getScheduleMainRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleMainRowGapForAngular__CachedResult === undefined) {
            this.getScheduleMainRowGapForAngular__CachedResult = null;
            this.getScheduleMainRowGapForAngular__update();
        }
        return this.getScheduleMainRowGapForAngular__CachedResult;
    }

    public getScheduleMainRowGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleMainRowGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleMainRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleMainRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleMainRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleMainRowGapForAngular__update())
        )).then(__v => this.getScheduleMainRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleMainRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleMainRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleMainWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getScheduleMainWrapForAngular__CachedResult: string = undefined;
    public getScheduleMainWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleMainWrapForAngular__CachedResult === undefined) {
            this.getScheduleMainWrapForAngular__CachedResult = null;
            this.getScheduleMainWrapForAngular__update();
        }
        return this.getScheduleMainWrapForAngular__CachedResult;
    }

    public getScheduleMainWrapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleMainWrapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleMainWrapForAngular__update' + this.computeHash([]), () => this.getScheduleMainWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleMainWrapForAngular__update' + this.computeHash([]), () => this.getScheduleMainWrapForAngular__update())
        )).then(__v => this.getScheduleMainWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleMainWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleMainWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleMainHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getScheduleMainHeightForAngular__CachedResult: string = undefined;
    public getScheduleMainHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleMainHeightForAngular__CachedResult === undefined) {
            this.getScheduleMainHeightForAngular__CachedResult = null;
            this.getScheduleMainHeightForAngular__update();
        }
        return this.getScheduleMainHeightForAngular__CachedResult;
    }

    public getScheduleMainHeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleMainHeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleMainHeightForAngular__update' + this.computeHash([]), () => this.getScheduleMainHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleMainHeightForAngular__update' + this.computeHash([]), () => this.getScheduleMainHeightForAngular__update())
        )).then(__v => this.getScheduleMainHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleMainHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleMainHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return null;
    }

    public getShownDetailsSchedule(chosenSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosenSchedule);
        if (false){
            return null;
        }
        const val_$: Schedule = chosenSchedule;
        return val_$;
    }

    private getShownDetailsScheduleForAngular__CachedResult: ManyKeysMap<any, Schedule> = new ManyKeysMap()
    public getShownDetailsScheduleForAngular__ChangeDetection(chosenSchedule: Schedule): Schedule {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownDetailsScheduleForAngular__CachedResult.get([chosenSchedule.getGemId()]) === undefined) {
            this.getShownDetailsScheduleForAngular__CachedResult.set([chosenSchedule.getGemId()], null);
            this.getShownDetailsScheduleForAngular__update(chosenSchedule);
        }
        return this.getShownDetailsScheduleForAngular__CachedResult.get([chosenSchedule.getGemId()]);
    }

    public getShownDetailsScheduleForAngular__update(chosenSchedule: Schedule): void {
        
        Promise.resolve(this.getShownDetailsScheduleForAngular(chosenSchedule,
            this.createDomainObserverRegisterFunction('getShownDetailsScheduleForAngular__update' + this.computeHash([chosenSchedule]), () => this.getShownDetailsScheduleForAngular__update(chosenSchedule)),
            this.createStateVarObserverRegisterFunction('getShownDetailsScheduleForAngular__update' + this.computeHash([chosenSchedule]), () => this.getShownDetailsScheduleForAngular__update(chosenSchedule))
        )).then(__v => this.getShownDetailsScheduleForAngular__CachedResult.set([chosenSchedule.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getShownDetailsScheduleForAngular(chosenSchedule: Schedule, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Schedule {
        __regObsToDomainObj(chosenSchedule);
        return __regObsToDomainObj(this.getShownDetailsSchedule(chosenSchedule, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt6IterableForAngular__CachedResult: Array<Schedule> = undefined;
    public getIt6IterableForAngular__ChangeDetection(): Array<Schedule> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt6IterableForAngular__CachedResult === undefined) {
            this.getIt6IterableForAngular__CachedResult = null;
            this.getIt6IterableForAngular__update();
        }
        return this.getIt6IterableForAngular__CachedResult;
    }

    public getIt6IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt6IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update())
        )).then(__v => this.getIt6IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt6IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Schedule>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt6Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getShownScheduleAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getShownScheduleAreaHeightForAngular__CachedResult: string = undefined;
    public getShownScheduleAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownScheduleAreaHeightForAngular__CachedResult === undefined) {
            this.getShownScheduleAreaHeightForAngular__CachedResult = null;
            this.getShownScheduleAreaHeightForAngular__update();
        }
        return this.getShownScheduleAreaHeightForAngular__CachedResult;
    }

    public getShownScheduleAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getShownScheduleAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getShownScheduleAreaHeightForAngular__update' + this.computeHash([]), () => this.getShownScheduleAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownScheduleAreaHeightForAngular__update' + this.computeHash([]), () => this.getShownScheduleAreaHeightForAngular__update())
        )).then(__v => this.getShownScheduleAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShownScheduleAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getShownScheduleAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDescriptionInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getEditDescriptionInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditDescriptionInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditDescriptionInputLabelTextForAngular__CachedResult = null;
            this.getEditDescriptionInputLabelTextForAngular__update();
        }
        return this.getEditDescriptionInputLabelTextForAngular__CachedResult;
    }

    public getEditDescriptionInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDescriptionInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDescriptionInputLabelTextForAngular__update())
        )).then(__v => this.getEditDescriptionInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDescriptionInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDescriptionInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditDescription(__regObsToDomainObj, __regObsToStateVar), "_editDescription");
        return val_$;
    }

    private getEditDescriptionInputEntryForAngular__CachedResult: string = undefined;
    public getEditDescriptionInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionInputEntryForAngular__CachedResult === undefined) {
            this.getEditDescriptionInputEntryForAngular__CachedResult = null;
            this.getEditDescriptionInputEntryForAngular__update();
        }
        return this.getEditDescriptionInputEntryForAngular__CachedResult;
    }

    public getEditDescriptionInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDescriptionInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDescriptionInputEntryForAngular__update())
        )).then(__v => this.getEditDescriptionInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDescriptionInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDescriptionInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDescriptionInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDescriptionInputEntry(conv_val_$);
        this.setEditDescription(val_$);
    }

    public getEditMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getEditMachineInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getEditMachineInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditMachineInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditMachineInputLabelTextForAngular__CachedResult = null;
            this.getEditMachineInputLabelTextForAngular__update();
        }
        return this.getEditMachineInputLabelTextForAngular__CachedResult;
    }

    public getEditMachineInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditMachineInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditMachineInputLabelTextForAngular__update())
        )).then(__v => this.getEditMachineInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditMachineInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getEditMachineInputWidthForAngular__CachedResult: string = undefined;
    public getEditMachineInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineInputWidthForAngular__CachedResult === undefined) {
            this.getEditMachineInputWidthForAngular__CachedResult = null;
            this.getEditMachineInputWidthForAngular__update();
        }
        return this.getEditMachineInputWidthForAngular__CachedResult;
    }

    public getEditMachineInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getEditMachineInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineInputWidthForAngular__update' + this.computeHash([]), () => this.getEditMachineInputWidthForAngular__update())
        )).then(__v => this.getEditMachineInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditMachineInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getEditMachineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditMachineInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditMachineInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineInputOptionsForAngular__CachedResult === undefined) {
            this.getEditMachineInputOptionsForAngular__CachedResult = null;
            this.getEditMachineInputOptionsForAngular__update();
        }
        return this.getEditMachineInputOptionsForAngular__CachedResult;
    }

    public getEditMachineInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditMachineInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditMachineInputOptionsForAngular__update())
        )).then(__v => this.getEditMachineInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditMachineInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditMachineInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditMachineInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditMachine(__regObsToDomainObj, __regObsToStateVar), "_editMachine");
        return val_$;
    }

    private getEditMachineInputEntryForAngular__CachedResult: string = undefined;
    public getEditMachineInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineInputEntryForAngular__CachedResult === undefined) {
            this.getEditMachineInputEntryForAngular__CachedResult = null;
            this.getEditMachineInputEntryForAngular__update();
        }
        return this.getEditMachineInputEntryForAngular__CachedResult;
    }

    public getEditMachineInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getEditMachineInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineInputEntryForAngular__update' + this.computeHash([]), () => this.getEditMachineInputEntryForAngular__update())
        )).then(__v => this.getEditMachineInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditMachineInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditMachineInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditMachineInputEntry(conv_val_$);
        this.setEditMachine(val_$);
    }

    public getEditDateInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getEditDateInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditDateInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditDateInputLabelTextForAngular__CachedResult = null;
            this.getEditDateInputLabelTextForAngular__update();
        }
        return this.getEditDateInputLabelTextForAngular__CachedResult;
    }

    public getEditDateInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDateInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDateInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDateInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDateInputLabelTextForAngular__update())
        )).then(__v => this.getEditDateInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getEditDateInputInputTypeForAngular__CachedResult: string = undefined;
    public getEditDateInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateInputInputTypeForAngular__CachedResult === undefined) {
            this.getEditDateInputInputTypeForAngular__CachedResult = null;
            this.getEditDateInputInputTypeForAngular__update();
        }
        return this.getEditDateInputInputTypeForAngular__CachedResult;
    }

    public getEditDateInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditDateInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditDateInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDateInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDateInputInputTypeForAngular__update())
        )).then(__v => this.getEditDateInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getEditDateInputWidthForAngular__CachedResult: string = undefined;
    public getEditDateInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateInputWidthForAngular__CachedResult === undefined) {
            this.getEditDateInputWidthForAngular__CachedResult = null;
            this.getEditDateInputWidthForAngular__update();
        }
        return this.getEditDateInputWidthForAngular__CachedResult;
    }

    public getEditDateInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDateInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDateInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDateInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDateInputWidthForAngular__update())
        )).then(__v => this.getEditDateInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditDate(__regObsToDomainObj, __regObsToStateVar), "_editDate");
        return val_$;
    }

    private getEditDateInputEntryForAngular__CachedResult: string = undefined;
    public getEditDateInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateInputEntryForAngular__CachedResult === undefined) {
            this.getEditDateInputEntryForAngular__CachedResult = null;
            this.getEditDateInputEntryForAngular__update();
        }
        return this.getEditDateInputEntryForAngular__CachedResult;
    }

    public getEditDateInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDateInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDateInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDateInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDateInputEntryForAngular__update())
        )).then(__v => this.getEditDateInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDateInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDateInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDateInputEntry(conv_val_$);
        this.setEditDate(val_$);
    }

    public getEditTimeInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time of day";
        return val_$;
    }

    private getEditTimeInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditTimeInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditTimeInputLabelTextForAngular__CachedResult = null;
            this.getEditTimeInputLabelTextForAngular__update();
        }
        return this.getEditTimeInputLabelTextForAngular__CachedResult;
    }

    public getEditTimeInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditTimeInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditTimeInputLabelTextForAngular__update())
        )).then(__v => this.getEditTimeInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getEditTimeInputInputTypeForAngular__CachedResult: string = undefined;
    public getEditTimeInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeInputInputTypeForAngular__CachedResult === undefined) {
            this.getEditTimeInputInputTypeForAngular__CachedResult = null;
            this.getEditTimeInputInputTypeForAngular__update();
        }
        return this.getEditTimeInputInputTypeForAngular__CachedResult;
    }

    public getEditTimeInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEditTimeInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEditTimeInputInputTypeForAngular__update())
        )).then(__v => this.getEditTimeInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditTimeInputWidthForAngular__CachedResult: string = undefined;
    public getEditTimeInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeInputWidthForAngular__CachedResult === undefined) {
            this.getEditTimeInputWidthForAngular__CachedResult = null;
            this.getEditTimeInputWidthForAngular__update();
        }
        return this.getEditTimeInputWidthForAngular__CachedResult;
    }

    public getEditTimeInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeInputWidthForAngular__update' + this.computeHash([]), () => this.getEditTimeInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeInputWidthForAngular__update' + this.computeHash([]), () => this.getEditTimeInputWidthForAngular__update())
        )).then(__v => this.getEditTimeInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditTime(__regObsToDomainObj, __regObsToStateVar), "_editTime");
        return val_$;
    }

    private getEditTimeInputEntryForAngular__CachedResult: string = undefined;
    public getEditTimeInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeInputEntryForAngular__CachedResult === undefined) {
            this.getEditTimeInputEntryForAngular__CachedResult = null;
            this.getEditTimeInputEntryForAngular__update();
        }
        return this.getEditTimeInputEntryForAngular__CachedResult;
    }

    public getEditTimeInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeInputEntryForAngular__update' + this.computeHash([]), () => this.getEditTimeInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeInputEntryForAngular__update' + this.computeHash([]), () => this.getEditTimeInputEntryForAngular__update())
        )).then(__v => this.getEditTimeInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditTimeInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditTimeInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditTimeInputEntry(conv_val_$);
        this.setEditTime(val_$);
    }

    public getEditMachineRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getEditMachineRowColGapForAngular__CachedResult: string = undefined;
    public getEditMachineRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineRowColGapForAngular__CachedResult === undefined) {
            this.getEditMachineRowColGapForAngular__CachedResult = null;
            this.getEditMachineRowColGapForAngular__update();
        }
        return this.getEditMachineRowColGapForAngular__CachedResult;
    }

    public getEditMachineRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineRowColGapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowColGapForAngular__update())
        )).then(__v => this.getEditMachineRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditMachineRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getEditMachineRowRowGapForAngular__CachedResult: string = undefined;
    public getEditMachineRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineRowRowGapForAngular__CachedResult === undefined) {
            this.getEditMachineRowRowGapForAngular__CachedResult = null;
            this.getEditMachineRowRowGapForAngular__update();
        }
        return this.getEditMachineRowRowGapForAngular__CachedResult;
    }

    public getEditMachineRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineRowRowGapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowRowGapForAngular__update())
        )).then(__v => this.getEditMachineRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditMachineRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditMachineRowWrapForAngular__CachedResult: string = undefined;
    public getEditMachineRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineRowWrapForAngular__CachedResult === undefined) {
            this.getEditMachineRowWrapForAngular__CachedResult = null;
            this.getEditMachineRowWrapForAngular__update();
        }
        return this.getEditMachineRowWrapForAngular__CachedResult;
    }

    public getEditMachineRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineRowWrapForAngular__update' + this.computeHash([]), () => this.getEditMachineRowWrapForAngular__update())
        )).then(__v => this.getEditMachineRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditMachineRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditMachineRowHeightForAngular__CachedResult: string = undefined;
    public getEditMachineRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineRowHeightForAngular__CachedResult === undefined) {
            this.getEditMachineRowHeightForAngular__CachedResult = null;
            this.getEditMachineRowHeightForAngular__update();
        }
        return this.getEditMachineRowHeightForAngular__CachedResult;
    }

    public getEditMachineRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getEditMachineRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineRowHeightForAngular__update' + this.computeHash([]), () => this.getEditMachineRowHeightForAngular__update())
        )).then(__v => this.getEditMachineRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getEditDurationInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditDurationInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditDurationInputLabelTextForAngular__CachedResult = null;
            this.getEditDurationInputLabelTextForAngular__update();
        }
        return this.getEditDurationInputLabelTextForAngular__CachedResult;
    }

    public getEditDurationInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationInputLabelTextForAngular__update())
        )).then(__v => this.getEditDurationInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditDurationInputWidthForAngular__CachedResult: string = undefined;
    public getEditDurationInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationInputWidthForAngular__CachedResult === undefined) {
            this.getEditDurationInputWidthForAngular__CachedResult = null;
            this.getEditDurationInputWidthForAngular__update();
        }
        return this.getEditDurationInputWidthForAngular__CachedResult;
    }

    public getEditDurationInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationInputWidthForAngular__update())
        )).then(__v => this.getEditDurationInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditDuration(__regObsToDomainObj, __regObsToStateVar), "_editDuration");
        return val_$;
    }

    private getEditDurationInputEntryForAngular__CachedResult: string = undefined;
    public getEditDurationInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationInputEntryForAngular__CachedResult === undefined) {
            this.getEditDurationInputEntryForAngular__CachedResult = null;
            this.getEditDurationInputEntryForAngular__update();
        }
        return this.getEditDurationInputEntryForAngular__CachedResult;
    }

    public getEditDurationInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationInputEntryForAngular__update())
        )).then(__v => this.getEditDurationInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDurationInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDurationInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDurationInputEntry(conv_val_$);
        this.setEditDuration(val_$);
    }

    public getEditDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getEditDurationUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration unit";
        return val_$;
    }

    private getEditDurationUnitInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditDurationUnitInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditDurationUnitInputLabelTextForAngular__CachedResult = null;
            this.getEditDurationUnitInputLabelTextForAngular__update();
        }
        return this.getEditDurationUnitInputLabelTextForAngular__CachedResult;
    }

    public getEditDurationUnitInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputLabelTextForAngular__update())
        )).then(__v => this.getEditDurationUnitInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationUnitInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditDurationUnitInputWidthForAngular__CachedResult: string = undefined;
    public getEditDurationUnitInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitInputWidthForAngular__CachedResult === undefined) {
            this.getEditDurationUnitInputWidthForAngular__CachedResult = null;
            this.getEditDurationUnitInputWidthForAngular__update();
        }
        return this.getEditDurationUnitInputWidthForAngular__CachedResult;
    }

    public getEditDurationUnitInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputWidthForAngular__update())
        )).then(__v => this.getEditDurationUnitInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditDurationUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getEditDurationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditDurationUnitInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditDurationUnitInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitInputOptionsForAngular__CachedResult === undefined) {
            this.getEditDurationUnitInputOptionsForAngular__CachedResult = null;
            this.getEditDurationUnitInputOptionsForAngular__update();
        }
        return this.getEditDurationUnitInputOptionsForAngular__CachedResult;
    }

    public getEditDurationUnitInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputOptionsForAngular__update())
        )).then(__v => this.getEditDurationUnitInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditDurationUnitInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditDurationUnitInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditDurationUnitInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_editDurationUnit");
        return val_$;
    }

    private getEditDurationUnitInputEntryForAngular__CachedResult: string = undefined;
    public getEditDurationUnitInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitInputEntryForAngular__CachedResult === undefined) {
            this.getEditDurationUnitInputEntryForAngular__CachedResult = null;
            this.getEditDurationUnitInputEntryForAngular__update();
        }
        return this.getEditDurationUnitInputEntryForAngular__CachedResult;
    }

    public getEditDurationUnitInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitInputEntryForAngular__update())
        )).then(__v => this.getEditDurationUnitInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDurationUnitInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDurationUnitInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDurationUnitInputEntry(conv_val_$);
        this.setEditDurationUnit(val_$);
    }

    public getEditEveryInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Repeat every";
        return val_$;
    }

    private getEditEveryInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditEveryInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditEveryInputLabelTextForAngular__CachedResult = null;
            this.getEditEveryInputLabelTextForAngular__update();
        }
        return this.getEditEveryInputLabelTextForAngular__CachedResult;
    }

    public getEditEveryInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditEveryInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditEveryInputLabelTextForAngular__update())
        )).then(__v => this.getEditEveryInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditEveryInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditEveryInputWidthForAngular__CachedResult: string = undefined;
    public getEditEveryInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryInputWidthForAngular__CachedResult === undefined) {
            this.getEditEveryInputWidthForAngular__CachedResult = null;
            this.getEditEveryInputWidthForAngular__update();
        }
        return this.getEditEveryInputWidthForAngular__CachedResult;
    }

    public getEditEveryInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryInputWidthForAngular__update' + this.computeHash([]), () => this.getEditEveryInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryInputWidthForAngular__update' + this.computeHash([]), () => this.getEditEveryInputWidthForAngular__update())
        )).then(__v => this.getEditEveryInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditEveryInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditEvery(__regObsToDomainObj, __regObsToStateVar), "_editEvery");
        return val_$;
    }

    private getEditEveryInputEntryForAngular__CachedResult: string = undefined;
    public getEditEveryInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryInputEntryForAngular__CachedResult === undefined) {
            this.getEditEveryInputEntryForAngular__CachedResult = null;
            this.getEditEveryInputEntryForAngular__update();
        }
        return this.getEditEveryInputEntryForAngular__CachedResult;
    }

    public getEditEveryInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryInputEntryForAngular__update' + this.computeHash([]), () => this.getEditEveryInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryInputEntryForAngular__update' + this.computeHash([]), () => this.getEditEveryInputEntryForAngular__update())
        )).then(__v => this.getEditEveryInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditEveryInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditEveryInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditEveryInputEntry(conv_val_$);
        this.setEditEvery(val_$);
    }

    public getEditRepeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Option> {
        return null;
    }

    public getEditRepeatUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval unit";
        return val_$;
    }

    private getEditRepeatUnitInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitInputLabelTextForAngular__CachedResult = null;
            this.getEditRepeatUnitInputLabelTextForAngular__update();
        }
        return this.getEditRepeatUnitInputLabelTextForAngular__CachedResult;
    }

    public getEditRepeatUnitInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputLabelTextForAngular__update())
        )).then(__v => this.getEditRepeatUnitInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditRepeatUnitInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditRepeatUnitInputWidthForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitInputWidthForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitInputWidthForAngular__CachedResult = null;
            this.getEditRepeatUnitInputWidthForAngular__update();
        }
        return this.getEditRepeatUnitInputWidthForAngular__CachedResult;
    }

    public getEditRepeatUnitInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitInputWidthForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputWidthForAngular__update())
        )).then(__v => this.getEditRepeatUnitInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditRepeatUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getEditRepeatUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditRepeatUnitInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditRepeatUnitInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitInputOptionsForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitInputOptionsForAngular__CachedResult = null;
            this.getEditRepeatUnitInputOptionsForAngular__update();
        }
        return this.getEditRepeatUnitInputOptionsForAngular__CachedResult;
    }

    public getEditRepeatUnitInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitInputOptionsForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputOptionsForAngular__update())
        )).then(__v => this.getEditRepeatUnitInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditRepeatUnitInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditRepeatUnitInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditRepeatUnitInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getEditRepeatUnit(__regObsToDomainObj, __regObsToStateVar), "_editRepeatUnit");
        return val_$;
    }

    private getEditRepeatUnitInputEntryForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitInputEntryForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitInputEntryForAngular__CachedResult = null;
            this.getEditRepeatUnitInputEntryForAngular__update();
        }
        return this.getEditRepeatUnitInputEntryForAngular__CachedResult;
    }

    public getEditRepeatUnitInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitInputEntryForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitInputEntryForAngular__update())
        )).then(__v => this.getEditRepeatUnitInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditRepeatUnitInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditRepeatUnitInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditRepeatUnitInputEntry(conv_val_$);
        this.setEditRepeatUnit(val_$);
    }

    public getEditLengthRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getEditLengthRowColGapForAngular__CachedResult: string = undefined;
    public getEditLengthRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditLengthRowColGapForAngular__CachedResult === undefined) {
            this.getEditLengthRowColGapForAngular__CachedResult = null;
            this.getEditLengthRowColGapForAngular__update();
        }
        return this.getEditLengthRowColGapForAngular__CachedResult;
    }

    public getEditLengthRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditLengthRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditLengthRowColGapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditLengthRowColGapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowColGapForAngular__update())
        )).then(__v => this.getEditLengthRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditLengthRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditLengthRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditLengthRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getEditLengthRowRowGapForAngular__CachedResult: string = undefined;
    public getEditLengthRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditLengthRowRowGapForAngular__CachedResult === undefined) {
            this.getEditLengthRowRowGapForAngular__CachedResult = null;
            this.getEditLengthRowRowGapForAngular__update();
        }
        return this.getEditLengthRowRowGapForAngular__CachedResult;
    }

    public getEditLengthRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditLengthRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditLengthRowRowGapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditLengthRowRowGapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowRowGapForAngular__update())
        )).then(__v => this.getEditLengthRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditLengthRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditLengthRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditLengthRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditLengthRowWrapForAngular__CachedResult: string = undefined;
    public getEditLengthRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditLengthRowWrapForAngular__CachedResult === undefined) {
            this.getEditLengthRowWrapForAngular__CachedResult = null;
            this.getEditLengthRowWrapForAngular__update();
        }
        return this.getEditLengthRowWrapForAngular__CachedResult;
    }

    public getEditLengthRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditLengthRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditLengthRowWrapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditLengthRowWrapForAngular__update' + this.computeHash([]), () => this.getEditLengthRowWrapForAngular__update())
        )).then(__v => this.getEditLengthRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditLengthRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditLengthRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditLengthRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditLengthRowHeightForAngular__CachedResult: string = undefined;
    public getEditLengthRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditLengthRowHeightForAngular__CachedResult === undefined) {
            this.getEditLengthRowHeightForAngular__CachedResult = null;
            this.getEditLengthRowHeightForAngular__update();
        }
        return this.getEditLengthRowHeightForAngular__CachedResult;
    }

    public getEditLengthRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditLengthRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditLengthRowHeightForAngular__update' + this.computeHash([]), () => this.getEditLengthRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditLengthRowHeightForAngular__update' + this.computeHash([]), () => this.getEditLengthRowHeightForAngular__update())
        )).then(__v => this.getEditLengthRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditLengthRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditLengthRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditApplyInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply to monitoring";
        return val_$;
    }

    private getEditApplyInputLabelTextForAngular__CachedResult: string = undefined;
    public getEditApplyInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditApplyInputLabelTextForAngular__CachedResult === undefined) {
            this.getEditApplyInputLabelTextForAngular__CachedResult = null;
            this.getEditApplyInputLabelTextForAngular__update();
        }
        return this.getEditApplyInputLabelTextForAngular__CachedResult;
    }

    public getEditApplyInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditApplyInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditApplyInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditApplyInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditApplyInputLabelTextForAngular__update' + this.computeHash([]), () => this.getEditApplyInputLabelTextForAngular__update())
        )).then(__v => this.getEditApplyInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditApplyInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditApplyInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditApplyInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isEditApply(__regObsToDomainObj, __regObsToStateVar), "_editApply");
        return val_$;
    }

    private getEditApplyInputCheckedForAngular__CachedResult: boolean = undefined;
    public getEditApplyInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditApplyInputCheckedForAngular__CachedResult === undefined) {
            this.getEditApplyInputCheckedForAngular__CachedResult = null;
            this.getEditApplyInputCheckedForAngular__update();
        }
        return this.getEditApplyInputCheckedForAngular__CachedResult;
    }

    public getEditApplyInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getEditApplyInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getEditApplyInputCheckedForAngular__update' + this.computeHash([]), () => this.getEditApplyInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditApplyInputCheckedForAngular__update' + this.computeHash([]), () => this.getEditApplyInputCheckedForAngular__update())
        )).then(__v => this.getEditApplyInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditApplyInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getEditApplyInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditApplyInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setEditApplyInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertEditApplyInputChecked(conv_val_$);
        this.setEditApply(val_$);
    }

    public getPeakHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Peak window and suggested slots";
        return val_$;
    }

    private getPeakHeadingValueForAngular__CachedResult: string = undefined;
    public getPeakHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakHeadingValueForAngular__CachedResult === undefined) {
            this.getPeakHeadingValueForAngular__CachedResult = null;
            this.getPeakHeadingValueForAngular__update();
        }
        return this.getPeakHeadingValueForAngular__CachedResult;
    }

    public getPeakHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getPeakHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getPeakHeadingValueForAngular__update' + this.computeHash([]), () => this.getPeakHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakHeadingValueForAngular__update' + this.computeHash([]), () => this.getPeakHeadingValueForAngular__update())
        )).then(__v => this.getPeakHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPeakHeadingWeightForAngular__CachedResult: string = undefined;
    public getPeakHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakHeadingWeightForAngular__CachedResult === undefined) {
            this.getPeakHeadingWeightForAngular__CachedResult = null;
            this.getPeakHeadingWeightForAngular__update();
        }
        return this.getPeakHeadingWeightForAngular__CachedResult;
    }

    public getPeakHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPeakHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPeakHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPeakHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPeakHeadingWeightForAngular__update())
        )).then(__v => this.getPeakHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPeakHeadingHeightForAngular__CachedResult: string = undefined;
    public getPeakHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakHeadingHeightForAngular__CachedResult === undefined) {
            this.getPeakHeadingHeightForAngular__CachedResult = null;
            this.getPeakHeadingHeightForAngular__update();
        }
        return this.getPeakHeadingHeightForAngular__CachedResult;
    }

    public getPeakHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPeakHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPeakHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPeakHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPeakHeadingHeightForAngular__update())
        )).then(__v => this.getPeakHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Peak window start";
        return val_$;
    }

    private getPeakStartInputLabelTextForAngular__CachedResult: string = undefined;
    public getPeakStartInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputLabelTextForAngular__CachedResult === undefined) {
            this.getPeakStartInputLabelTextForAngular__CachedResult = null;
            this.getPeakStartInputLabelTextForAngular__update();
        }
        return this.getPeakStartInputLabelTextForAngular__CachedResult;
    }

    public getPeakStartInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakStartInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakStartInputLabelTextForAngular__update())
        )).then(__v => this.getPeakStartInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getPeakStartInputInputTypeForAngular__CachedResult: string = undefined;
    public getPeakStartInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputInputTypeForAngular__CachedResult === undefined) {
            this.getPeakStartInputInputTypeForAngular__CachedResult = null;
            this.getPeakStartInputInputTypeForAngular__update();
        }
        return this.getPeakStartInputInputTypeForAngular__CachedResult;
    }

    public getPeakStartInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakStartInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakStartInputInputTypeForAngular__update())
        )).then(__v => this.getPeakStartInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getPeakStartInputWidthForAngular__CachedResult: string = undefined;
    public getPeakStartInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputWidthForAngular__CachedResult === undefined) {
            this.getPeakStartInputWidthForAngular__CachedResult = null;
            this.getPeakStartInputWidthForAngular__update();
        }
        return this.getPeakStartInputWidthForAngular__CachedResult;
    }

    public getPeakStartInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakStartInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakStartInputWidthForAngular__update())
        )).then(__v => this.getPeakStartInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakStartInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPeakStartEntry(__regObsToDomainObj, __regObsToStateVar), "_peakStartEntry");
        return val_$;
    }

    private getPeakStartInputEntryForAngular__CachedResult: string = undefined;
    public getPeakStartInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakStartInputEntryForAngular__CachedResult === undefined) {
            this.getPeakStartInputEntryForAngular__CachedResult = null;
            this.getPeakStartInputEntryForAngular__update();
        }
        return this.getPeakStartInputEntryForAngular__CachedResult;
    }

    public getPeakStartInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakStartInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakStartInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakStartInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakStartInputEntryForAngular__update())
        )).then(__v => this.getPeakStartInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakStartInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakStartInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPeakStartInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPeakStartInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPeakStartInputEntry(conv_val_$);
        this.setPeakStartEntry(val_$);
    }

    public getPeakEndInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Peak window end";
        return val_$;
    }

    private getPeakEndInputLabelTextForAngular__CachedResult: string = undefined;
    public getPeakEndInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputLabelTextForAngular__CachedResult === undefined) {
            this.getPeakEndInputLabelTextForAngular__CachedResult = null;
            this.getPeakEndInputLabelTextForAngular__update();
        }
        return this.getPeakEndInputLabelTextForAngular__CachedResult;
    }

    public getPeakEndInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakEndInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputLabelTextForAngular__update' + this.computeHash([]), () => this.getPeakEndInputLabelTextForAngular__update())
        )).then(__v => this.getPeakEndInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getPeakEndInputInputTypeForAngular__CachedResult: string = undefined;
    public getPeakEndInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputInputTypeForAngular__CachedResult === undefined) {
            this.getPeakEndInputInputTypeForAngular__CachedResult = null;
            this.getPeakEndInputInputTypeForAngular__update();
        }
        return this.getPeakEndInputInputTypeForAngular__CachedResult;
    }

    public getPeakEndInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakEndInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputInputTypeForAngular__update' + this.computeHash([]), () => this.getPeakEndInputInputTypeForAngular__update())
        )).then(__v => this.getPeakEndInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getPeakEndInputWidthForAngular__CachedResult: string = undefined;
    public getPeakEndInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputWidthForAngular__CachedResult === undefined) {
            this.getPeakEndInputWidthForAngular__CachedResult = null;
            this.getPeakEndInputWidthForAngular__update();
        }
        return this.getPeakEndInputWidthForAngular__CachedResult;
    }

    public getPeakEndInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakEndInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputWidthForAngular__update' + this.computeHash([]), () => this.getPeakEndInputWidthForAngular__update())
        )).then(__v => this.getPeakEndInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakEndInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPeakEndEntry(__regObsToDomainObj, __regObsToStateVar), "_peakEndEntry");
        return val_$;
    }

    private getPeakEndInputEntryForAngular__CachedResult: string = undefined;
    public getPeakEndInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakEndInputEntryForAngular__CachedResult === undefined) {
            this.getPeakEndInputEntryForAngular__CachedResult = null;
            this.getPeakEndInputEntryForAngular__update();
        }
        return this.getPeakEndInputEntryForAngular__CachedResult;
    }

    public getPeakEndInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getPeakEndInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getPeakEndInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakEndInputEntryForAngular__update' + this.computeHash([]), () => this.getPeakEndInputEntryForAngular__update())
        )).then(__v => this.getPeakEndInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakEndInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakEndInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertPeakEndInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setPeakEndInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertPeakEndInputEntry(conv_val_$);
        this.setPeakEndEntry(val_$);
    }

    public getPeakRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getPeakRowColGapForAngular__CachedResult: string = undefined;
    public getPeakRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowColGapForAngular__CachedResult === undefined) {
            this.getPeakRowColGapForAngular__CachedResult = null;
            this.getPeakRowColGapForAngular__update();
        }
        return this.getPeakRowColGapForAngular__CachedResult;
    }

    public getPeakRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowColGapForAngular__update' + this.computeHash([]), () => this.getPeakRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowColGapForAngular__update' + this.computeHash([]), () => this.getPeakRowColGapForAngular__update())
        )).then(__v => this.getPeakRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getPeakRowRowGapForAngular__CachedResult: string = undefined;
    public getPeakRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowRowGapForAngular__CachedResult === undefined) {
            this.getPeakRowRowGapForAngular__CachedResult = null;
            this.getPeakRowRowGapForAngular__update();
        }
        return this.getPeakRowRowGapForAngular__CachedResult;
    }

    public getPeakRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowRowGapForAngular__update' + this.computeHash([]), () => this.getPeakRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowRowGapForAngular__update' + this.computeHash([]), () => this.getPeakRowRowGapForAngular__update())
        )).then(__v => this.getPeakRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getPeakRowWrapForAngular__CachedResult: string = undefined;
    public getPeakRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowWrapForAngular__CachedResult === undefined) {
            this.getPeakRowWrapForAngular__CachedResult = null;
            this.getPeakRowWrapForAngular__update();
        }
        return this.getPeakRowWrapForAngular__CachedResult;
    }

    public getPeakRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowWrapForAngular__update' + this.computeHash([]), () => this.getPeakRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowWrapForAngular__update' + this.computeHash([]), () => this.getPeakRowWrapForAngular__update())
        )).then(__v => this.getPeakRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPeakRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPeakRowHeightForAngular__CachedResult: string = undefined;
    public getPeakRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPeakRowHeightForAngular__CachedResult === undefined) {
            this.getPeakRowHeightForAngular__CachedResult = null;
            this.getPeakRowHeightForAngular__update();
        }
        return this.getPeakRowHeightForAngular__CachedResult;
    }

    public getPeakRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getPeakRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getPeakRowHeightForAngular__update' + this.computeHash([]), () => this.getPeakRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPeakRowHeightForAngular__update' + this.computeHash([]), () => this.getPeakRowHeightForAngular__update())
        )).then(__v => this.getPeakRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPeakRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPeakRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getProfileChart(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return null;
    }

    public async getProfileChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        if (false){
            return null;
        }
        const val_$: GemLineChartData = await this.getProfileChart(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProfileChartDataForAngular__CachedResult: GemLineChartData = undefined;
    public getProfileChartDataForAngular__ChangeDetection(): GemLineChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartDataForAngular__CachedResult === undefined) {
            this.getProfileChartDataForAngular__CachedResult = null;
            this.getProfileChartDataForAngular__update();
        }
        return this.getProfileChartDataForAngular__CachedResult;
    }

    public getProfileChartDataForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartDataForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartDataForAngular__update' + this.computeHash([]), () => this.getProfileChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartDataForAngular__update' + this.computeHash([]), () => this.getProfileChartDataForAngular__update())
        )).then(__v => this.getProfileChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getProfileChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return await this.getProfileChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProfileChartEnableBackgroundColor(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getProfileChartEnableBackgroundColorForAngular__CachedResult: boolean = undefined;
    public getProfileChartEnableBackgroundColorForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartEnableBackgroundColorForAngular__CachedResult === undefined) {
            this.getProfileChartEnableBackgroundColorForAngular__CachedResult = null;
            this.getProfileChartEnableBackgroundColorForAngular__update();
        }
        return this.getProfileChartEnableBackgroundColorForAngular__CachedResult;
    }

    public getProfileChartEnableBackgroundColorForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartEnableBackgroundColorForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartEnableBackgroundColorForAngular__update' + this.computeHash([]), () => this.getProfileChartEnableBackgroundColorForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartEnableBackgroundColorForAngular__update' + this.computeHash([]), () => this.getProfileChartEnableBackgroundColorForAngular__update())
        )).then(__v => this.getProfileChartEnableBackgroundColorForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartEnableBackgroundColorForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getProfileChartEnableBackgroundColor(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProfileChartMaxValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 100;
        return val_$;
    }

    private getProfileChartMaxValueForAngular__CachedResult: number = undefined;
    public getProfileChartMaxValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartMaxValueForAngular__CachedResult === undefined) {
            this.getProfileChartMaxValueForAngular__CachedResult = null;
            this.getProfileChartMaxValueForAngular__update();
        }
        return this.getProfileChartMaxValueForAngular__CachedResult;
    }

    public getProfileChartMaxValueForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartMaxValueForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartMaxValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMaxValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartMaxValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMaxValueForAngular__update())
        )).then(__v => this.getProfileChartMaxValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartMaxValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getProfileChartMaxValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProfileChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getProfileChartMinValueForAngular__CachedResult: number = undefined;
    public getProfileChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProfileChartMinValueForAngular__CachedResult === undefined) {
            this.getProfileChartMinValueForAngular__CachedResult = null;
            this.getProfileChartMinValueForAngular__update();
        }
        return this.getProfileChartMinValueForAngular__CachedResult;
    }

    public getProfileChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getProfileChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getProfileChartMinValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProfileChartMinValueForAngular__update' + this.computeHash([]), () => this.getProfileChartMinValueForAngular__update())
        )).then(__v => this.getProfileChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProfileChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getProfileChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionNote(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSuggestionNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSuggestionNote(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSuggestionNoteValueForAngular__CachedResult: string = undefined;
    public getSuggestionNoteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionNoteValueForAngular__CachedResult === undefined) {
            this.getSuggestionNoteValueForAngular__CachedResult = null;
            this.getSuggestionNoteValueForAngular__update();
        }
        return this.getSuggestionNoteValueForAngular__CachedResult;
    }

    public getSuggestionNoteValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionNoteValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionNoteValueForAngular__update' + this.computeHash([]), () => this.getSuggestionNoteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionNoteValueForAngular__update' + this.computeHash([]), () => this.getSuggestionNoteValueForAngular__update())
        )).then(__v => this.getSuggestionNoteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionNoteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionNoteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionNoteHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSuggestionNoteHeightForAngular__CachedResult: string = undefined;
    public getSuggestionNoteHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionNoteHeightForAngular__CachedResult === undefined) {
            this.getSuggestionNoteHeightForAngular__CachedResult = null;
            this.getSuggestionNoteHeightForAngular__update();
        }
        return this.getSuggestionNoteHeightForAngular__CachedResult;
    }

    public getSuggestionNoteHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionNoteHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionNoteHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionNoteHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionNoteHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionNoteHeightForAngular__update())
        )).then(__v => this.getSuggestionNoteHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionNoteHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionNoteHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public suggestionLabel(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public pickSuggestion(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSuggestionButtonLabel(suggestion: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.suggestionLabel(suggestion, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSuggestionButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSuggestionButtonLabelForAngular__ChangeDetection(suggestion: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionButtonLabelForAngular__CachedResult.get([suggestion]) === undefined) {
            this.getSuggestionButtonLabelForAngular__CachedResult.set([suggestion], null);
            this.getSuggestionButtonLabelForAngular__update(suggestion);
        }
        return this.getSuggestionButtonLabelForAngular__CachedResult.get([suggestion]);
    }

    public getSuggestionButtonLabelForAngular__update(suggestion: string): void {
        
        Promise.resolve(this.getSuggestionButtonLabelForAngular(suggestion,
            this.createDomainObserverRegisterFunction('getSuggestionButtonLabelForAngular__update' + this.computeHash([suggestion]), () => this.getSuggestionButtonLabelForAngular__update(suggestion)),
            this.createStateVarObserverRegisterFunction('getSuggestionButtonLabelForAngular__update' + this.computeHash([suggestion]), () => this.getSuggestionButtonLabelForAngular__update(suggestion))
        )).then(__v => this.getSuggestionButtonLabelForAngular__CachedResult.set([suggestion], __v === undefined ? null : __v));
    }

    /*private*/ getSuggestionButtonLabelForAngular(suggestion: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionButtonLabel(suggestion, __regObsToDomainObj, __regObsToStateVar);
    }

    public suggestionButtonLeftClick(event_$: void, suggestion: string) {
        if (this.pickSuggestion(suggestion) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickSuggestion(suggestion));
        }
    }

    public async getIt8Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSuggestions(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt8IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt8IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt8IterableForAngular__CachedResult === undefined) {
            this.getIt8IterableForAngular__CachedResult = null;
            this.getIt8IterableForAngular__update();
        }
        return this.getIt8IterableForAngular__CachedResult;
    }

    public getIt8IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt8IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt8IterableForAngular__update' + this.computeHash([]), () => this.getIt8IterableForAngular__update())
        )).then(__v => this.getIt8IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt8IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt8Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSuggestionListColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSuggestionListColGapForAngular__CachedResult: string = undefined;
    public getSuggestionListColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionListColGapForAngular__CachedResult === undefined) {
            this.getSuggestionListColGapForAngular__CachedResult = null;
            this.getSuggestionListColGapForAngular__update();
        }
        return this.getSuggestionListColGapForAngular__CachedResult;
    }

    public getSuggestionListColGapForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionListColGapForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionListColGapForAngular__update' + this.computeHash([]), () => this.getSuggestionListColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionListColGapForAngular__update' + this.computeHash([]), () => this.getSuggestionListColGapForAngular__update())
        )).then(__v => this.getSuggestionListColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionListColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionListColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getSuggestionListRowGapForAngular__CachedResult: string = undefined;
    public getSuggestionListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionListRowGapForAngular__CachedResult === undefined) {
            this.getSuggestionListRowGapForAngular__CachedResult = null;
            this.getSuggestionListRowGapForAngular__update();
        }
        return this.getSuggestionListRowGapForAngular__CachedResult;
    }

    public getSuggestionListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionListRowGapForAngular__update' + this.computeHash([]), () => this.getSuggestionListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionListRowGapForAngular__update' + this.computeHash([]), () => this.getSuggestionListRowGapForAngular__update())
        )).then(__v => this.getSuggestionListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionListWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getSuggestionListWrapForAngular__CachedResult: string = undefined;
    public getSuggestionListWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionListWrapForAngular__CachedResult === undefined) {
            this.getSuggestionListWrapForAngular__CachedResult = null;
            this.getSuggestionListWrapForAngular__update();
        }
        return this.getSuggestionListWrapForAngular__CachedResult;
    }

    public getSuggestionListWrapForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionListWrapForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionListWrapForAngular__update' + this.computeHash([]), () => this.getSuggestionListWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionListWrapForAngular__update' + this.computeHash([]), () => this.getSuggestionListWrapForAngular__update())
        )).then(__v => this.getSuggestionListWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionListWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionListWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestionListHeightForAngular__CachedResult: string = undefined;
    public getSuggestionListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionListHeightForAngular__CachedResult === undefined) {
            this.getSuggestionListHeightForAngular__CachedResult = null;
            this.getSuggestionListHeightForAngular__update();
        }
        return this.getSuggestionListHeightForAngular__CachedResult;
    }

    public getSuggestionListHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionListHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionListHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionListHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionListHeightForAngular__update())
        )).then(__v => this.getSuggestionListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async saveEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSaveButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Save";
        return val_$;
    }

    private getSaveButtonLabelForAngular__CachedResult: string = undefined;
    public getSaveButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSaveButtonLabelForAngular__CachedResult === undefined) {
            this.getSaveButtonLabelForAngular__CachedResult = null;
            this.getSaveButtonLabelForAngular__update();
        }
        return this.getSaveButtonLabelForAngular__CachedResult;
    }

    public getSaveButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getSaveButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getSaveButtonLabelForAngular__update' + this.computeHash([]), () => this.getSaveButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSaveButtonLabelForAngular__update' + this.computeHash([]), () => this.getSaveButtonLabelForAngular__update())
        )).then(__v => this.getSaveButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSaveButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSaveButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async saveButtonLeftClick(event_$: void) {
        if (await this.saveEdit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.saveEdit()));
        }
    }

    public cancelEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCancelEditButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Cancel";
        return val_$;
    }

    private getCancelEditButtonLabelForAngular__CachedResult: string = undefined;
    public getCancelEditButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCancelEditButtonLabelForAngular__CachedResult === undefined) {
            this.getCancelEditButtonLabelForAngular__CachedResult = null;
            this.getCancelEditButtonLabelForAngular__update();
        }
        return this.getCancelEditButtonLabelForAngular__CachedResult;
    }

    public getCancelEditButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCancelEditButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCancelEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getCancelEditButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCancelEditButtonLabelForAngular__update' + this.computeHash([]), () => this.getCancelEditButtonLabelForAngular__update())
        )).then(__v => this.getCancelEditButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCancelEditButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCancelEditButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public cancelEditButtonLeftClick(event_$: void) {
        if (this.cancelEdit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.cancelEdit());
        }
    }

    public getEditActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditActionsColGapForAngular__CachedResult: string = undefined;
    public getEditActionsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditActionsColGapForAngular__CachedResult === undefined) {
            this.getEditActionsColGapForAngular__CachedResult = null;
            this.getEditActionsColGapForAngular__update();
        }
        return this.getEditActionsColGapForAngular__CachedResult;
    }

    public getEditActionsColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditActionsColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditActionsColGapForAngular__update' + this.computeHash([]), () => this.getEditActionsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditActionsColGapForAngular__update' + this.computeHash([]), () => this.getEditActionsColGapForAngular__update())
        )).then(__v => this.getEditActionsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditActionsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditActionsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditActionsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditActionsHeightForAngular__CachedResult: string = undefined;
    public getEditActionsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditActionsHeightForAngular__CachedResult === undefined) {
            this.getEditActionsHeightForAngular__CachedResult = null;
            this.getEditActionsHeightForAngular__update();
        }
        return this.getEditActionsHeightForAngular__CachedResult;
    }

    public getEditActionsHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditActionsHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditActionsHeightForAngular__update' + this.computeHash([]), () => this.getEditActionsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditActionsHeightForAngular__update' + this.computeHash([]), () => this.getEditActionsHeightForAngular__update())
        )).then(__v => this.getEditActionsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditActionsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditActionsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditFormRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditFormRowGapForAngular__CachedResult: string = undefined;
    public getEditFormRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditFormRowGapForAngular__CachedResult === undefined) {
            this.getEditFormRowGapForAngular__CachedResult = null;
            this.getEditFormRowGapForAngular__update();
        }
        return this.getEditFormRowGapForAngular__CachedResult;
    }

    public getEditFormRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditFormRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditFormRowGapForAngular__update' + this.computeHash([]), () => this.getEditFormRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditFormRowGapForAngular__update' + this.computeHash([]), () => this.getEditFormRowGapForAngular__update())
        )).then(__v => this.getEditFormRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditFormRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditFormRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditFormHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditFormHeightForAngular__CachedResult: string = undefined;
    public getEditFormHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditFormHeightForAngular__CachedResult === undefined) {
            this.getEditFormHeightForAngular__CachedResult = null;
            this.getEditFormHeightForAngular__update();
        }
        return this.getEditFormHeightForAngular__CachedResult;
    }

    public getEditFormHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditFormHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditFormHeightForAngular__update' + this.computeHash([]), () => this.getEditFormHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditFormHeightForAngular__update' + this.computeHash([]), () => this.getEditFormHeightForAngular__update())
        )).then(__v => this.getEditFormHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditFormHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditFormHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async startEdit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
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

    public async editButtonLeftClick(event_$: void) {
        if (await this.startEdit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startEdit()));
        }
    }

    public async deleteSelected(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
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
        if (await this.deleteSelected() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.deleteSelected()));
        }
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseDetailsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseDetailsButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseDetailsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseDetailsButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseDetailsButtonLabelForAngular__CachedResult = null;
            this.getCloseDetailsButtonLabelForAngular__update();
        }
        return this.getCloseDetailsButtonLabelForAngular__CachedResult;
    }

    public getCloseDetailsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseDetailsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseDetailsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseDetailsButtonLabelForAngular__update())
        )).then(__v => this.getCloseDetailsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseDetailsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseDetailsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeDetailsButtonLeftClick(event_$: void) {
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public getViewActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getViewActionsColGapForAngular__CachedResult: string = undefined;
    public getViewActionsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewActionsColGapForAngular__CachedResult === undefined) {
            this.getViewActionsColGapForAngular__CachedResult = null;
            this.getViewActionsColGapForAngular__update();
        }
        return this.getViewActionsColGapForAngular__CachedResult;
    }

    public getViewActionsColGapForAngular__update(): void {
        
        Promise.resolve(this.getViewActionsColGapForAngular(
            this.createDomainObserverRegisterFunction('getViewActionsColGapForAngular__update' + this.computeHash([]), () => this.getViewActionsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewActionsColGapForAngular__update' + this.computeHash([]), () => this.getViewActionsColGapForAngular__update())
        )).then(__v => this.getViewActionsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewActionsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewActionsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getViewActionsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getViewActionsHeightForAngular__CachedResult: string = undefined;
    public getViewActionsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewActionsHeightForAngular__CachedResult === undefined) {
            this.getViewActionsHeightForAngular__CachedResult = null;
            this.getViewActionsHeightForAngular__update();
        }
        return this.getViewActionsHeightForAngular__CachedResult;
    }

    public getViewActionsHeightForAngular__update(): void {
        
        Promise.resolve(this.getViewActionsHeightForAngular(
            this.createDomainObserverRegisterFunction('getViewActionsHeightForAngular__update' + this.computeHash([]), () => this.getViewActionsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewActionsHeightForAngular__update' + this.computeHash([]), () => this.getViewActionsHeightForAngular__update())
        )).then(__v => this.getViewActionsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewActionsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewActionsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard7Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isEditing(__regObsToDomainObj, __regObsToStateVar), "_editing");
    }

    private getGuard7ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard7ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard7ConditionForAngular__CachedResult === undefined) {
            this.getGuard7ConditionForAngular__CachedResult = null;
            this.getGuard7ConditionForAngular__update();
        }
        return this.getGuard7ConditionForAngular__CachedResult;
    }

    public getGuard7ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard7ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard7ConditionForAngular__update' + this.computeHash([]), () => this.getGuard7ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard7ConditionForAngular__update' + this.computeHash([]), () => this.getGuard7ConditionForAngular__update())
        )).then(__v => this.getGuard7ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard7ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard7Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeAreaRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getModeAreaRowGapForAngular__CachedResult: string = undefined;
    public getModeAreaRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeAreaRowGapForAngular__CachedResult === undefined) {
            this.getModeAreaRowGapForAngular__CachedResult = null;
            this.getModeAreaRowGapForAngular__update();
        }
        return this.getModeAreaRowGapForAngular__CachedResult;
    }

    public getModeAreaRowGapForAngular__update(): void {
        
        Promise.resolve(this.getModeAreaRowGapForAngular(
            this.createDomainObserverRegisterFunction('getModeAreaRowGapForAngular__update' + this.computeHash([]), () => this.getModeAreaRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeAreaRowGapForAngular__update' + this.computeHash([]), () => this.getModeAreaRowGapForAngular__update())
        )).then(__v => this.getModeAreaRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeAreaRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeAreaRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getModeAreaHeightForAngular__CachedResult: string = undefined;
    public getModeAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeAreaHeightForAngular__CachedResult === undefined) {
            this.getModeAreaHeightForAngular__CachedResult = null;
            this.getModeAreaHeightForAngular__update();
        }
        return this.getModeAreaHeightForAngular__CachedResult;
    }

    public getModeAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getModeAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getModeAreaHeightForAngular__update' + this.computeHash([]), () => this.getModeAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeAreaHeightForAngular__update' + this.computeHash([]), () => this.getModeAreaHeightForAngular__update())
        )).then(__v => this.getModeAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditProblemLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getEditProblemTextValue(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = editProblemLine;
        return val_$;
    }

    private getEditProblemTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getEditProblemTextValueForAngular__ChangeDetection(editProblemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditProblemTextValueForAngular__CachedResult.get([editProblemLine]) === undefined) {
            this.getEditProblemTextValueForAngular__CachedResult.set([editProblemLine], null);
            this.getEditProblemTextValueForAngular__update(editProblemLine);
        }
        return this.getEditProblemTextValueForAngular__CachedResult.get([editProblemLine]);
    }

    public getEditProblemTextValueForAngular__update(editProblemLine: string): void {
        
        Promise.resolve(this.getEditProblemTextValueForAngular(editProblemLine,
            this.createDomainObserverRegisterFunction('getEditProblemTextValueForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextValueForAngular__update(editProblemLine)),
            this.createStateVarObserverRegisterFunction('getEditProblemTextValueForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextValueForAngular__update(editProblemLine))
        )).then(__v => this.getEditProblemTextValueForAngular__CachedResult.set([editProblemLine], __v === undefined ? null : __v));
    }

    /*private*/ getEditProblemTextValueForAngular(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditProblemTextValue(editProblemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getEditProblemTextHeight(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEditProblemTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getEditProblemTextHeightForAngular__ChangeDetection(editProblemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditProblemTextHeightForAngular__CachedResult.get([editProblemLine]) === undefined) {
            this.getEditProblemTextHeightForAngular__CachedResult.set([editProblemLine], null);
            this.getEditProblemTextHeightForAngular__update(editProblemLine);
        }
        return this.getEditProblemTextHeightForAngular__CachedResult.get([editProblemLine]);
    }

    public getEditProblemTextHeightForAngular__update(editProblemLine: string): void {
        
        Promise.resolve(this.getEditProblemTextHeightForAngular(editProblemLine,
            this.createDomainObserverRegisterFunction('getEditProblemTextHeightForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextHeightForAngular__update(editProblemLine)),
            this.createStateVarObserverRegisterFunction('getEditProblemTextHeightForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextHeightForAngular__update(editProblemLine))
        )).then(__v => this.getEditProblemTextHeightForAngular__CachedResult.set([editProblemLine], __v === undefined ? null : __v));
    }

    /*private*/ getEditProblemTextHeightForAngular(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditProblemTextHeight(editProblemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getEditProblemTextWeight(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getEditProblemTextWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getEditProblemTextWeightForAngular__ChangeDetection(editProblemLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditProblemTextWeightForAngular__CachedResult.get([editProblemLine]) === undefined) {
            this.getEditProblemTextWeightForAngular__CachedResult.set([editProblemLine], null);
            this.getEditProblemTextWeightForAngular__update(editProblemLine);
        }
        return this.getEditProblemTextWeightForAngular__CachedResult.get([editProblemLine]);
    }

    public getEditProblemTextWeightForAngular__update(editProblemLine: string): void {
        
        Promise.resolve(this.getEditProblemTextWeightForAngular(editProblemLine,
            this.createDomainObserverRegisterFunction('getEditProblemTextWeightForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextWeightForAngular__update(editProblemLine)),
            this.createStateVarObserverRegisterFunction('getEditProblemTextWeightForAngular__update' + this.computeHash([editProblemLine]), () => this.getEditProblemTextWeightForAngular__update(editProblemLine))
        )).then(__v => this.getEditProblemTextWeightForAngular__CachedResult.set([editProblemLine], __v === undefined ? null : __v));
    }

    /*private*/ getEditProblemTextWeightForAngular(editProblemLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditProblemTextWeight(editProblemLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt9Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getEditProblemLines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getEditProblemListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getEditProblemListRowGapForAngular__CachedResult: string = undefined;
    public getEditProblemListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditProblemListRowGapForAngular__CachedResult === undefined) {
            this.getEditProblemListRowGapForAngular__CachedResult = null;
            this.getEditProblemListRowGapForAngular__update();
        }
        return this.getEditProblemListRowGapForAngular__CachedResult;
    }

    public getEditProblemListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditProblemListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getEditProblemListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditProblemListRowGapForAngular__update' + this.computeHash([]), () => this.getEditProblemListRowGapForAngular__update())
        )).then(__v => this.getEditProblemListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditProblemListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditProblemListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditProblemListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditProblemListHeightForAngular__CachedResult: string = undefined;
    public getEditProblemListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditProblemListHeightForAngular__CachedResult === undefined) {
            this.getEditProblemListHeightForAngular__CachedResult = null;
            this.getEditProblemListHeightForAngular__update();
        }
        return this.getEditProblemListHeightForAngular__CachedResult;
    }

    public getEditProblemListHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditProblemListHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditProblemListHeightForAngular__update' + this.computeHash([]), () => this.getEditProblemListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditProblemListHeightForAngular__update' + this.computeHash([]), () => this.getEditProblemListHeightForAngular__update())
        )).then(__v => this.getEditProblemListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditProblemListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditProblemListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPanelBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getPanelBodyRowGapForAngular__CachedResult: string = undefined;
    public getPanelBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPanelBodyRowGapForAngular__CachedResult === undefined) {
            this.getPanelBodyRowGapForAngular__CachedResult = null;
            this.getPanelBodyRowGapForAngular__update();
        }
        return this.getPanelBodyRowGapForAngular__CachedResult;
    }

    public getPanelBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPanelBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPanelBodyRowGapForAngular__update' + this.computeHash([]), () => this.getPanelBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPanelBodyRowGapForAngular__update' + this.computeHash([]), () => this.getPanelBodyRowGapForAngular__update())
        )).then(__v => this.getPanelBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPanelBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPanelBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPanelBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPanelBodyHeightForAngular__CachedResult: string = undefined;
    public getPanelBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPanelBodyHeightForAngular__CachedResult === undefined) {
            this.getPanelBodyHeightForAngular__CachedResult = null;
            this.getPanelBodyHeightForAngular__update();
        }
        return this.getPanelBodyHeightForAngular__CachedResult;
    }

    public getPanelBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getPanelBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getPanelBodyHeightForAngular__update' + this.computeHash([]), () => this.getPanelBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPanelBodyHeightForAngular__update' + this.computeHash([]), () => this.getPanelBodyHeightForAngular__update())
        )).then(__v => this.getPanelBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPanelBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPanelBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulePanelRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getSchedulePanelRowGapForAngular__CachedResult: string = undefined;
    public getSchedulePanelRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulePanelRowGapForAngular__CachedResult === undefined) {
            this.getSchedulePanelRowGapForAngular__CachedResult = null;
            this.getSchedulePanelRowGapForAngular__update();
        }
        return this.getSchedulePanelRowGapForAngular__CachedResult;
    }

    public getSchedulePanelRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSchedulePanelRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSchedulePanelRowGapForAngular__update' + this.computeHash([]), () => this.getSchedulePanelRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulePanelRowGapForAngular__update' + this.computeHash([]), () => this.getSchedulePanelRowGapForAngular__update())
        )).then(__v => this.getSchedulePanelRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulePanelRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulePanelRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulePanelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSchedulePanelHeightForAngular__CachedResult: string = undefined;
    public getSchedulePanelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulePanelHeightForAngular__CachedResult === undefined) {
            this.getSchedulePanelHeightForAngular__CachedResult = null;
            this.getSchedulePanelHeightForAngular__update();
        }
        return this.getSchedulePanelHeightForAngular__CachedResult;
    }

    public getSchedulePanelHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchedulePanelHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchedulePanelHeightForAngular__update' + this.computeHash([]), () => this.getSchedulePanelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulePanelHeightForAngular__update' + this.computeHash([]), () => this.getSchedulePanelHeightForAngular__update())
        )).then(__v => this.getSchedulePanelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulePanelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulePanelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
        return val_$;
    }

    private getDetailsDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getDetailsDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsDialogIsOpenForAngular__CachedResult === undefined) {
            this.getDetailsDialogIsOpenForAngular__CachedResult = null;
            this.getDetailsDialogIsOpenForAngular__update();
        }
        return this.getDetailsDialogIsOpenForAngular__CachedResult;
    }

    public getDetailsDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getDetailsDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update())
        )).then(__v => this.getDetailsDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getDetailsDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDetailsDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setDetailsDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertDetailsDialogIsOpen(conv_val_$);
        this.setDetailsOpen(val_$);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getProblemLines()));
            for(let index = 0; index < array.length; index++) {
                let problemLine = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getWeekdays()));
            for(let index = 0; index < array.length; index++) {
                let weekdayText = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getDays()));
            for(let index = 0; index < array.length; index++) {
                let gridDay = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getConfirmedSchedules()));
            for(let index = 0; index < array.length; index++) {
                let confirmedSchedule = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getUnconfirmedSchedules()));
            for(let index = 0; index < array.length; index++) {
                let pendingSchedule = array[index];
                {
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelection()));
            for(let index = 0; index < array.length; index++) {
                let chosenSchedule = array[index];
                {
                }
            }
        }
    }

    async initIt8Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSuggestions()));
            for(let index = 0; index < array.length; index++) {
                let suggestion = array[index];
                {
                }
            }
        }
    }

    async initIt9Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getEditProblemLines()));
            for(let index = 0; index < array.length; index++) {
                let editProblemLine = array[index];
                {
                }
            }
        }
    }

    async initPickedTime() {
        if (!this._pickedTimeSetExternally){
        }
        await this.initIt1Iterable();
        await this.initIt2Iterable();
        await this.initIt3Iterable();
        await this.initIt4Iterable();
        await this.initIt5Iterable();
        await this.initIt6Iterable();
        await this.initIt8Iterable();
        await this.initIt9Iterable();
    }

    async initPeakEndEntry() {
        if (!this._peakEndEntrySetExternally){
        }
        await this.initPickedTime();
    }

    async initPeakStartEntry() {
        if (!this._peakStartEntrySetExternally){
        }
        await this.initPeakEndEntry();
    }

    async initEditMessage() {
        if (!this._editMessageSetExternally){
        }
        await this.initPeakStartEntry();
    }

    async initEditApply() {
        if (!this._editApplySetExternally){
        }
        await this.initEditMessage();
    }

    async initEditRepeatUnit() {
        if (!this._editRepeatUnitSetExternally){
        }
        await this.initEditApply();
    }

    async initEditEvery() {
        if (!this._editEverySetExternally){
        }
        await this.initEditRepeatUnit();
    }

    async initEditDurationUnit() {
        if (!this._editDurationUnitSetExternally){
        }
        await this.initEditEvery();
    }

    async initEditDuration() {
        if (!this._editDurationSetExternally){
        }
        await this.initEditDurationUnit();
    }

    async initEditTime() {
        if (!this._editTimeSetExternally){
        }
        await this.initEditDuration();
    }

    async initEditDate() {
        if (!this._editDateSetExternally){
        }
        await this.initEditTime();
    }

    async initEditMachine() {
        if (!this._editMachineSetExternally){
        }
        await this.initEditDate();
    }

    async initEditDescription() {
        if (!this._editDescriptionSetExternally){
        }
        await this.initEditMachine();
    }

    async initEditing() {
        if (!this._editingSetExternally){
        }
        await this.initEditDescription();
    }

    async initSelectedScheduleId() {
        if (!this._selectedScheduleIdSetExternally){
        }
        await this.initEditing();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
        }
        await this.initSelectedScheduleId();
    }

    async initMessageText() {
        if (!this._messageTextSetExternally){
        }
        await this.initDetailsOpen();
    }

    async initRepeatUnitEntry() {
        if (!this._repeatUnitEntrySetExternally){
        }
        await this.initMessageText();
    }

    async initEveryEntry() {
        if (!this._everyEntrySetExternally){
        }
        await this.initRepeatUnitEntry();
    }

    async initDurationUnitEntry() {
        if (!this._durationUnitEntrySetExternally){
        }
        await this.initEveryEntry();
    }

    async initDurationEntry() {
        if (!this._durationEntrySetExternally){
        }
        await this.initDurationUnitEntry();
    }

    async initDateEntry() {
        if (!this._dateEntrySetExternally){
        }
        await this.initDurationEntry();
    }

    async initMachineEntry() {
        if (!this._machineEntrySetExternally){
        }
        await this.initDateEntry();
    }

    async initDescriptionEntry() {
        if (!this._descriptionEntrySetExternally){
        }
        await this.initMachineEntry();
    }

    async initMonth() {
        if (!this._monthSetExternally){
        }
        await this.initDescriptionEntry();
    }

    async initYear() {
        if (!this._yearSetExternally){
        }
        await this.initMonth();
    }

    async initSchedules() {
        if (!this._schedulesSetExternally){
            await this.setSchedulesInternal((await GemListUtil.toArraySync((await DtpsManager.getScheduleList()))));
        }
        await this.initYear();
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
SchedulingOverviewTOP["__class"] = "gui.scheduling.SchedulingOverviewTOP";
SchedulingOverviewTOP["__interfaces"] = ["dtps.DtpsObserver"];




