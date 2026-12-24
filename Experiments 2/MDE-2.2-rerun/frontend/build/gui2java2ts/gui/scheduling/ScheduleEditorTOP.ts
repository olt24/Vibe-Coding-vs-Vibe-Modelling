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

    /*private*/ _done: (p1: void) => void;

    _doneSetExternally: boolean;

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

    /*private*/ _repeatEvery: string;

    _repeatEverySetExternally: boolean;

    /*private*/ _repeatUnit: string;

    _repeatUnitSetExternally: boolean;

    /*private*/ _applyToMonitoring: boolean;

    _applyToMonitoringSetExternally: boolean;

    /*private*/ _timeWasPicked: boolean;

    _timeWasPickedSetExternally: boolean;

    /*private*/ _problem: string;

    _problemSetExternally: boolean;

    public constructor() {
        if (this._schedule === undefined) { this._schedule = null; }
        this._scheduleSetExternally = false;
        if (this.gui_scheduling_ScheduleEditor_schedule_RoutingId === undefined) { this.gui_scheduling_ScheduleEditor_schedule_RoutingId = null; }
        if (this._done === undefined) { this._done = null; }
        this._doneSetExternally = false;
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
        if (this._repeatEvery === undefined) { this._repeatEvery = null; }
        this._repeatEverySetExternally = false;
        if (this._repeatUnit === undefined) { this._repeatUnit = null; }
        this._repeatUnitSetExternally = false;
        if (this._applyToMonitoring === undefined) { this._applyToMonitoring = null; }
        this._applyToMonitoringSetExternally = false;
        if (this._timeWasPicked === undefined) { this._timeWasPicked = null; }
        this._timeWasPickedSetExternally = false;
        if (this._problem === undefined) { this._problem = null; }
        this._problemSetExternally = false;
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

    public getDone(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._done));
    }

    private getDoneForAngular__CachedResult: (p1: void) => void = undefined;
    public getDoneForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDoneForAngular__CachedResult === undefined) {
            this.getDoneForAngular__CachedResult = null;
            this.getDoneForAngular__update();
        }
        return this.getDoneForAngular__CachedResult;
    }

    public getDoneForAngular__update(): void {
        
        Promise.resolve(this.getDoneForAngular(
            this.createDomainObserverRegisterFunction('getDoneForAngular__update' + this.computeHash([]), () => this.getDoneForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDoneForAngular__update' + this.computeHash([]), () => this.getDoneForAngular__update())
        )).then(__v => this.getDoneForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDoneForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getDone(), "_done")));
    }

    public notifyDoneObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_done", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getDoneForAngular__update();
    }

    public setDone(val: (p1: void) => void) {
        this._doneSetExternally = true;
        this._done = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyDoneObservers();
    }

    setDoneInternal(val: (p1: void) => void) {
        this._done = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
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

    public getRepeatEvery(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._repeatEvery;
    }

    private getRepeatEveryForAngular__CachedResult: string = undefined;
    public getRepeatEveryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatEveryForAngular__CachedResult === undefined) {
            this.getRepeatEveryForAngular__CachedResult = null;
            this.getRepeatEveryForAngular__update();
        }
        return this.getRepeatEveryForAngular__CachedResult;
    }

    public getRepeatEveryForAngular__update(): void {
        
        Promise.resolve(this.getRepeatEveryForAngular(
            this.createDomainObserverRegisterFunction('getRepeatEveryForAngular__update' + this.computeHash([]), () => this.getRepeatEveryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatEveryForAngular__update' + this.computeHash([]), () => this.getRepeatEveryForAngular__update())
        )).then(__v => this.getRepeatEveryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatEveryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRepeatEvery(__regObsToDomainObj, __regObsToStateVar), "_repeatEvery");
    }

    public notifyRepeatEveryObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_repeatEvery", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getRepeatEveryForAngular__update();
    }

    public setRepeatEvery(val: string) {
        this._repeatEverySetExternally = true;
        this._repeatEvery = val;
        this.notifyRepeatEveryObservers();
    }

    setRepeatEveryInternal(val: string) {
        this._repeatEvery = val;
    }

    public getRepeatUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._repeatUnit;
    }

    private getRepeatUnitForAngular__CachedResult: string = undefined;
    public getRepeatUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRepeatUnitForAngular__CachedResult === undefined) {
            this.getRepeatUnitForAngular__CachedResult = null;
            this.getRepeatUnitForAngular__update();
        }
        return this.getRepeatUnitForAngular__CachedResult;
    }

    public getRepeatUnitForAngular__update(): void {
        
        Promise.resolve(this.getRepeatUnitForAngular(
            this.createDomainObserverRegisterFunction('getRepeatUnitForAngular__update' + this.computeHash([]), () => this.getRepeatUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRepeatUnitForAngular__update' + this.computeHash([]), () => this.getRepeatUnitForAngular__update())
        )).then(__v => this.getRepeatUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRepeatUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getRepeatUnit(__regObsToDomainObj, __regObsToStateVar), "_repeatUnit");
    }

    public notifyRepeatUnitObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_repeatUnit", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getRepeatUnitForAngular__update();
    }

    public setRepeatUnit(val: string) {
        this._repeatUnitSetExternally = true;
        this._repeatUnit = val;
        this.notifyRepeatUnitObservers();
    }

    setRepeatUnitInternal(val: string) {
        this._repeatUnit = val;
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

    public isTimeWasPicked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._timeWasPicked;
    }

    private isTimeWasPickedForAngular__CachedResult: boolean = undefined;
    public isTimeWasPickedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isTimeWasPickedForAngular__CachedResult === undefined) {
            this.isTimeWasPickedForAngular__CachedResult = null;
            this.isTimeWasPickedForAngular__update();
        }
        return this.isTimeWasPickedForAngular__CachedResult;
    }

    public isTimeWasPickedForAngular__update(): void {
        
        Promise.resolve(this.isTimeWasPickedForAngular(
            this.createDomainObserverRegisterFunction('isTimeWasPickedForAngular__update' + this.computeHash([]), () => this.isTimeWasPickedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isTimeWasPickedForAngular__update' + this.computeHash([]), () => this.isTimeWasPickedForAngular__update())
        )).then(__v => this.isTimeWasPickedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isTimeWasPickedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isTimeWasPicked(__regObsToDomainObj, __regObsToStateVar), "_timeWasPicked");
    }

    public notifyTimeWasPickedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_timeWasPicked", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.isTimeWasPickedForAngular__update();
    }

    public setTimeWasPicked(val: boolean) {
        this._timeWasPickedSetExternally = true;
        this._timeWasPicked = val;
        this.notifyTimeWasPickedObservers();
    }

    setTimeWasPickedInternal(val: boolean) {
        this._timeWasPicked = val;
    }

    public getProblem(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._problem;
    }

    private getProblemForAngular__CachedResult: string = undefined;
    public getProblemForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemForAngular__CachedResult === undefined) {
            this.getProblemForAngular__CachedResult = null;
            this.getProblemForAngular__update();
        }
        return this.getProblemForAngular__CachedResult;
    }

    public getProblemForAngular__update(): void {
        
        Promise.resolve(this.getProblemForAngular(
            this.createDomainObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemForAngular__update' + this.computeHash([]), () => this.getProblemForAngular__update())
        )).then(__v => this.getProblemForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
    }

    public notifyProblemObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_problem", "gui.scheduling.ScheduleEditor" + this.uniqueIdentifier);
        this.getProblemForAngular__update();
    }

    public setProblem(val: string) {
        this._problemSetExternally = true;
        this._problem = val;
        this.notifyProblemObservers();
    }

    setProblemInternal(val: string) {
        this._problem = val;
    }

    public getEditDescriptionWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22rem";
        return val_$;
    }

    private getEditDescriptionWidthForAngular__CachedResult: string = undefined;
    public getEditDescriptionWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionWidthForAngular__CachedResult === undefined) {
            this.getEditDescriptionWidthForAngular__CachedResult = null;
            this.getEditDescriptionWidthForAngular__update();
        }
        return this.getEditDescriptionWidthForAngular__CachedResult;
    }

    public getEditDescriptionWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionWidthForAngular__update' + this.computeHash([]), () => this.getEditDescriptionWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionWidthForAngular__update' + this.computeHash([]), () => this.getEditDescriptionWidthForAngular__update())
        )).then(__v => this.getEditDescriptionWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDescriptionWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDescriptionLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getEditDescriptionLabelTextForAngular__CachedResult: string = undefined;
    public getEditDescriptionLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionLabelTextForAngular__CachedResult === undefined) {
            this.getEditDescriptionLabelTextForAngular__CachedResult = null;
            this.getEditDescriptionLabelTextForAngular__update();
        }
        return this.getEditDescriptionLabelTextForAngular__CachedResult;
    }

    public getEditDescriptionLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDescriptionLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDescriptionLabelTextForAngular__update())
        )).then(__v => this.getEditDescriptionLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDescriptionLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDescriptionEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
        return val_$;
    }

    private getEditDescriptionEntryForAngular__CachedResult: string = undefined;
    public getEditDescriptionEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDescriptionEntryForAngular__CachedResult === undefined) {
            this.getEditDescriptionEntryForAngular__CachedResult = null;
            this.getEditDescriptionEntryForAngular__update();
        }
        return this.getEditDescriptionEntryForAngular__CachedResult;
    }

    public getEditDescriptionEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDescriptionEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDescriptionEntryForAngular__update' + this.computeHash([]), () => this.getEditDescriptionEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDescriptionEntryForAngular__update' + this.computeHash([]), () => this.getEditDescriptionEntryForAngular__update())
        )).then(__v => this.getEditDescriptionEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDescriptionEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDescriptionEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDescriptionEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDescriptionEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDescriptionEntry(conv_val_$);
        this.setDescription(val_$);
    }

    public async machineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getEditMachineWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getEditMachineWidthForAngular__CachedResult: string = undefined;
    public getEditMachineWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineWidthForAngular__CachedResult === undefined) {
            this.getEditMachineWidthForAngular__CachedResult = null;
            this.getEditMachineWidthForAngular__update();
        }
        return this.getEditMachineWidthForAngular__CachedResult;
    }

    public getEditMachineWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineWidthForAngular__update' + this.computeHash([]), () => this.getEditMachineWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineWidthForAngular__update' + this.computeHash([]), () => this.getEditMachineWidthForAngular__update())
        )).then(__v => this.getEditMachineWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditMachineLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getEditMachineLabelTextForAngular__CachedResult: string = undefined;
    public getEditMachineLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineLabelTextForAngular__CachedResult === undefined) {
            this.getEditMachineLabelTextForAngular__CachedResult = null;
            this.getEditMachineLabelTextForAngular__update();
        }
        return this.getEditMachineLabelTextForAngular__CachedResult;
    }

    public getEditMachineLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineLabelTextForAngular__update' + this.computeHash([]), () => this.getEditMachineLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineLabelTextForAngular__update' + this.computeHash([]), () => this.getEditMachineLabelTextForAngular__update())
        )).then(__v => this.getEditMachineLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.machineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditMachineOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditMachineOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineOptionsForAngular__CachedResult === undefined) {
            this.getEditMachineOptionsForAngular__CachedResult = null;
            this.getEditMachineOptionsForAngular__update();
        }
        return this.getEditMachineOptionsForAngular__CachedResult;
    }

    public getEditMachineOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineOptionsForAngular__update' + this.computeHash([]), () => this.getEditMachineOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineOptionsForAngular__update' + this.computeHash([]), () => this.getEditMachineOptionsForAngular__update())
        )).then(__v => this.getEditMachineOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditMachineOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditMachineOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditMachineEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        return val_$;
    }

    private getEditMachineEntryForAngular__CachedResult: string = undefined;
    public getEditMachineEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditMachineEntryForAngular__CachedResult === undefined) {
            this.getEditMachineEntryForAngular__CachedResult = null;
            this.getEditMachineEntryForAngular__update();
        }
        return this.getEditMachineEntryForAngular__CachedResult;
    }

    public getEditMachineEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditMachineEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditMachineEntryForAngular__update' + this.computeHash([]), () => this.getEditMachineEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditMachineEntryForAngular__update' + this.computeHash([]), () => this.getEditMachineEntryForAngular__update())
        )).then(__v => this.getEditMachineEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditMachineEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditMachineEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditMachineEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditMachineEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditMachineEntry(conv_val_$);
        this.setMachine(val_$);
    }

    public getEditorWhatColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getEditorWhatColGapForAngular__CachedResult: string = undefined;
    public getEditorWhatColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhatColGapForAngular__CachedResult === undefined) {
            this.getEditorWhatColGapForAngular__CachedResult = null;
            this.getEditorWhatColGapForAngular__update();
        }
        return this.getEditorWhatColGapForAngular__CachedResult;
    }

    public getEditorWhatColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhatColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhatColGapForAngular__update' + this.computeHash([]), () => this.getEditorWhatColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhatColGapForAngular__update' + this.computeHash([]), () => this.getEditorWhatColGapForAngular__update())
        )).then(__v => this.getEditorWhatColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhatColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhatColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhatRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditorWhatRowGapForAngular__CachedResult: string = undefined;
    public getEditorWhatRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhatRowGapForAngular__CachedResult === undefined) {
            this.getEditorWhatRowGapForAngular__CachedResult = null;
            this.getEditorWhatRowGapForAngular__update();
        }
        return this.getEditorWhatRowGapForAngular__CachedResult;
    }

    public getEditorWhatRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhatRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhatRowGapForAngular__update' + this.computeHash([]), () => this.getEditorWhatRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhatRowGapForAngular__update' + this.computeHash([]), () => this.getEditorWhatRowGapForAngular__update())
        )).then(__v => this.getEditorWhatRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhatRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhatRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhatWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditorWhatWrapForAngular__CachedResult: string = undefined;
    public getEditorWhatWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhatWrapForAngular__CachedResult === undefined) {
            this.getEditorWhatWrapForAngular__CachedResult = null;
            this.getEditorWhatWrapForAngular__update();
        }
        return this.getEditorWhatWrapForAngular__CachedResult;
    }

    public getEditorWhatWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhatWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhatWrapForAngular__update' + this.computeHash([]), () => this.getEditorWhatWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhatWrapForAngular__update' + this.computeHash([]), () => this.getEditorWhatWrapForAngular__update())
        )).then(__v => this.getEditorWhatWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhatWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhatWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhatHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorWhatHeightForAngular__CachedResult: string = undefined;
    public getEditorWhatHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhatHeightForAngular__CachedResult === undefined) {
            this.getEditorWhatHeightForAngular__CachedResult = null;
            this.getEditorWhatHeightForAngular__update();
        }
        return this.getEditorWhatHeightForAngular__CachedResult;
    }

    public getEditorWhatHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhatHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhatHeightForAngular__update' + this.computeHash([]), () => this.getEditorWhatHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhatHeightForAngular__update' + this.computeHash([]), () => this.getEditorWhatHeightForAngular__update())
        )).then(__v => this.getEditorWhatHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhatHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhatHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12rem";
        return val_$;
    }

    private getEditDateWidthForAngular__CachedResult: string = undefined;
    public getEditDateWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateWidthForAngular__CachedResult === undefined) {
            this.getEditDateWidthForAngular__CachedResult = null;
            this.getEditDateWidthForAngular__update();
        }
        return this.getEditDateWidthForAngular__CachedResult;
    }

    public getEditDateWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDateWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDateWidthForAngular__update' + this.computeHash([]), () => this.getEditDateWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateWidthForAngular__update' + this.computeHash([]), () => this.getEditDateWidthForAngular__update())
        )).then(__v => this.getEditDateWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getEditDateLabelTextForAngular__CachedResult: string = undefined;
    public getEditDateLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateLabelTextForAngular__CachedResult === undefined) {
            this.getEditDateLabelTextForAngular__CachedResult = null;
            this.getEditDateLabelTextForAngular__update();
        }
        return this.getEditDateLabelTextForAngular__CachedResult;
    }

    public getEditDateLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDateLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDateLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDateLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDateLabelTextForAngular__update())
        )).then(__v => this.getEditDateLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getEditDateInputTypeForAngular__CachedResult: string = undefined;
    public getEditDateInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateInputTypeForAngular__CachedResult === undefined) {
            this.getEditDateInputTypeForAngular__CachedResult = null;
            this.getEditDateInputTypeForAngular__update();
        }
        return this.getEditDateInputTypeForAngular__CachedResult;
    }

    public getEditDateInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditDateInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditDateInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDateInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDateInputTypeForAngular__update())
        )).then(__v => this.getEditDateInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDateEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        return val_$;
    }

    private getEditDateEntryForAngular__CachedResult: string = undefined;
    public getEditDateEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDateEntryForAngular__CachedResult === undefined) {
            this.getEditDateEntryForAngular__CachedResult = null;
            this.getEditDateEntryForAngular__update();
        }
        return this.getEditDateEntryForAngular__CachedResult;
    }

    public getEditDateEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDateEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDateEntryForAngular__update' + this.computeHash([]), () => this.getEditDateEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDateEntryForAngular__update' + this.computeHash([]), () => this.getEditDateEntryForAngular__update())
        )).then(__v => this.getEditDateEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDateEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDateEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDateEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDateEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDateEntry(conv_val_$);
        this.setStartDate(val_$);
    }

    public getEditTimeWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getEditTimeWidthForAngular__CachedResult: string = undefined;
    public getEditTimeWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeWidthForAngular__CachedResult === undefined) {
            this.getEditTimeWidthForAngular__CachedResult = null;
            this.getEditTimeWidthForAngular__update();
        }
        return this.getEditTimeWidthForAngular__CachedResult;
    }

    public getEditTimeWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeWidthForAngular__update' + this.computeHash([]), () => this.getEditTimeWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeWidthForAngular__update' + this.computeHash([]), () => this.getEditTimeWidthForAngular__update())
        )).then(__v => this.getEditTimeWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start time";
        return val_$;
    }

    private getEditTimeLabelTextForAngular__CachedResult: string = undefined;
    public getEditTimeLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeLabelTextForAngular__CachedResult === undefined) {
            this.getEditTimeLabelTextForAngular__CachedResult = null;
            this.getEditTimeLabelTextForAngular__update();
        }
        return this.getEditTimeLabelTextForAngular__CachedResult;
    }

    public getEditTimeLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeLabelTextForAngular__update' + this.computeHash([]), () => this.getEditTimeLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeLabelTextForAngular__update' + this.computeHash([]), () => this.getEditTimeLabelTextForAngular__update())
        )).then(__v => this.getEditTimeLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "time";
        return val_$;
    }

    private getEditTimeInputTypeForAngular__CachedResult: string = undefined;
    public getEditTimeInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeInputTypeForAngular__CachedResult === undefined) {
            this.getEditTimeInputTypeForAngular__CachedResult = null;
            this.getEditTimeInputTypeForAngular__update();
        }
        return this.getEditTimeInputTypeForAngular__CachedResult;
    }

    public getEditTimeInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeInputTypeForAngular__update' + this.computeHash([]), () => this.getEditTimeInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeInputTypeForAngular__update' + this.computeHash([]), () => this.getEditTimeInputTypeForAngular__update())
        )).then(__v => this.getEditTimeInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditTimeEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartTime(__regObsToDomainObj, __regObsToStateVar), "_startTime");
        return val_$;
    }

    private getEditTimeEntryForAngular__CachedResult: string = undefined;
    public getEditTimeEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditTimeEntryForAngular__CachedResult === undefined) {
            this.getEditTimeEntryForAngular__CachedResult = null;
            this.getEditTimeEntryForAngular__update();
        }
        return this.getEditTimeEntryForAngular__CachedResult;
    }

    public getEditTimeEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditTimeEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditTimeEntryForAngular__update' + this.computeHash([]), () => this.getEditTimeEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditTimeEntryForAngular__update' + this.computeHash([]), () => this.getEditTimeEntryForAngular__update())
        )).then(__v => this.getEditTimeEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditTimeEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditTimeEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditTimeEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditTimeEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditTimeEntry(conv_val_$);
        this.setStartTime(val_$);
    }

    public getEditorWhenColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getEditorWhenColGapForAngular__CachedResult: string = undefined;
    public getEditorWhenColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhenColGapForAngular__CachedResult === undefined) {
            this.getEditorWhenColGapForAngular__CachedResult = null;
            this.getEditorWhenColGapForAngular__update();
        }
        return this.getEditorWhenColGapForAngular__CachedResult;
    }

    public getEditorWhenColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhenColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhenColGapForAngular__update' + this.computeHash([]), () => this.getEditorWhenColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhenColGapForAngular__update' + this.computeHash([]), () => this.getEditorWhenColGapForAngular__update())
        )).then(__v => this.getEditorWhenColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhenColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhenColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhenRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditorWhenRowGapForAngular__CachedResult: string = undefined;
    public getEditorWhenRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhenRowGapForAngular__CachedResult === undefined) {
            this.getEditorWhenRowGapForAngular__CachedResult = null;
            this.getEditorWhenRowGapForAngular__update();
        }
        return this.getEditorWhenRowGapForAngular__CachedResult;
    }

    public getEditorWhenRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhenRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhenRowGapForAngular__update' + this.computeHash([]), () => this.getEditorWhenRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhenRowGapForAngular__update' + this.computeHash([]), () => this.getEditorWhenRowGapForAngular__update())
        )).then(__v => this.getEditorWhenRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhenRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhenRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhenWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditorWhenWrapForAngular__CachedResult: string = undefined;
    public getEditorWhenWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhenWrapForAngular__CachedResult === undefined) {
            this.getEditorWhenWrapForAngular__CachedResult = null;
            this.getEditorWhenWrapForAngular__update();
        }
        return this.getEditorWhenWrapForAngular__CachedResult;
    }

    public getEditorWhenWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhenWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhenWrapForAngular__update' + this.computeHash([]), () => this.getEditorWhenWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhenWrapForAngular__update' + this.computeHash([]), () => this.getEditorWhenWrapForAngular__update())
        )).then(__v => this.getEditorWhenWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhenWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhenWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorWhenHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorWhenHeightForAngular__CachedResult: string = undefined;
    public getEditorWhenHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorWhenHeightForAngular__CachedResult === undefined) {
            this.getEditorWhenHeightForAngular__CachedResult = null;
            this.getEditorWhenHeightForAngular__update();
        }
        return this.getEditorWhenHeightForAngular__CachedResult;
    }

    public getEditorWhenHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorWhenHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorWhenHeightForAngular__update' + this.computeHash([]), () => this.getEditorWhenHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorWhenHeightForAngular__update' + this.computeHash([]), () => this.getEditorWhenHeightForAngular__update())
        )).then(__v => this.getEditorWhenHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorWhenHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorWhenHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getEditDurationWidthForAngular__CachedResult: string = undefined;
    public getEditDurationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationWidthForAngular__CachedResult === undefined) {
            this.getEditDurationWidthForAngular__CachedResult = null;
            this.getEditDurationWidthForAngular__update();
        }
        return this.getEditDurationWidthForAngular__CachedResult;
    }

    public getEditDurationWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationWidthForAngular__update())
        )).then(__v => this.getEditDurationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getEditDurationLabelTextForAngular__CachedResult: string = undefined;
    public getEditDurationLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationLabelTextForAngular__CachedResult === undefined) {
            this.getEditDurationLabelTextForAngular__CachedResult = null;
            this.getEditDurationLabelTextForAngular__update();
        }
        return this.getEditDurationLabelTextForAngular__CachedResult;
    }

    public getEditDurationLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationLabelTextForAngular__update())
        )).then(__v => this.getEditDurationLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getEditDurationInputTypeForAngular__CachedResult: string = undefined;
    public getEditDurationInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationInputTypeForAngular__CachedResult === undefined) {
            this.getEditDurationInputTypeForAngular__CachedResult = null;
            this.getEditDurationInputTypeForAngular__update();
        }
        return this.getEditDurationInputTypeForAngular__CachedResult;
    }

    public getEditDurationInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDurationInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationInputTypeForAngular__update' + this.computeHash([]), () => this.getEditDurationInputTypeForAngular__update())
        )).then(__v => this.getEditDurationInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        return val_$;
    }

    private getEditDurationEntryForAngular__CachedResult: string = undefined;
    public getEditDurationEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationEntryForAngular__CachedResult === undefined) {
            this.getEditDurationEntryForAngular__CachedResult = null;
            this.getEditDurationEntryForAngular__update();
        }
        return this.getEditDurationEntryForAngular__CachedResult;
    }

    public getEditDurationEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationEntryForAngular__update())
        )).then(__v => this.getEditDurationEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDurationEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDurationEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDurationEntry(conv_val_$);
        this.setDuration(val_$);
    }

    public async durationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getEditDurationUnitWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditDurationUnitWidthForAngular__CachedResult: string = undefined;
    public getEditDurationUnitWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitWidthForAngular__CachedResult === undefined) {
            this.getEditDurationUnitWidthForAngular__CachedResult = null;
            this.getEditDurationUnitWidthForAngular__update();
        }
        return this.getEditDurationUnitWidthForAngular__CachedResult;
    }

    public getEditDurationUnitWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitWidthForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitWidthForAngular__update())
        )).then(__v => this.getEditDurationUnitWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditDurationUnitLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Unit of duration";
        return val_$;
    }

    private getEditDurationUnitLabelTextForAngular__CachedResult: string = undefined;
    public getEditDurationUnitLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitLabelTextForAngular__CachedResult === undefined) {
            this.getEditDurationUnitLabelTextForAngular__CachedResult = null;
            this.getEditDurationUnitLabelTextForAngular__update();
        }
        return this.getEditDurationUnitLabelTextForAngular__CachedResult;
    }

    public getEditDurationUnitLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitLabelTextForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitLabelTextForAngular__update())
        )).then(__v => this.getEditDurationUnitLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.durationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditDurationUnitOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditDurationUnitOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitOptionsForAngular__CachedResult === undefined) {
            this.getEditDurationUnitOptionsForAngular__CachedResult = null;
            this.getEditDurationUnitOptionsForAngular__update();
        }
        return this.getEditDurationUnitOptionsForAngular__CachedResult;
    }

    public getEditDurationUnitOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitOptionsForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitOptionsForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitOptionsForAngular__update())
        )).then(__v => this.getEditDurationUnitOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditDurationUnitOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditDurationUnitOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditDurationUnitEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        return val_$;
    }

    private getEditDurationUnitEntryForAngular__CachedResult: string = undefined;
    public getEditDurationUnitEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditDurationUnitEntryForAngular__CachedResult === undefined) {
            this.getEditDurationUnitEntryForAngular__CachedResult = null;
            this.getEditDurationUnitEntryForAngular__update();
        }
        return this.getEditDurationUnitEntryForAngular__CachedResult;
    }

    public getEditDurationUnitEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditDurationUnitEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditDurationUnitEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditDurationUnitEntryForAngular__update' + this.computeHash([]), () => this.getEditDurationUnitEntryForAngular__update())
        )).then(__v => this.getEditDurationUnitEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditDurationUnitEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditDurationUnitEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditDurationUnitEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditDurationUnitEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditDurationUnitEntry(conv_val_$);
        this.setDurationUnit(val_$);
    }

    public getEditEveryWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getEditEveryWidthForAngular__CachedResult: string = undefined;
    public getEditEveryWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryWidthForAngular__CachedResult === undefined) {
            this.getEditEveryWidthForAngular__CachedResult = null;
            this.getEditEveryWidthForAngular__update();
        }
        return this.getEditEveryWidthForAngular__CachedResult;
    }

    public getEditEveryWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryWidthForAngular__update' + this.computeHash([]), () => this.getEditEveryWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryWidthForAngular__update' + this.computeHash([]), () => this.getEditEveryWidthForAngular__update())
        )).then(__v => this.getEditEveryWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditEveryLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Repeat every";
        return val_$;
    }

    private getEditEveryLabelTextForAngular__CachedResult: string = undefined;
    public getEditEveryLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryLabelTextForAngular__CachedResult === undefined) {
            this.getEditEveryLabelTextForAngular__CachedResult = null;
            this.getEditEveryLabelTextForAngular__update();
        }
        return this.getEditEveryLabelTextForAngular__CachedResult;
    }

    public getEditEveryLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryLabelTextForAngular__update' + this.computeHash([]), () => this.getEditEveryLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryLabelTextForAngular__update' + this.computeHash([]), () => this.getEditEveryLabelTextForAngular__update())
        )).then(__v => this.getEditEveryLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditEveryInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getEditEveryInputTypeForAngular__CachedResult: string = undefined;
    public getEditEveryInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryInputTypeForAngular__CachedResult === undefined) {
            this.getEditEveryInputTypeForAngular__CachedResult = null;
            this.getEditEveryInputTypeForAngular__update();
        }
        return this.getEditEveryInputTypeForAngular__CachedResult;
    }

    public getEditEveryInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryInputTypeForAngular__update' + this.computeHash([]), () => this.getEditEveryInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryInputTypeForAngular__update' + this.computeHash([]), () => this.getEditEveryInputTypeForAngular__update())
        )).then(__v => this.getEditEveryInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditEveryEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRepeatEvery(__regObsToDomainObj, __regObsToStateVar), "_repeatEvery");
        return val_$;
    }

    private getEditEveryEntryForAngular__CachedResult: string = undefined;
    public getEditEveryEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditEveryEntryForAngular__CachedResult === undefined) {
            this.getEditEveryEntryForAngular__CachedResult = null;
            this.getEditEveryEntryForAngular__update();
        }
        return this.getEditEveryEntryForAngular__CachedResult;
    }

    public getEditEveryEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditEveryEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditEveryEntryForAngular__update' + this.computeHash([]), () => this.getEditEveryEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditEveryEntryForAngular__update' + this.computeHash([]), () => this.getEditEveryEntryForAngular__update())
        )).then(__v => this.getEditEveryEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditEveryEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditEveryEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditEveryEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditEveryEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditEveryEntry(conv_val_$);
        this.setRepeatEvery(val_$);
    }

    public async repeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getEditRepeatUnitWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10rem";
        return val_$;
    }

    private getEditRepeatUnitWidthForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitWidthForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitWidthForAngular__CachedResult = null;
            this.getEditRepeatUnitWidthForAngular__update();
        }
        return this.getEditRepeatUnitWidthForAngular__CachedResult;
    }

    public getEditRepeatUnitWidthForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitWidthForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitWidthForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitWidthForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitWidthForAngular__update())
        )).then(__v => this.getEditRepeatUnitWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditRepeatUnitLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Unit of interval";
        return val_$;
    }

    private getEditRepeatUnitLabelTextForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitLabelTextForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitLabelTextForAngular__CachedResult = null;
            this.getEditRepeatUnitLabelTextForAngular__update();
        }
        return this.getEditRepeatUnitLabelTextForAngular__CachedResult;
    }

    public getEditRepeatUnitLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitLabelTextForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitLabelTextForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitLabelTextForAngular__update())
        )).then(__v => this.getEditRepeatUnitLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEditRepeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.repeatUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getEditRepeatUnitOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getEditRepeatUnitOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitOptionsForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitOptionsForAngular__CachedResult = null;
            this.getEditRepeatUnitOptionsForAngular__update();
        }
        return this.getEditRepeatUnitOptionsForAngular__CachedResult;
    }

    public getEditRepeatUnitOptionsForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitOptionsForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitOptionsForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitOptionsForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitOptionsForAngular__update())
        )).then(__v => this.getEditRepeatUnitOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEditRepeatUnitOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getEditRepeatUnitOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getEditRepeatUnitEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRepeatUnit(__regObsToDomainObj, __regObsToStateVar), "_repeatUnit");
        return val_$;
    }

    private getEditRepeatUnitEntryForAngular__CachedResult: string = undefined;
    public getEditRepeatUnitEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditRepeatUnitEntryForAngular__CachedResult === undefined) {
            this.getEditRepeatUnitEntryForAngular__CachedResult = null;
            this.getEditRepeatUnitEntryForAngular__update();
        }
        return this.getEditRepeatUnitEntryForAngular__CachedResult;
    }

    public getEditRepeatUnitEntryForAngular__update(): void {
        
        Promise.resolve(this.getEditRepeatUnitEntryForAngular(
            this.createDomainObserverRegisterFunction('getEditRepeatUnitEntryForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditRepeatUnitEntryForAngular__update' + this.computeHash([]), () => this.getEditRepeatUnitEntryForAngular__update())
        )).then(__v => this.getEditRepeatUnitEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditRepeatUnitEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditRepeatUnitEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditRepeatUnitEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setEditRepeatUnitEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertEditRepeatUnitEntry(conv_val_$);
        this.setRepeatUnit(val_$);
    }

    public getEditorHowLongColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getEditorHowLongColGapForAngular__CachedResult: string = undefined;
    public getEditorHowLongColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorHowLongColGapForAngular__CachedResult === undefined) {
            this.getEditorHowLongColGapForAngular__CachedResult = null;
            this.getEditorHowLongColGapForAngular__update();
        }
        return this.getEditorHowLongColGapForAngular__CachedResult;
    }

    public getEditorHowLongColGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorHowLongColGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorHowLongColGapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorHowLongColGapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongColGapForAngular__update())
        )).then(__v => this.getEditorHowLongColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorHowLongColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorHowLongColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorHowLongRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditorHowLongRowGapForAngular__CachedResult: string = undefined;
    public getEditorHowLongRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorHowLongRowGapForAngular__CachedResult === undefined) {
            this.getEditorHowLongRowGapForAngular__CachedResult = null;
            this.getEditorHowLongRowGapForAngular__update();
        }
        return this.getEditorHowLongRowGapForAngular__CachedResult;
    }

    public getEditorHowLongRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorHowLongRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorHowLongRowGapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorHowLongRowGapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongRowGapForAngular__update())
        )).then(__v => this.getEditorHowLongRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorHowLongRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorHowLongRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorHowLongWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditorHowLongWrapForAngular__CachedResult: string = undefined;
    public getEditorHowLongWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorHowLongWrapForAngular__CachedResult === undefined) {
            this.getEditorHowLongWrapForAngular__CachedResult = null;
            this.getEditorHowLongWrapForAngular__update();
        }
        return this.getEditorHowLongWrapForAngular__CachedResult;
    }

    public getEditorHowLongWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditorHowLongWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditorHowLongWrapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorHowLongWrapForAngular__update' + this.computeHash([]), () => this.getEditorHowLongWrapForAngular__update())
        )).then(__v => this.getEditorHowLongWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorHowLongWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorHowLongWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorHowLongHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorHowLongHeightForAngular__CachedResult: string = undefined;
    public getEditorHowLongHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorHowLongHeightForAngular__CachedResult === undefined) {
            this.getEditorHowLongHeightForAngular__CachedResult = null;
            this.getEditorHowLongHeightForAngular__update();
        }
        return this.getEditorHowLongHeightForAngular__CachedResult;
    }

    public getEditorHowLongHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorHowLongHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorHowLongHeightForAngular__update' + this.computeHash([]), () => this.getEditorHowLongHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorHowLongHeightForAngular__update' + this.computeHash([]), () => this.getEditorHowLongHeightForAngular__update())
        )).then(__v => this.getEditorHowLongHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorHowLongHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorHowLongHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public pickSlot(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: string) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSlotSuggestionsDuration(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        return val_$;
    }

    private getSlotSuggestionsDurationForAngular__CachedResult: string = undefined;
    public getSlotSuggestionsDurationForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotSuggestionsDurationForAngular__CachedResult === undefined) {
            this.getSlotSuggestionsDurationForAngular__CachedResult = null;
            this.getSlotSuggestionsDurationForAngular__update();
        }
        return this.getSlotSuggestionsDurationForAngular__CachedResult;
    }

    public getSlotSuggestionsDurationForAngular__update(): void {
        
        Promise.resolve(this.getSlotSuggestionsDurationForAngular(
            this.createDomainObserverRegisterFunction('getSlotSuggestionsDurationForAngular__update' + this.computeHash([]), () => this.getSlotSuggestionsDurationForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotSuggestionsDurationForAngular__update' + this.computeHash([]), () => this.getSlotSuggestionsDurationForAngular__update())
        )).then(__v => this.getSlotSuggestionsDurationForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotSuggestionsDurationForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotSuggestionsDuration(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotSuggestionsDurationUnit(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        return val_$;
    }

    private getSlotSuggestionsDurationUnitForAngular__CachedResult: string = undefined;
    public getSlotSuggestionsDurationUnitForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotSuggestionsDurationUnitForAngular__CachedResult === undefined) {
            this.getSlotSuggestionsDurationUnitForAngular__CachedResult = null;
            this.getSlotSuggestionsDurationUnitForAngular__update();
        }
        return this.getSlotSuggestionsDurationUnitForAngular__CachedResult;
    }

    public getSlotSuggestionsDurationUnitForAngular__update(): void {
        
        Promise.resolve(this.getSlotSuggestionsDurationUnitForAngular(
            this.createDomainObserverRegisterFunction('getSlotSuggestionsDurationUnitForAngular__update' + this.computeHash([]), () => this.getSlotSuggestionsDurationUnitForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotSuggestionsDurationUnitForAngular__update' + this.computeHash([]), () => this.getSlotSuggestionsDurationUnitForAngular__update())
        )).then(__v => this.getSlotSuggestionsDurationUnitForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotSuggestionsDurationUnitForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotSuggestionsDurationUnit(__regObsToDomainObj, __regObsToStateVar);
    }

    public slotSuggestionsPicked(event_$: string) {
        if (this.pickSlot() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pickSlot());
        }
    }

    public getEditApplyLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Apply to monitoring";
        return val_$;
    }

    private getEditApplyLabelTextForAngular__CachedResult: string = undefined;
    public getEditApplyLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditApplyLabelTextForAngular__CachedResult === undefined) {
            this.getEditApplyLabelTextForAngular__CachedResult = null;
            this.getEditApplyLabelTextForAngular__update();
        }
        return this.getEditApplyLabelTextForAngular__CachedResult;
    }

    public getEditApplyLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getEditApplyLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getEditApplyLabelTextForAngular__update' + this.computeHash([]), () => this.getEditApplyLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditApplyLabelTextForAngular__update' + this.computeHash([]), () => this.getEditApplyLabelTextForAngular__update())
        )).then(__v => this.getEditApplyLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditApplyLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditApplyLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditApplyChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isApplyToMonitoring(__regObsToDomainObj, __regObsToStateVar), "_applyToMonitoring");
        return val_$;
    }

    private getEditApplyCheckedForAngular__CachedResult: boolean = undefined;
    public getEditApplyCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditApplyCheckedForAngular__CachedResult === undefined) {
            this.getEditApplyCheckedForAngular__CachedResult = null;
            this.getEditApplyCheckedForAngular__update();
        }
        return this.getEditApplyCheckedForAngular__CachedResult;
    }

    public getEditApplyCheckedForAngular__update(): void {
        
        Promise.resolve(this.getEditApplyCheckedForAngular(
            this.createDomainObserverRegisterFunction('getEditApplyCheckedForAngular__update' + this.computeHash([]), () => this.getEditApplyCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditApplyCheckedForAngular__update' + this.computeHash([]), () => this.getEditApplyCheckedForAngular__update())
        )).then(__v => this.getEditApplyCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditApplyCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getEditApplyChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertEditApplyChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setEditApplyChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertEditApplyChecked(conv_val_$);
        this.setApplyToMonitoring(val_$);
    }

    public hasProblem(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getEditorProblemValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
        return val_$;
    }

    private getEditorProblemValueForAngular__CachedResult: string = undefined;
    public getEditorProblemValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorProblemValueForAngular__CachedResult === undefined) {
            this.getEditorProblemValueForAngular__CachedResult = null;
            this.getEditorProblemValueForAngular__update();
        }
        return this.getEditorProblemValueForAngular__CachedResult;
    }

    public getEditorProblemValueForAngular__update(): void {
        
        Promise.resolve(this.getEditorProblemValueForAngular(
            this.createDomainObserverRegisterFunction('getEditorProblemValueForAngular__update' + this.computeHash([]), () => this.getEditorProblemValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorProblemValueForAngular__update' + this.computeHash([]), () => this.getEditorProblemValueForAngular__update())
        )).then(__v => this.getEditorProblemValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorProblemValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorProblemValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorProblemHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEditorProblemHeightForAngular__CachedResult: string = undefined;
    public getEditorProblemHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorProblemHeightForAngular__CachedResult === undefined) {
            this.getEditorProblemHeightForAngular__CachedResult = null;
            this.getEditorProblemHeightForAngular__update();
        }
        return this.getEditorProblemHeightForAngular__CachedResult;
    }

    public getEditorProblemHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorProblemHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorProblemHeightForAngular__update' + this.computeHash([]), () => this.getEditorProblemHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorProblemHeightForAngular__update' + this.computeHash([]), () => this.getEditorProblemHeightForAngular__update())
        )).then(__v => this.getEditorProblemHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorProblemHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorProblemHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasProblem(__regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem"), __regObsToDomainObj, __regObsToStateVar);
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

    public async saveChanges(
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
        if (await this.saveChanges() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.saveChanges()));
        }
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
        if (this.getDone() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getDone());
        }
    }

    public getEditorActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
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

    public getEditorActionsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEditorActionsRowGapForAngular__CachedResult: string = undefined;
    public getEditorActionsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorActionsRowGapForAngular__CachedResult === undefined) {
            this.getEditorActionsRowGapForAngular__CachedResult = null;
            this.getEditorActionsRowGapForAngular__update();
        }
        return this.getEditorActionsRowGapForAngular__CachedResult;
    }

    public getEditorActionsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorActionsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorActionsRowGapForAngular__update' + this.computeHash([]), () => this.getEditorActionsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorActionsRowGapForAngular__update' + this.computeHash([]), () => this.getEditorActionsRowGapForAngular__update())
        )).then(__v => this.getEditorActionsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorActionsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorActionsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorActionsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getEditorActionsWrapForAngular__CachedResult: string = undefined;
    public getEditorActionsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorActionsWrapForAngular__CachedResult === undefined) {
            this.getEditorActionsWrapForAngular__CachedResult = null;
            this.getEditorActionsWrapForAngular__update();
        }
        return this.getEditorActionsWrapForAngular__CachedResult;
    }

    public getEditorActionsWrapForAngular__update(): void {
        
        Promise.resolve(this.getEditorActionsWrapForAngular(
            this.createDomainObserverRegisterFunction('getEditorActionsWrapForAngular__update' + this.computeHash([]), () => this.getEditorActionsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorActionsWrapForAngular__update' + this.computeHash([]), () => this.getEditorActionsWrapForAngular__update())
        )).then(__v => this.getEditorActionsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorActionsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorActionsWrap(__regObsToDomainObj, __regObsToStateVar);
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

    public getEditorBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getEditorBodyRowGapForAngular__CachedResult: string = undefined;
    public getEditorBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorBodyRowGapForAngular__CachedResult === undefined) {
            this.getEditorBodyRowGapForAngular__CachedResult = null;
            this.getEditorBodyRowGapForAngular__update();
        }
        return this.getEditorBodyRowGapForAngular__CachedResult;
    }

    public getEditorBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEditorBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEditorBodyRowGapForAngular__update' + this.computeHash([]), () => this.getEditorBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorBodyRowGapForAngular__update' + this.computeHash([]), () => this.getEditorBodyRowGapForAngular__update())
        )).then(__v => this.getEditorBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEditorBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEditorBodyHeightForAngular__CachedResult: string = undefined;
    public getEditorBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEditorBodyHeightForAngular__CachedResult === undefined) {
            this.getEditorBodyHeightForAngular__CachedResult = null;
            this.getEditorBodyHeightForAngular__update();
        }
        return this.getEditorBodyHeightForAngular__CachedResult;
    }

    public getEditorBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getEditorBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getEditorBodyHeightForAngular__update' + this.computeHash([]), () => this.getEditorBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEditorBodyHeightForAngular__update' + this.computeHash([]), () => this.getEditorBodyHeightForAngular__update())
        )).then(__v => this.getEditorBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEditorBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEditorBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initProblem() {
        if (!this._problemSetExternally){
            this.setProblem("");
        }
    }

    initTimeWasPicked() {
        if (!this._timeWasPickedSetExternally){
            this.setTimeWasPicked(false);
        }
        this.initProblem();
    }

    initApplyToMonitoring() {
        if (!this._applyToMonitoringSetExternally){
            this.setApplyToMonitoring(false);
        }
        this.initTimeWasPicked();
    }

    initRepeatUnit() {
        if (!this._repeatUnitSetExternally){
            this.setRepeatUnit("WEEKS");
        }
        this.initApplyToMonitoring();
    }

    initRepeatEvery() {
        if (!this._repeatEverySetExternally){
            this.setRepeatEvery("");
        }
        this.initRepeatUnit();
    }

    initDurationUnit() {
        if (!this._durationUnitSetExternally){
            this.setDurationUnit("MINUTES");
        }
        this.initRepeatEvery();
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

    initDone() {
        if (!this._doneSetExternally){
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
        this.initDone();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSchedule();
    }

    public destroy() {
    }
}
ScheduleEditorTOP["__class"] = "gui.scheduling.ScheduleEditorTOP";



