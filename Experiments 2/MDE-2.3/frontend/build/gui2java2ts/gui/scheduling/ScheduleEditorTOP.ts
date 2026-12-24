/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Schedule } from 'dtps/Schedule';
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ScheduleEditorTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleEditorTOP.nextId++;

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
            let hash: number = ScheduleEditorTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _schedule: Schedule;

    _scheduleSetExternally: boolean;

    public gui_scheduling_ScheduleEditor_schedule_RoutingId: number;

    /*private*/ _closed: (p1: void) => void;

    _closedSetExternally: boolean;

    /*private*/ _description: string;

    _descriptionSetExternally: boolean;

    /*private*/ _machine: string;

    _machineSetExternally: boolean;

    /*private*/ _startDate: string;

    _startDateSetExternally: boolean;

    /*private*/ _startTime: string;

    _startTimeSetExternally: boolean;

    /*private*/ _duration: string;

    _durationSetExternally: boolean;

    /*private*/ _durationUnit: string;

    _durationUnitSetExternally: boolean;

    /*private*/ _interval: string;

    _intervalSetExternally: boolean;

    /*private*/ _intervalUnit: string;

    _intervalUnitSetExternally: boolean;

    /*private*/ _applyToMonitoring: boolean;

    _applyToMonitoringSetExternally: boolean;

    /*private*/ _formMessage: string;

    _formMessageSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_ScheduleEditor_schedule_RoutingId === undefined) { this.gui_scheduling_ScheduleEditor_schedule_RoutingId = null; }
        if (this._closed === undefined) { this._closed = null; }
        this._closedSetExternally = false;
        if (this._description === undefined) { this._description = null; }
        this._descriptionSetExternally = false;
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this._startDate === undefined) { this._startDate = null; }
        this._startDateSetExternally = false;
        if (this._startTime === undefined) { this._startTime = null; }
        this._startTimeSetExternally = false;
        if (this._duration === undefined) { this._duration = null; }
        this._durationSetExternally = false;
        if (this._durationUnit === undefined) { this._durationUnit = null; }
        this._durationUnitSetExternally = false;
        if (this._interval === undefined) { this._interval = null; }
        this._intervalSetExternally = false;
        if (this._intervalUnit === undefined) { this._intervalUnit = null; }
        this._intervalUnitSetExternally = false;
        if (this._applyToMonitoring === undefined) { this._applyToMonitoring = null; }
        this._applyToMonitoringSetExternally = false;
        if (this._formMessage === undefined) { this._formMessage = null; }
        this._formMessageSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_schedule", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_closed", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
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

    public getDescription(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._description;
    }

    private getDescriptionForAngular__CachedResult: string = undefined;
    public getDescriptionForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionForAngular__CachedResult === undefined) {
            this.getDescriptionForAngular__CachedResult = null;
            this.getDescriptionForAngular__update();
        }
        return this.getDescriptionForAngular__CachedResult;
    }

    public getDescriptionForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionForAngular__update' + this.computeHash([]), () => this.getDescriptionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionForAngular__update' + this.computeHash([]), () => this.getDescriptionForAngular__update())
        )).then(__v => this.getDescriptionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
    }

    public notifyDescriptionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_description", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getDescriptionForAngular__update();
    }

    public setDescription(val: string) {
        this._descriptionSetExternally = true;
        this._description = val;
        this.notifyDescriptionObservers();
    }

    setDescriptionInternal(val: string) {
        this._description = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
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

    public getStartDate(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._startDate;
    }

    private getStartDateForAngular__CachedResult: string = undefined;
    public getStartDateForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartDateForAngular__CachedResult === undefined) {
            this.getStartDateForAngular__CachedResult = null;
            this.getStartDateForAngular__update();
        }
        return this.getStartDateForAngular__CachedResult;
    }

    public getStartDateForAngular__update(): void {
        
        Promise.resolve(this.getStartDateForAngular(
            this.createDomainObserverRegisterFunction('getStartDateForAngular__update' + this.computeHash([]), () => this.getStartDateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartDateForAngular__update' + this.computeHash([]), () => this.getStartDateForAngular__update())
        )).then(__v => this.getStartDateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartDateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
    }

    public notifyStartDateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_startDate", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getStartDateForAngular__update();
    }

    public setStartDate(val: string) {
        this._startDateSetExternally = true;
        this._startDate = val;
        this.notifyStartDateObservers();
    }

    setStartDateInternal(val: string) {
        this._startDate = val;
    }

    public getStartTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._startTime;
    }

    private getStartTimeForAngular__CachedResult: string = undefined;
    public getStartTimeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartTimeForAngular__CachedResult === undefined) {
            this.getStartTimeForAngular__CachedResult = null;
            this.getStartTimeForAngular__update();
        }
        return this.getStartTimeForAngular__CachedResult;
    }

    public getStartTimeForAngular__update(): void {
        
        Promise.resolve(this.getStartTimeForAngular(
            this.createDomainObserverRegisterFunction('getStartTimeForAngular__update' + this.computeHash([]), () => this.getStartTimeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartTimeForAngular__update' + this.computeHash([]), () => this.getStartTimeForAngular__update())
        )).then(__v => this.getStartTimeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartTimeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getStartTime(__regObsToDomainObj, __regObsToStateVar), "_startTime");
    }

    public notifyStartTimeObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_startTime", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getStartTimeForAngular__update();
    }

    public setStartTime(val: string) {
        this._startTimeSetExternally = true;
        this._startTime = val;
        this.notifyStartTimeObservers();
    }

    setStartTimeInternal(val: string) {
        this._startTime = val;
    }

    public getDuration(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._duration;
    }

    private getDurationForAngular__CachedResult: string = undefined;
    public getDurationForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationForAngular__CachedResult === undefined) {
            this.getDurationForAngular__CachedResult = null;
            this.getDurationForAngular__update();
        }
        return this.getDurationForAngular__CachedResult;
    }

    public getDurationForAngular__update(): void {
        
        Promise.resolve(this.getDurationForAngular(
            this.createDomainObserverRegisterFunction('getDurationForAngular__update' + this.computeHash([]), () => this.getDurationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationForAngular__update' + this.computeHash([]), () => this.getDurationForAngular__update())
        )).then(__v => this.getDurationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
    }

    public notifyDurationObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_duration", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getDurationForAngular__update();
    }

    public setDuration(val: string) {
        this._durationSetExternally = true;
        this._duration = val;
        this.notifyDurationObservers();
    }

    setDurationInternal(val: string) {
        this._duration = val;
    }

    public getDurationUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._durationUnit;
    }

    private getDurationUnitForAngular__CachedResult: string = undefined;
    public getDurationUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitForAngular__CachedResult === undefined) {
            this.getDurationUnitForAngular__CachedResult = null;
            this.getDurationUnitForAngular__update();
        }
        return this.getDurationUnitForAngular__CachedResult;
    }

    public getDurationUnitForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitForAngular__update' + this.computeHash([]), () => this.getDurationUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitForAngular__update' + this.computeHash([]), () => this.getDurationUnitForAngular__update())
        )).then(__v => this.getDurationUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
    }

    public notifyDurationUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_durationUnit", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getDurationUnitForAngular__update();
    }

    public setDurationUnit(val: string) {
        this._durationUnitSetExternally = true;
        this._durationUnit = val;
        this.notifyDurationUnitObservers();
    }

    setDurationUnitInternal(val: string) {
        this._durationUnit = val;
    }

    public getInterval(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._interval;
    }

    private getIntervalForAngular__CachedResult: string = undefined;
    public getIntervalForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalForAngular__CachedResult === undefined) {
            this.getIntervalForAngular__CachedResult = null;
            this.getIntervalForAngular__update();
        }
        return this.getIntervalForAngular__CachedResult;
    }

    public getIntervalForAngular__update(): void {
        
        Promise.resolve(this.getIntervalForAngular(
            this.createDomainObserverRegisterFunction('getIntervalForAngular__update' + this.computeHash([]), () => this.getIntervalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalForAngular__update' + this.computeHash([]), () => this.getIntervalForAngular__update())
        )).then(__v => this.getIntervalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getInterval(__regObsToDomainObj, __regObsToStateVar), "_interval");
    }

    public notifyIntervalObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_interval", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getIntervalForAngular__update();
    }

    public setInterval(val: string) {
        this._intervalSetExternally = true;
        this._interval = val;
        this.notifyIntervalObservers();
    }

    setIntervalInternal(val: string) {
        this._interval = val;
    }

    public getIntervalUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._intervalUnit;
    }

    private getIntervalUnitForAngular__CachedResult: string = undefined;
    public getIntervalUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitForAngular__CachedResult === undefined) {
            this.getIntervalUnitForAngular__CachedResult = null;
            this.getIntervalUnitForAngular__update();
        }
        return this.getIntervalUnitForAngular__CachedResult;
    }

    public getIntervalUnitForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitForAngular__update' + this.computeHash([]), () => this.getIntervalUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitForAngular__update' + this.computeHash([]), () => this.getIntervalUnitForAngular__update())
        )).then(__v => this.getIntervalUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getIntervalUnit(__regObsToDomainObj, __regObsToStateVar), "_intervalUnit");
    }

    public notifyIntervalUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_intervalUnit", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getIntervalUnitForAngular__update();
    }

    public setIntervalUnit(val: string) {
        this._intervalUnitSetExternally = true;
        this._intervalUnit = val;
        this.notifyIntervalUnitObservers();
    }

    setIntervalUnitInternal(val: string) {
        this._intervalUnit = val;
    }

    public isApplyToMonitoring(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._applyToMonitoring;
    }

    private isApplyToMonitoringForAngular__CachedResult: boolean = undefined;
    public isApplyToMonitoringForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isApplyToMonitoringForAngular__CachedResult === undefined) {
            this.isApplyToMonitoringForAngular__CachedResult = null;
            this.isApplyToMonitoringForAngular__update();
        }
        return this.isApplyToMonitoringForAngular__CachedResult;
    }

    public isApplyToMonitoringForAngular__update(): void {
        
        Promise.resolve(this.isApplyToMonitoringForAngular(
            this.createDomainObserverRegisterFunction('isApplyToMonitoringForAngular__update' + this.computeHash([]), () => this.isApplyToMonitoringForAngular__update()),
            this.createStateVarObserverRegisterFunction('isApplyToMonitoringForAngular__update' + this.computeHash([]), () => this.isApplyToMonitoringForAngular__update())
        )).then(__v => this.isApplyToMonitoringForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isApplyToMonitoringForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isApplyToMonitoring(__regObsToDomainObj, __regObsToStateVar), "_applyToMonitoring");
    }

    public notifyApplyToMonitoringObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_applyToMonitoring", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.isApplyToMonitoringForAngular__update();
    }

    public setApplyToMonitoring(val: boolean) {
        this._applyToMonitoringSetExternally = true;
        this._applyToMonitoring = val;
        this.notifyApplyToMonitoringObservers();
    }

    setApplyToMonitoringInternal(val: boolean) {
        this._applyToMonitoring = val;
    }

    public getFormMessage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._formMessage;
    }

    private getFormMessageForAngular__CachedResult: string = undefined;
    public getFormMessageForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMessageForAngular__CachedResult === undefined) {
            this.getFormMessageForAngular__CachedResult = null;
            this.getFormMessageForAngular__update();
        }
        return this.getFormMessageForAngular__CachedResult;
    }

    public getFormMessageForAngular__update(): void {
        
        Promise.resolve(this.getFormMessageForAngular(
            this.createDomainObserverRegisterFunction('getFormMessageForAngular__update' + this.computeHash([]), () => this.getFormMessageForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMessageForAngular__update' + this.computeHash([]), () => this.getFormMessageForAngular__update())
        )).then(__v => this.getFormMessageForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMessageForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage");
    }

    public notifyFormMessageObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_formMessage", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getFormMessageForAngular__update();
    }

    public setFormMessage(val: string) {
        this._formMessageSetExternally = true;
        this._formMessage = val;
        this.notifyFormMessageObservers();
    }

    setFormMessageInternal(val: string) {
        this._formMessage = val;
    }

    public getEditorTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Edit schedule";
        return val_$;
    }

    private getEditorTitleValueForAngular__CachedResult: string = undefined;
    public getEditorTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorTitleValueForAngular__CachedResult === undefined) {
            this.getEditorTitleValueForAngular__CachedResult = null;
            this.getEditorTitleValueForAngular__update();
        }
        return this.getEditorTitleValueForAngular__CachedResult;
    }

    public getEditorTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getEditorTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getEditorTitleValueForAngular__update' + this.computeHash([]), () => this.getEditorTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorTitleValueForAngular__update' + this.computeHash([]), () => this.getEditorTitleValueForAngular__update())
        )).then(__v => this.getEditorTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getDescriptionEditLabelTextForAngular__CachedResult: string = undefined;
    public getDescriptionEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionEditLabelTextForAngular__CachedResult === undefined) {
            this.getDescriptionEditLabelTextForAngular__CachedResult = null;
            this.getDescriptionEditLabelTextForAngular__update();
        }
        return this.getDescriptionEditLabelTextForAngular__CachedResult;
    }

    public getDescriptionEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionEditLabelTextForAngular__update())
        )).then(__v => this.getDescriptionEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
        return val_$;
    }

    private getDescriptionEditEntryForAngular__CachedResult: string = undefined;
    public getDescriptionEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionEditEntryForAngular__CachedResult === undefined) {
            this.getDescriptionEditEntryForAngular__CachedResult = null;
            this.getDescriptionEditEntryForAngular__update();
        }
        return this.getDescriptionEditEntryForAngular__CachedResult;
    }

    public getDescriptionEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionEditEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionEditEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionEditEntryForAngular__update())
        )).then(__v => this.getDescriptionEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDescriptionEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDescriptionEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDescriptionEditEntry(conv_val_$);
        this.setDescription(val_$);
    }

    public getDescriptionEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getDescriptionEditWidthForAngular__CachedResult: string = undefined;
    public getDescriptionEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionEditWidthForAngular__CachedResult === undefined) {
            this.getDescriptionEditWidthForAngular__CachedResult = null;
            this.getDescriptionEditWidthForAngular__update();
        }
        return this.getDescriptionEditWidthForAngular__CachedResult;
    }

    public getDescriptionEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionEditWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionEditWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionEditWidthForAngular__update())
        )).then(__v => this.getDescriptionEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getMachineEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getMachineEditLabelTextForAngular__CachedResult: string = undefined;
    public getMachineEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEditLabelTextForAngular__CachedResult === undefined) {
            this.getMachineEditLabelTextForAngular__CachedResult = null;
            this.getMachineEditLabelTextForAngular__update();
        }
        return this.getMachineEditLabelTextForAngular__CachedResult;
    }

    public getMachineEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMachineEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMachineEditLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEditLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineEditLabelTextForAngular__update())
        )).then(__v => this.getMachineEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineEditOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getMachineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getMachineEditOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getMachineEditOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEditOptionsForAngular__CachedResult === undefined) {
            this.getMachineEditOptionsForAngular__CachedResult = null;
            this.getMachineEditOptionsForAngular__update();
        }
        return this.getMachineEditOptionsForAngular__CachedResult;
    }

    public getMachineEditOptionsForAngular__update(): void {
        
        Promise.resolve(this.getMachineEditOptionsForAngular(
            this.createDomainObserverRegisterFunction('getMachineEditOptionsForAngular__update' + this.computeHash([]), () => this.getMachineEditOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEditOptionsForAngular__update' + this.computeHash([]), () => this.getMachineEditOptionsForAngular__update())
        )).then(__v => this.getMachineEditOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineEditOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMachineEditOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        return val_$;
    }

    private getMachineEditEntryForAngular__CachedResult: string = undefined;
    public getMachineEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEditEntryForAngular__CachedResult === undefined) {
            this.getMachineEditEntryForAngular__CachedResult = null;
            this.getMachineEditEntryForAngular__update();
        }
        return this.getMachineEditEntryForAngular__CachedResult;
    }

    public getMachineEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getMachineEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getMachineEditEntryForAngular__update' + this.computeHash([]), () => this.getMachineEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEditEntryForAngular__update' + this.computeHash([]), () => this.getMachineEditEntryForAngular__update())
        )).then(__v => this.getMachineEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMachineEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMachineEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMachineEditEntry(conv_val_$);
        this.setMachine(val_$);
    }

    public getMachineEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getMachineEditWidthForAngular__CachedResult: string = undefined;
    public getMachineEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEditWidthForAngular__CachedResult === undefined) {
            this.getMachineEditWidthForAngular__CachedResult = null;
            this.getMachineEditWidthForAngular__update();
        }
        return this.getMachineEditWidthForAngular__CachedResult;
    }

    public getMachineEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachineEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachineEditWidthForAngular__update' + this.computeHash([]), () => this.getMachineEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEditWidthForAngular__update' + this.computeHash([]), () => this.getMachineEditWidthForAngular__update())
        )).then(__v => this.getMachineEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getDateEditLabelTextForAngular__CachedResult: string = undefined;
    public getDateEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateEditLabelTextForAngular__CachedResult === undefined) {
            this.getDateEditLabelTextForAngular__CachedResult = null;
            this.getDateEditLabelTextForAngular__update();
        }
        return this.getDateEditLabelTextForAngular__CachedResult;
    }

    public getDateEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDateEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDateEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDateEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDateEditLabelTextForAngular__update())
        )).then(__v => this.getDateEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateEditInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getDateEditInputTypeForAngular__CachedResult: string = undefined;
    public getDateEditInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateEditInputTypeForAngular__CachedResult === undefined) {
            this.getDateEditInputTypeForAngular__CachedResult = null;
            this.getDateEditInputTypeForAngular__update();
        }
        return this.getDateEditInputTypeForAngular__CachedResult;
    }

    public getDateEditInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDateEditInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDateEditInputTypeForAngular__update' + this.computeHash([]), () => this.getDateEditInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateEditInputTypeForAngular__update' + this.computeHash([]), () => this.getDateEditInputTypeForAngular__update())
        )).then(__v => this.getDateEditInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateEditInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateEditInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        return val_$;
    }

    private getDateEditEntryForAngular__CachedResult: string = undefined;
    public getDateEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateEditEntryForAngular__CachedResult === undefined) {
            this.getDateEditEntryForAngular__CachedResult = null;
            this.getDateEditEntryForAngular__update();
        }
        return this.getDateEditEntryForAngular__CachedResult;
    }

    public getDateEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getDateEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getDateEditEntryForAngular__update' + this.computeHash([]), () => this.getDateEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateEditEntryForAngular__update' + this.computeHash([]), () => this.getDateEditEntryForAngular__update())
        )).then(__v => this.getDateEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDateEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDateEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDateEditEntry(conv_val_$);
        this.setStartDate(val_$);
    }

    public getDateEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getDateEditWidthForAngular__CachedResult: string = undefined;
    public getDateEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateEditWidthForAngular__CachedResult === undefined) {
            this.getDateEditWidthForAngular__CachedResult = null;
            this.getDateEditWidthForAngular__update();
        }
        return this.getDateEditWidthForAngular__CachedResult;
    }

    public getDateEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getDateEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getDateEditWidthForAngular__update' + this.computeHash([]), () => this.getDateEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateEditWidthForAngular__update' + this.computeHash([]), () => this.getDateEditWidthForAngular__update())
        )).then(__v => this.getDateEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start time";
        return val_$;
    }

    private getTimeEditLabelTextForAngular__CachedResult: string = undefined;
    public getTimeEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeEditLabelTextForAngular__CachedResult === undefined) {
            this.getTimeEditLabelTextForAngular__CachedResult = null;
            this.getTimeEditLabelTextForAngular__update();
        }
        return this.getTimeEditLabelTextForAngular__CachedResult;
    }

    public getTimeEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getTimeEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getTimeEditLabelTextForAngular__update' + this.computeHash([]), () => this.getTimeEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeEditLabelTextForAngular__update' + this.computeHash([]), () => this.getTimeEditLabelTextForAngular__update())
        )).then(__v => this.getTimeEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeEditInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getTimeEditInputTypeForAngular__CachedResult: string = undefined;
    public getTimeEditInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeEditInputTypeForAngular__CachedResult === undefined) {
            this.getTimeEditInputTypeForAngular__CachedResult = null;
            this.getTimeEditInputTypeForAngular__update();
        }
        return this.getTimeEditInputTypeForAngular__CachedResult;
    }

    public getTimeEditInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getTimeEditInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getTimeEditInputTypeForAngular__update' + this.computeHash([]), () => this.getTimeEditInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeEditInputTypeForAngular__update' + this.computeHash([]), () => this.getTimeEditInputTypeForAngular__update())
        )).then(__v => this.getTimeEditInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeEditInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeEditInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartTime(__regObsToDomainObj, __regObsToStateVar), "_startTime");
        return val_$;
    }

    private getTimeEditEntryForAngular__CachedResult: string = undefined;
    public getTimeEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeEditEntryForAngular__CachedResult === undefined) {
            this.getTimeEditEntryForAngular__CachedResult = null;
            this.getTimeEditEntryForAngular__update();
        }
        return this.getTimeEditEntryForAngular__CachedResult;
    }

    public getTimeEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getTimeEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getTimeEditEntryForAngular__update' + this.computeHash([]), () => this.getTimeEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeEditEntryForAngular__update' + this.computeHash([]), () => this.getTimeEditEntryForAngular__update())
        )).then(__v => this.getTimeEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertTimeEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setTimeEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertTimeEditEntry(conv_val_$);
        this.setStartTime(val_$);
    }

    public getTimeEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getTimeEditWidthForAngular__CachedResult: string = undefined;
    public getTimeEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeEditWidthForAngular__CachedResult === undefined) {
            this.getTimeEditWidthForAngular__CachedResult = null;
            this.getTimeEditWidthForAngular__update();
        }
        return this.getTimeEditWidthForAngular__CachedResult;
    }

    public getTimeEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getTimeEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getTimeEditWidthForAngular__update' + this.computeHash([]), () => this.getTimeEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeEditWidthForAngular__update' + this.computeHash([]), () => this.getTimeEditWidthForAngular__update())
        )).then(__v => this.getTimeEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStartRowHeightForAngular__CachedResult: string = undefined;
    public getStartRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartRowHeightForAngular__CachedResult === undefined) {
            this.getStartRowHeightForAngular__CachedResult = null;
            this.getStartRowHeightForAngular__update();
        }
        return this.getStartRowHeightForAngular__CachedResult;
    }

    public getStartRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getStartRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getStartRowHeightForAngular__update' + this.computeHash([]), () => this.getStartRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartRowHeightForAngular__update' + this.computeHash([]), () => this.getStartRowHeightForAngular__update())
        )).then(__v => this.getStartRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getStartRowColGapForAngular__CachedResult: string = undefined;
    public getStartRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartRowColGapForAngular__CachedResult === undefined) {
            this.getStartRowColGapForAngular__CachedResult = null;
            this.getStartRowColGapForAngular__update();
        }
        return this.getStartRowColGapForAngular__CachedResult;
    }

    public getStartRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getStartRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getStartRowColGapForAngular__update' + this.computeHash([]), () => this.getStartRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartRowColGapForAngular__update' + this.computeHash([]), () => this.getStartRowColGapForAngular__update())
        )).then(__v => this.getStartRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getDurationEditLabelTextForAngular__CachedResult: string = undefined;
    public getDurationEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationEditLabelTextForAngular__CachedResult === undefined) {
            this.getDurationEditLabelTextForAngular__CachedResult = null;
            this.getDurationEditLabelTextForAngular__update();
        }
        return this.getDurationEditLabelTextForAngular__CachedResult;
    }

    public getDurationEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationEditLabelTextForAngular__update())
        )).then(__v => this.getDurationEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationEditInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getDurationEditInputTypeForAngular__CachedResult: string = undefined;
    public getDurationEditInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationEditInputTypeForAngular__CachedResult === undefined) {
            this.getDurationEditInputTypeForAngular__CachedResult = null;
            this.getDurationEditInputTypeForAngular__update();
        }
        return this.getDurationEditInputTypeForAngular__CachedResult;
    }

    public getDurationEditInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDurationEditInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDurationEditInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationEditInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationEditInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationEditInputTypeForAngular__update())
        )).then(__v => this.getDurationEditInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationEditInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationEditInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        return val_$;
    }

    private getDurationEditEntryForAngular__CachedResult: string = undefined;
    public getDurationEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationEditEntryForAngular__CachedResult === undefined) {
            this.getDurationEditEntryForAngular__CachedResult = null;
            this.getDurationEditEntryForAngular__update();
        }
        return this.getDurationEditEntryForAngular__CachedResult;
    }

    public getDurationEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationEditEntryForAngular__update' + this.computeHash([]), () => this.getDurationEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationEditEntryForAngular__update' + this.computeHash([]), () => this.getDurationEditEntryForAngular__update())
        )).then(__v => this.getDurationEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationEditEntry(conv_val_$);
        this.setDuration(val_$);
    }

    public getDurationEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getDurationEditWidthForAngular__CachedResult: string = undefined;
    public getDurationEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationEditWidthForAngular__CachedResult === undefined) {
            this.getDurationEditWidthForAngular__CachedResult = null;
            this.getDurationEditWidthForAngular__update();
        }
        return this.getDurationEditWidthForAngular__CachedResult;
    }

    public getDurationEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationEditWidthForAngular__update' + this.computeHash([]), () => this.getDurationEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationEditWidthForAngular__update' + this.computeHash([]), () => this.getDurationEditWidthForAngular__update())
        )).then(__v => this.getDurationEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getDurationUnitEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration unit";
        return val_$;
    }

    private getDurationUnitEditLabelTextForAngular__CachedResult: string = undefined;
    public getDurationUnitEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitEditLabelTextForAngular__CachedResult === undefined) {
            this.getDurationUnitEditLabelTextForAngular__CachedResult = null;
            this.getDurationUnitEditLabelTextForAngular__update();
        }
        return this.getDurationUnitEditLabelTextForAngular__CachedResult;
    }

    public getDurationUnitEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitEditLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditLabelTextForAngular__update())
        )).then(__v => this.getDurationUnitEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDurationUnitEditOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getDurationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getDurationUnitEditOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getDurationUnitEditOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitEditOptionsForAngular__CachedResult === undefined) {
            this.getDurationUnitEditOptionsForAngular__CachedResult = null;
            this.getDurationUnitEditOptionsForAngular__update();
        }
        return this.getDurationUnitEditOptionsForAngular__CachedResult;
    }

    public getDurationUnitEditOptionsForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitEditOptionsForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitEditOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitEditOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditOptionsForAngular__update())
        )).then(__v => this.getDurationUnitEditOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDurationUnitEditOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDurationUnitEditOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDurationUnitEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        return val_$;
    }

    private getDurationUnitEditEntryForAngular__CachedResult: string = undefined;
    public getDurationUnitEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitEditEntryForAngular__CachedResult === undefined) {
            this.getDurationUnitEditEntryForAngular__CachedResult = null;
            this.getDurationUnitEditEntryForAngular__update();
        }
        return this.getDurationUnitEditEntryForAngular__CachedResult;
    }

    public getDurationUnitEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitEditEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitEditEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditEntryForAngular__update())
        )).then(__v => this.getDurationUnitEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationUnitEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationUnitEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationUnitEditEntry(conv_val_$);
        this.setDurationUnit(val_$);
    }

    public getDurationUnitEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getDurationUnitEditWidthForAngular__CachedResult: string = undefined;
    public getDurationUnitEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitEditWidthForAngular__CachedResult === undefined) {
            this.getDurationUnitEditWidthForAngular__CachedResult = null;
            this.getDurationUnitEditWidthForAngular__update();
        }
        return this.getDurationUnitEditWidthForAngular__CachedResult;
    }

    public getDurationUnitEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitEditWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitEditWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitEditWidthForAngular__update())
        )).then(__v => this.getDurationUnitEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDurationRowHeightForAngular__CachedResult: string = undefined;
    public getDurationRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationRowHeightForAngular__CachedResult === undefined) {
            this.getDurationRowHeightForAngular__CachedResult = null;
            this.getDurationRowHeightForAngular__update();
        }
        return this.getDurationRowHeightForAngular__CachedResult;
    }

    public getDurationRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getDurationRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getDurationRowHeightForAngular__update' + this.computeHash([]), () => this.getDurationRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationRowHeightForAngular__update' + this.computeHash([]), () => this.getDurationRowHeightForAngular__update())
        )).then(__v => this.getDurationRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getDurationRowColGapForAngular__CachedResult: string = undefined;
    public getDurationRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationRowColGapForAngular__CachedResult === undefined) {
            this.getDurationRowColGapForAngular__CachedResult = null;
            this.getDurationRowColGapForAngular__update();
        }
        return this.getDurationRowColGapForAngular__CachedResult;
    }

    public getDurationRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getDurationRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getDurationRowColGapForAngular__update' + this.computeHash([]), () => this.getDurationRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationRowColGapForAngular__update' + this.computeHash([]), () => this.getDurationRowColGapForAngular__update())
        )).then(__v => this.getDurationRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Repeat every";
        return val_$;
    }

    private getIntervalEditLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalEditLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalEditLabelTextForAngular__CachedResult = null;
            this.getIntervalEditLabelTextForAngular__update();
        }
        return this.getIntervalEditLabelTextForAngular__CachedResult;
    }

    public getIntervalEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalEditLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalEditLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalEditLabelTextForAngular__update())
        )).then(__v => this.getIntervalEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalEditInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getIntervalEditInputTypeForAngular__CachedResult: string = undefined;
    public getIntervalEditInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalEditInputTypeForAngular__CachedResult === undefined) {
            this.getIntervalEditInputTypeForAngular__CachedResult = null;
            this.getIntervalEditInputTypeForAngular__update();
        }
        return this.getIntervalEditInputTypeForAngular__CachedResult;
    }

    public getIntervalEditInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getIntervalEditInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getIntervalEditInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalEditInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalEditInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalEditInputTypeForAngular__update())
        )).then(__v => this.getIntervalEditInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalEditInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalEditInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getInterval(__regObsToDomainObj, __regObsToStateVar), "_interval");
        return val_$;
    }

    private getIntervalEditEntryForAngular__CachedResult: string = undefined;
    public getIntervalEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalEditEntryForAngular__CachedResult === undefined) {
            this.getIntervalEditEntryForAngular__CachedResult = null;
            this.getIntervalEditEntryForAngular__update();
        }
        return this.getIntervalEditEntryForAngular__CachedResult;
    }

    public getIntervalEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalEditEntryForAngular__update' + this.computeHash([]), () => this.getIntervalEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalEditEntryForAngular__update' + this.computeHash([]), () => this.getIntervalEditEntryForAngular__update())
        )).then(__v => this.getIntervalEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalEditEntry(conv_val_$);
        this.setInterval(val_$);
    }

    public getIntervalEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getIntervalEditWidthForAngular__CachedResult: string = undefined;
    public getIntervalEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalEditWidthForAngular__CachedResult === undefined) {
            this.getIntervalEditWidthForAngular__CachedResult = null;
            this.getIntervalEditWidthForAngular__update();
        }
        return this.getIntervalEditWidthForAngular__CachedResult;
    }

    public getIntervalEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getIntervalEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getIntervalEditWidthForAngular__update' + this.computeHash([]), () => this.getIntervalEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalEditWidthForAngular__update' + this.computeHash([]), () => this.getIntervalEditWidthForAngular__update())
        )).then(__v => this.getIntervalEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getIntervalUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getIntervalUnitEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval unit";
        return val_$;
    }

    private getIntervalUnitEditLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalUnitEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitEditLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalUnitEditLabelTextForAngular__CachedResult = null;
            this.getIntervalUnitEditLabelTextForAngular__update();
        }
        return this.getIntervalUnitEditLabelTextForAngular__CachedResult;
    }

    public getIntervalUnitEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitEditLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitEditLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditLabelTextForAngular__update())
        )).then(__v => this.getIntervalUnitEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getIntervalUnitEditOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getIntervalUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getIntervalUnitEditOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getIntervalUnitEditOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitEditOptionsForAngular__CachedResult === undefined) {
            this.getIntervalUnitEditOptionsForAngular__CachedResult = null;
            this.getIntervalUnitEditOptionsForAngular__update();
        }
        return this.getIntervalUnitEditOptionsForAngular__CachedResult;
    }

    public getIntervalUnitEditOptionsForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitEditOptionsForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitEditOptionsForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitEditOptionsForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditOptionsForAngular__update())
        )).then(__v => this.getIntervalUnitEditOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIntervalUnitEditOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIntervalUnitEditOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getIntervalUnitEditEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getIntervalUnit(__regObsToDomainObj, __regObsToStateVar), "_intervalUnit");
        return val_$;
    }

    private getIntervalUnitEditEntryForAngular__CachedResult: string = undefined;
    public getIntervalUnitEditEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitEditEntryForAngular__CachedResult === undefined) {
            this.getIntervalUnitEditEntryForAngular__CachedResult = null;
            this.getIntervalUnitEditEntryForAngular__update();
        }
        return this.getIntervalUnitEditEntryForAngular__CachedResult;
    }

    public getIntervalUnitEditEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitEditEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitEditEntryForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitEditEntryForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditEntryForAngular__update())
        )).then(__v => this.getIntervalUnitEditEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitEditEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitEditEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalUnitEditEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalUnitEditEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalUnitEditEntry(conv_val_$);
        this.setIntervalUnit(val_$);
    }

    public getIntervalUnitEditWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getIntervalUnitEditWidthForAngular__CachedResult: string = undefined;
    public getIntervalUnitEditWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitEditWidthForAngular__CachedResult === undefined) {
            this.getIntervalUnitEditWidthForAngular__CachedResult = null;
            this.getIntervalUnitEditWidthForAngular__update();
        }
        return this.getIntervalUnitEditWidthForAngular__CachedResult;
    }

    public getIntervalUnitEditWidthForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitEditWidthForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitEditWidthForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitEditWidthForAngular__update' + this.computeHash([]), () => this.getIntervalUnitEditWidthForAngular__update())
        )).then(__v => this.getIntervalUnitEditWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitEditWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitEditWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getIntervalRowHeightForAngular__CachedResult: string = undefined;
    public getIntervalRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalRowHeightForAngular__CachedResult === undefined) {
            this.getIntervalRowHeightForAngular__CachedResult = null;
            this.getIntervalRowHeightForAngular__update();
        }
        return this.getIntervalRowHeightForAngular__CachedResult;
    }

    public getIntervalRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getIntervalRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getIntervalRowHeightForAngular__update' + this.computeHash([]), () => this.getIntervalRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalRowHeightForAngular__update' + this.computeHash([]), () => this.getIntervalRowHeightForAngular__update())
        )).then(__v => this.getIntervalRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getIntervalRowColGapForAngular__CachedResult: string = undefined;
    public getIntervalRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalRowColGapForAngular__CachedResult === undefined) {
            this.getIntervalRowColGapForAngular__CachedResult = null;
            this.getIntervalRowColGapForAngular__update();
        }
        return this.getIntervalRowColGapForAngular__CachedResult;
    }

    public getIntervalRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getIntervalRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getIntervalRowColGapForAngular__update' + this.computeHash([]), () => this.getIntervalRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalRowColGapForAngular__update' + this.computeHash([]), () => this.getIntervalRowColGapForAngular__update())
        )).then(__v => this.getIntervalRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public pickTime(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSlotAdvisorDuration(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        return val_$;
    }

    private getSlotAdvisorDurationForAngular__CachedResult: string = undefined;
    public getSlotAdvisorDurationForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotAdvisorDurationForAngular__CachedResult === undefined) {
            this.getSlotAdvisorDurationForAngular__CachedResult = null;
            this.getSlotAdvisorDurationForAngular__update();
        }
        return this.getSlotAdvisorDurationForAngular__CachedResult;
    }

    public getSlotAdvisorDurationForAngular__update(): void {
        
        Promise.resolve(this.getSlotAdvisorDurationForAngular(
            this.createDomainObserverRegisterFunction('getSlotAdvisorDurationForAngular__update' + this.computeHash([]), () => this.getSlotAdvisorDurationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotAdvisorDurationForAngular__update' + this.computeHash([]), () => this.getSlotAdvisorDurationForAngular__update())
        )).then(__v => this.getSlotAdvisorDurationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotAdvisorDurationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotAdvisorDuration(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSlotAdvisorDuration(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSlotAdvisorDuration(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSlotAdvisorDuration(conv_val_$);
        this.setDuration(val_$);
    }

    public getSlotAdvisorDurationUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        return val_$;
    }

    private getSlotAdvisorDurationUnitForAngular__CachedResult: string = undefined;
    public getSlotAdvisorDurationUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotAdvisorDurationUnitForAngular__CachedResult === undefined) {
            this.getSlotAdvisorDurationUnitForAngular__CachedResult = null;
            this.getSlotAdvisorDurationUnitForAngular__update();
        }
        return this.getSlotAdvisorDurationUnitForAngular__CachedResult;
    }

    public getSlotAdvisorDurationUnitForAngular__update(): void {
        
        Promise.resolve(this.getSlotAdvisorDurationUnitForAngular(
            this.createDomainObserverRegisterFunction('getSlotAdvisorDurationUnitForAngular__update' + this.computeHash([]), () => this.getSlotAdvisorDurationUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotAdvisorDurationUnitForAngular__update' + this.computeHash([]), () => this.getSlotAdvisorDurationUnitForAngular__update())
        )).then(__v => this.getSlotAdvisorDurationUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotAdvisorDurationUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotAdvisorDurationUnit(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSlotAdvisorDurationUnit(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSlotAdvisorDurationUnit(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSlotAdvisorDurationUnit(conv_val_$);
        this.setDurationUnit(val_$);
    }

    public slotAdvisorPicked(event_$: string) {
        if (this.pickTime() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickTime());
        }
    }

    public getApplyEditId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "applyEdit";
        return val_$;
    }

    private getApplyEditIdForAngular__CachedResult: string = undefined;
    public getApplyEditIdForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplyEditIdForAngular__CachedResult === undefined) {
            this.getApplyEditIdForAngular__CachedResult = null;
            this.getApplyEditIdForAngular__update();
        }
        return this.getApplyEditIdForAngular__CachedResult;
    }

    public getApplyEditIdForAngular__update(): void {
        
        Promise.resolve(this.getApplyEditIdForAngular(
            this.createDomainObserverRegisterFunction('getApplyEditIdForAngular__update' + this.computeHash([]), () => this.getApplyEditIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplyEditIdForAngular__update' + this.computeHash([]), () => this.getApplyEditIdForAngular__update())
        )).then(__v => this.getApplyEditIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplyEditIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplyEditId(__regObsToDomainObj, __regObsToStateVar);
    }

    public getApplyEditLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply to monitoring";
        return val_$;
    }

    private getApplyEditLabelTextForAngular__CachedResult: string = undefined;
    public getApplyEditLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplyEditLabelTextForAngular__CachedResult === undefined) {
            this.getApplyEditLabelTextForAngular__CachedResult = null;
            this.getApplyEditLabelTextForAngular__update();
        }
        return this.getApplyEditLabelTextForAngular__CachedResult;
    }

    public getApplyEditLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getApplyEditLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getApplyEditLabelTextForAngular__update' + this.computeHash([]), () => this.getApplyEditLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplyEditLabelTextForAngular__update' + this.computeHash([]), () => this.getApplyEditLabelTextForAngular__update())
        )).then(__v => this.getApplyEditLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplyEditLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getApplyEditLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getApplyEditChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isApplyToMonitoring(__regObsToDomainObj, __regObsToStateVar), "_applyToMonitoring");
        return val_$;
    }

    private getApplyEditCheckedForAngular__CachedResult: boolean = undefined;
    public getApplyEditCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getApplyEditCheckedForAngular__CachedResult === undefined) {
            this.getApplyEditCheckedForAngular__CachedResult = null;
            this.getApplyEditCheckedForAngular__update();
        }
        return this.getApplyEditCheckedForAngular__CachedResult;
    }

    public getApplyEditCheckedForAngular__update(): void {
        
        Promise.resolve(this.getApplyEditCheckedForAngular(
            this.createDomainObserverRegisterFunction('getApplyEditCheckedForAngular__update' + this.computeHash([]), () => this.getApplyEditCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getApplyEditCheckedForAngular__update' + this.computeHash([]), () => this.getApplyEditCheckedForAngular__update())
        )).then(__v => this.getApplyEditCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getApplyEditCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getApplyEditChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertApplyEditChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setApplyEditChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertApplyEditChecked(conv_val_$);
        this.setApplyToMonitoring(val_$);
    }

    public hasMessage(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getEditorErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage");
        return val_$;
    }

    private getEditorErrorValueForAngular__CachedResult: string = undefined;
    public getEditorErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorErrorValueForAngular__CachedResult === undefined) {
            this.getEditorErrorValueForAngular__CachedResult = null;
            this.getEditorErrorValueForAngular__update();
        }
        return this.getEditorErrorValueForAngular__CachedResult;
    }

    public getEditorErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getEditorErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getEditorErrorValueForAngular__update' + this.computeHash([]), () => this.getEditorErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorErrorValueForAngular__update' + this.computeHash([]), () => this.getEditorErrorValueForAngular__update())
        )).then(__v => this.getEditorErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasMessage(__regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage"), __regObsToDomainObj, __regObsToStateVar);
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

    public async submit(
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
        if (await this.submit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.submit()));
        }
    }

    public cancel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCancelButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Cancel";
        return val_$;
    }

    private getCancelButtonLabelForAngular__CachedResult: string = undefined;
    public getCancelButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCancelButtonLabelForAngular__CachedResult === undefined) {
            this.getCancelButtonLabelForAngular__CachedResult = null;
            this.getCancelButtonLabelForAngular__update();
        }
        return this.getCancelButtonLabelForAngular__CachedResult;
    }

    public getCancelButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCancelButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCancelButtonLabelForAngular__update' + this.computeHash([]), () => this.getCancelButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCancelButtonLabelForAngular__update' + this.computeHash([]), () => this.getCancelButtonLabelForAngular__update())
        )).then(__v => this.getCancelButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCancelButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCancelButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public cancelButtonLeftClick(event_$: void) {
        if (this.cancel() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.cancel());
        }
    }

    public getEditorActionsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorActionsHeightForAngular__CachedResult: string = undefined;
    public getEditorActionsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorActionsHeightForAngular__CachedResult === undefined) {
            this.getEditorActionsHeightForAngular__CachedResult = null;
            this.getEditorActionsHeightForAngular__update();
        }
        return this.getEditorActionsHeightForAngular__CachedResult;
    }

    public getEditorActionsHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorActionsHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorActionsHeightForAngular__update' + this.computeHash([]), () => this.getEditorActionsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorActionsHeightForAngular__update' + this.computeHash([]), () => this.getEditorActionsHeightForAngular__update())
        )).then(__v => this.getEditorActionsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorActionsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorActionsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getEditorActionsColGapForAngular__CachedResult: string = undefined;
    public getEditorActionsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorActionsColGapForAngular__CachedResult === undefined) {
            this.getEditorActionsColGapForAngular__CachedResult = null;
            this.getEditorActionsColGapForAngular__update();
        }
        return this.getEditorActionsColGapForAngular__CachedResult;
    }

    public getEditorActionsColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorActionsColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorActionsColGapForAngular__update' + this.computeHash([]), () => this.getEditorActionsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorActionsColGapForAngular__update' + this.computeHash([]), () => this.getEditorActionsColGapForAngular__update())
        )).then(__v => this.getEditorActionsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorActionsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorActionsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorBoxHeightForAngular__CachedResult: string = undefined;
    public getEditorBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorBoxHeightForAngular__CachedResult === undefined) {
            this.getEditorBoxHeightForAngular__CachedResult = null;
            this.getEditorBoxHeightForAngular__update();
        }
        return this.getEditorBoxHeightForAngular__CachedResult;
    }

    public getEditorBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorBoxHeightForAngular__update' + this.computeHash([]), () => this.getEditorBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorBoxHeightForAngular__update' + this.computeHash([]), () => this.getEditorBoxHeightForAngular__update())
        )).then(__v => this.getEditorBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorBoxRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getEditorBoxRowGapForAngular__CachedResult: string = undefined;
    public getEditorBoxRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorBoxRowGapForAngular__CachedResult === undefined) {
            this.getEditorBoxRowGapForAngular__CachedResult = null;
            this.getEditorBoxRowGapForAngular__update();
        }
        return this.getEditorBoxRowGapForAngular__CachedResult;
    }

    public getEditorBoxRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorBoxRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorBoxRowGapForAngular__update' + this.computeHash([]), () => this.getEditorBoxRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorBoxRowGapForAngular__update' + this.computeHash([]), () => this.getEditorBoxRowGapForAngular__update())
        )).then(__v => this.getEditorBoxRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorBoxRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorBoxRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    initFormMessage() {
        if (!this._formMessageSetExternally){
            this.setFormMessage("");
        }
    }

    initApplyToMonitoring() {
        if (!this._applyToMonitoringSetExternally){
            this.setApplyToMonitoring(false);
        }
        this.initFormMessage();
    }

    initIntervalUnit() {
        if (!this._intervalUnitSetExternally){
            this.setIntervalUnit("WEEKS");
        }
        this.initApplyToMonitoring();
    }

    initInterval() {
        if (!this._intervalSetExternally){
            this.setInterval("");
        }
        this.initIntervalUnit();
    }

    initDurationUnit() {
        if (!this._durationUnitSetExternally){
            this.setDurationUnit("MINUTES");
        }
        this.initInterval();
    }

    initDuration() {
        if (!this._durationSetExternally){
            this.setDuration("");
        }
        this.initDurationUnit();
    }

    initStartTime() {
        if (!this._startTimeSetExternally){
            this.setStartTime("");
        }
        this.initDuration();
    }

    initStartDate() {
        if (!this._startDateSetExternally){
            this.setStartDate("");
        }
        this.initStartTime();
    }

    initMachine() {
        if (!this._machineSetExternally){
            this.setMachine("");
        }
        this.initStartDate();
    }

    initDescription() {
        if (!this._descriptionSetExternally){
            this.setDescription("");
        }
        this.initMachine();
    }

    initClosed() {
        if (!this._closedSetExternally){
        }
        this.initDescription();
    }

    async initSchedule() {
        if (!this._scheduleSetExternally){
            if (this.gui_scheduling_ScheduleEditor_schedule_RoutingId != null){
                this.setScheduleInternal((await DtpsManager.getScheduleSure(this.gui_scheduling_ScheduleEditor_schedule_RoutingId)));
            } else {
                this.setScheduleInternal((await DtpsManager.scheduleBuilder()));
            }
        }
        this.initClosed();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
ScheduleEditorTOP["__class"] = "gui.scheduling.ScheduleEditorTOP";



