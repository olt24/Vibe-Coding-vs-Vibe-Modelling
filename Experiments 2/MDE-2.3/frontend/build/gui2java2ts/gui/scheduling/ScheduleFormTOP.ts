/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ScheduleFormTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ScheduleFormTOP.nextId++;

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
            let hash: number = ScheduleFormTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _description: string;

    _descriptionSetExternally: boolean;

    /*private*/ _machine: string;

    _machineSetExternally: boolean;

    /*private*/ _startDate: string;

    _startDateSetExternally: boolean;

    /*private*/ _duration: string;

    _durationSetExternally: boolean;

    /*private*/ _durationUnit: string;

    _durationUnitSetExternally: boolean;

    /*private*/ _interval: string;

    _intervalSetExternally: boolean;

    /*private*/ _intervalUnit: string;

    _intervalUnitSetExternally: boolean;

    /*private*/ _formMessage: string;

    _formMessageSetExternally: boolean;

    public constructor() {
        if (this._description === undefined) { this._description = null; }
        this._descriptionSetExternally = false;
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this._startDate === undefined) { this._startDate = null; }
        this._startDateSetExternally = false;
        if (this._duration === undefined) { this._duration = null; }
        this._durationSetExternally = false;
        if (this._durationUnit === undefined) { this._durationUnit = null; }
        this._durationUnitSetExternally = false;
        if (this._interval === undefined) { this._interval = null; }
        this._intervalSetExternally = false;
        if (this._intervalUnit === undefined) { this._intervalUnit = null; }
        this._intervalUnitSetExternally = false;
        if (this._formMessage === undefined) { this._formMessage = null; }
        this._formMessageSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_description", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_startDate", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_duration", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_durationUnit", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_interval", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_intervalUnit", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_formMessage", "gui.scheduling.ScheduleForm" + this.uniqueIdentifier);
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

    public getFormTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New schedule";
        return val_$;
    }

    private getFormTitleValueForAngular__CachedResult: string = undefined;
    public getFormTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormTitleValueForAngular__CachedResult === undefined) {
            this.getFormTitleValueForAngular__CachedResult = null;
            this.getFormTitleValueForAngular__update();
        }
        return this.getFormTitleValueForAngular__CachedResult;
    }

    public getFormTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getFormTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getFormTitleValueForAngular__update' + this.computeHash([]), () => this.getFormTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormTitleValueForAngular__update' + this.computeHash([]), () => this.getFormTitleValueForAngular__update())
        )).then(__v => this.getFormTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Description";
        return val_$;
    }

    private getDescriptionFieldLabelTextForAngular__CachedResult: string = undefined;
    public getDescriptionFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionFieldLabelTextForAngular__CachedResult === undefined) {
            this.getDescriptionFieldLabelTextForAngular__CachedResult = null;
            this.getDescriptionFieldLabelTextForAngular__update();
        }
        return this.getDescriptionFieldLabelTextForAngular__CachedResult;
    }

    public getDescriptionFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldLabelTextForAngular__update())
        )).then(__v => this.getDescriptionFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDescriptionFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
        return val_$;
    }

    private getDescriptionFieldEntryForAngular__CachedResult: string = undefined;
    public getDescriptionFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionFieldEntryForAngular__CachedResult === undefined) {
            this.getDescriptionFieldEntryForAngular__CachedResult = null;
            this.getDescriptionFieldEntryForAngular__update();
        }
        return this.getDescriptionFieldEntryForAngular__CachedResult;
    }

    public getDescriptionFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionFieldEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionFieldEntryForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldEntryForAngular__update())
        )).then(__v => this.getDescriptionFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDescriptionFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDescriptionFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDescriptionFieldEntry(conv_val_$);
        this.setDescription(val_$);
    }

    public getDescriptionFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getDescriptionFieldWidthForAngular__CachedResult: string = undefined;
    public getDescriptionFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionFieldWidthForAngular__CachedResult === undefined) {
            this.getDescriptionFieldWidthForAngular__CachedResult = null;
            this.getDescriptionFieldWidthForAngular__update();
        }
        return this.getDescriptionFieldWidthForAngular__CachedResult;
    }

    public getDescriptionFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionFieldWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionFieldWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionFieldWidthForAngular__update())
        )).then(__v => this.getDescriptionFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getMachineFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getMachineFieldLabelTextForAngular__CachedResult: string = undefined;
    public getMachineFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFieldLabelTextForAngular__CachedResult === undefined) {
            this.getMachineFieldLabelTextForAngular__CachedResult = null;
            this.getMachineFieldLabelTextForAngular__update();
        }
        return this.getMachineFieldLabelTextForAngular__CachedResult;
    }

    public getMachineFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMachineFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMachineFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getMachineFieldLabelTextForAngular__update())
        )).then(__v => this.getMachineFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getMachineOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getMachineFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getMachineFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFieldOptionsForAngular__CachedResult === undefined) {
            this.getMachineFieldOptionsForAngular__CachedResult = null;
            this.getMachineFieldOptionsForAngular__update();
        }
        return this.getMachineFieldOptionsForAngular__CachedResult;
    }

    public getMachineFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getMachineFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getMachineFieldOptionsForAngular__update' + this.computeHash([]), () => this.getMachineFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFieldOptionsForAngular__update' + this.computeHash([]), () => this.getMachineFieldOptionsForAngular__update())
        )).then(__v => this.getMachineFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getMachineFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
        return val_$;
    }

    private getMachineFieldEntryForAngular__CachedResult: string = undefined;
    public getMachineFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFieldEntryForAngular__CachedResult === undefined) {
            this.getMachineFieldEntryForAngular__CachedResult = null;
            this.getMachineFieldEntryForAngular__update();
        }
        return this.getMachineFieldEntryForAngular__CachedResult;
    }

    public getMachineFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getMachineFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getMachineFieldEntryForAngular__update' + this.computeHash([]), () => this.getMachineFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFieldEntryForAngular__update' + this.computeHash([]), () => this.getMachineFieldEntryForAngular__update())
        )).then(__v => this.getMachineFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMachineFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMachineFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMachineFieldEntry(conv_val_$);
        this.setMachine(val_$);
    }

    public getMachineFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getMachineFieldWidthForAngular__CachedResult: string = undefined;
    public getMachineFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFieldWidthForAngular__CachedResult === undefined) {
            this.getMachineFieldWidthForAngular__CachedResult = null;
            this.getMachineFieldWidthForAngular__update();
        }
        return this.getMachineFieldWidthForAngular__CachedResult;
    }

    public getMachineFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachineFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachineFieldWidthForAngular__update' + this.computeHash([]), () => this.getMachineFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFieldWidthForAngular__update' + this.computeHash([]), () => this.getMachineFieldWidthForAngular__update())
        )).then(__v => this.getMachineFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getDateFieldLabelTextForAngular__CachedResult: string = undefined;
    public getDateFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateFieldLabelTextForAngular__CachedResult === undefined) {
            this.getDateFieldLabelTextForAngular__CachedResult = null;
            this.getDateFieldLabelTextForAngular__update();
        }
        return this.getDateFieldLabelTextForAngular__CachedResult;
    }

    public getDateFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDateFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDateFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDateFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDateFieldLabelTextForAngular__update())
        )).then(__v => this.getDateFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getDateFieldInputTypeForAngular__CachedResult: string = undefined;
    public getDateFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateFieldInputTypeForAngular__CachedResult === undefined) {
            this.getDateFieldInputTypeForAngular__CachedResult = null;
            this.getDateFieldInputTypeForAngular__update();
        }
        return this.getDateFieldInputTypeForAngular__CachedResult;
    }

    public getDateFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDateFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDateFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getDateFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getDateFieldInputTypeForAngular__update())
        )).then(__v => this.getDateFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDateFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        return val_$;
    }

    private getDateFieldEntryForAngular__CachedResult: string = undefined;
    public getDateFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateFieldEntryForAngular__CachedResult === undefined) {
            this.getDateFieldEntryForAngular__CachedResult = null;
            this.getDateFieldEntryForAngular__update();
        }
        return this.getDateFieldEntryForAngular__CachedResult;
    }

    public getDateFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDateFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDateFieldEntryForAngular__update' + this.computeHash([]), () => this.getDateFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateFieldEntryForAngular__update' + this.computeHash([]), () => this.getDateFieldEntryForAngular__update())
        )).then(__v => this.getDateFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDateFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDateFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDateFieldEntry(conv_val_$);
        this.setStartDate(val_$);
    }

    public getDateFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getDateFieldWidthForAngular__CachedResult: string = undefined;
    public getDateFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDateFieldWidthForAngular__CachedResult === undefined) {
            this.getDateFieldWidthForAngular__CachedResult = null;
            this.getDateFieldWidthForAngular__update();
        }
        return this.getDateFieldWidthForAngular__CachedResult;
    }

    public getDateFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getDateFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getDateFieldWidthForAngular__update' + this.computeHash([]), () => this.getDateFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDateFieldWidthForAngular__update' + this.computeHash([]), () => this.getDateFieldWidthForAngular__update())
        )).then(__v => this.getDateFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDateFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDateFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getScheduleFieldsHeightForAngular__CachedResult: string = undefined;
    public getScheduleFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleFieldsHeightForAngular__CachedResult === undefined) {
            this.getScheduleFieldsHeightForAngular__CachedResult = null;
            this.getScheduleFieldsHeightForAngular__update();
        }
        return this.getScheduleFieldsHeightForAngular__CachedResult;
    }

    public getScheduleFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getScheduleFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getScheduleFieldsHeightForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleFieldsHeightForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsHeightForAngular__update())
        )).then(__v => this.getScheduleFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getScheduleFieldsWrapForAngular__CachedResult: string = undefined;
    public getScheduleFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleFieldsWrapForAngular__CachedResult === undefined) {
            this.getScheduleFieldsWrapForAngular__CachedResult = null;
            this.getScheduleFieldsWrapForAngular__update();
        }
        return this.getScheduleFieldsWrapForAngular__CachedResult;
    }

    public getScheduleFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleFieldsWrapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleFieldsWrapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsWrapForAngular__update())
        )).then(__v => this.getScheduleFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getScheduleFieldsColGapForAngular__CachedResult: string = undefined;
    public getScheduleFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleFieldsColGapForAngular__CachedResult === undefined) {
            this.getScheduleFieldsColGapForAngular__CachedResult = null;
            this.getScheduleFieldsColGapForAngular__update();
        }
        return this.getScheduleFieldsColGapForAngular__CachedResult;
    }

    public getScheduleFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleFieldsColGapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleFieldsColGapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsColGapForAngular__update())
        )).then(__v => this.getScheduleFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getScheduleFieldsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getScheduleFieldsRowGapForAngular__CachedResult: string = undefined;
    public getScheduleFieldsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getScheduleFieldsRowGapForAngular__CachedResult === undefined) {
            this.getScheduleFieldsRowGapForAngular__CachedResult = null;
            this.getScheduleFieldsRowGapForAngular__update();
        }
        return this.getScheduleFieldsRowGapForAngular__CachedResult;
    }

    public getScheduleFieldsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getScheduleFieldsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getScheduleFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getScheduleFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getScheduleFieldsRowGapForAngular__update())
        )).then(__v => this.getScheduleFieldsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getScheduleFieldsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getScheduleFieldsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getDurationFieldLabelTextForAngular__CachedResult: string = undefined;
    public getDurationFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationFieldLabelTextForAngular__CachedResult === undefined) {
            this.getDurationFieldLabelTextForAngular__CachedResult = null;
            this.getDurationFieldLabelTextForAngular__update();
        }
        return this.getDurationFieldLabelTextForAngular__CachedResult;
    }

    public getDurationFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationFieldLabelTextForAngular__update())
        )).then(__v => this.getDurationFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getDurationFieldInputTypeForAngular__CachedResult: string = undefined;
    public getDurationFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationFieldInputTypeForAngular__CachedResult === undefined) {
            this.getDurationFieldInputTypeForAngular__CachedResult = null;
            this.getDurationFieldInputTypeForAngular__update();
        }
        return this.getDurationFieldInputTypeForAngular__CachedResult;
    }

    public getDurationFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDurationFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDurationFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationFieldInputTypeForAngular__update())
        )).then(__v => this.getDurationFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
        return val_$;
    }

    private getDurationFieldEntryForAngular__CachedResult: string = undefined;
    public getDurationFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationFieldEntryForAngular__CachedResult === undefined) {
            this.getDurationFieldEntryForAngular__CachedResult = null;
            this.getDurationFieldEntryForAngular__update();
        }
        return this.getDurationFieldEntryForAngular__CachedResult;
    }

    public getDurationFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationFieldEntryForAngular__update' + this.computeHash([]), () => this.getDurationFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationFieldEntryForAngular__update' + this.computeHash([]), () => this.getDurationFieldEntryForAngular__update())
        )).then(__v => this.getDurationFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationFieldEntry(conv_val_$);
        this.setDuration(val_$);
    }

    public getDurationFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getDurationFieldWidthForAngular__CachedResult: string = undefined;
    public getDurationFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationFieldWidthForAngular__CachedResult === undefined) {
            this.getDurationFieldWidthForAngular__CachedResult = null;
            this.getDurationFieldWidthForAngular__update();
        }
        return this.getDurationFieldWidthForAngular__CachedResult;
    }

    public getDurationFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationFieldWidthForAngular__update' + this.computeHash([]), () => this.getDurationFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationFieldWidthForAngular__update' + this.computeHash([]), () => this.getDurationFieldWidthForAngular__update())
        )).then(__v => this.getDurationFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDurationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getDurationUnitFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration unit";
        return val_$;
    }

    private getDurationUnitFieldLabelTextForAngular__CachedResult: string = undefined;
    public getDurationUnitFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitFieldLabelTextForAngular__CachedResult === undefined) {
            this.getDurationUnitFieldLabelTextForAngular__CachedResult = null;
            this.getDurationUnitFieldLabelTextForAngular__update();
        }
        return this.getDurationUnitFieldLabelTextForAngular__CachedResult;
    }

    public getDurationUnitFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldLabelTextForAngular__update())
        )).then(__v => this.getDurationUnitFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDurationUnitFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getDurationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getDurationUnitFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getDurationUnitFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitFieldOptionsForAngular__CachedResult === undefined) {
            this.getDurationUnitFieldOptionsForAngular__CachedResult = null;
            this.getDurationUnitFieldOptionsForAngular__update();
        }
        return this.getDurationUnitFieldOptionsForAngular__CachedResult;
    }

    public getDurationUnitFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitFieldOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitFieldOptionsForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldOptionsForAngular__update())
        )).then(__v => this.getDurationUnitFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDurationUnitFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDurationUnitFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDurationUnitFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
        return val_$;
    }

    private getDurationUnitFieldEntryForAngular__CachedResult: string = undefined;
    public getDurationUnitFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitFieldEntryForAngular__CachedResult === undefined) {
            this.getDurationUnitFieldEntryForAngular__CachedResult = null;
            this.getDurationUnitFieldEntryForAngular__update();
        }
        return this.getDurationUnitFieldEntryForAngular__CachedResult;
    }

    public getDurationUnitFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitFieldEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitFieldEntryForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldEntryForAngular__update())
        )).then(__v => this.getDurationUnitFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDurationUnitFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDurationUnitFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDurationUnitFieldEntry(conv_val_$);
        this.setDurationUnit(val_$);
    }

    public getDurationUnitFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getDurationUnitFieldWidthForAngular__CachedResult: string = undefined;
    public getDurationUnitFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationUnitFieldWidthForAngular__CachedResult === undefined) {
            this.getDurationUnitFieldWidthForAngular__CachedResult = null;
            this.getDurationUnitFieldWidthForAngular__update();
        }
        return this.getDurationUnitFieldWidthForAngular__CachedResult;
    }

    public getDurationUnitFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getDurationUnitFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getDurationUnitFieldWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationUnitFieldWidthForAngular__update' + this.computeHash([]), () => this.getDurationUnitFieldWidthForAngular__update())
        )).then(__v => this.getDurationUnitFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationUnitFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationUnitFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Repeat every";
        return val_$;
    }

    private getIntervalFieldLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalFieldLabelTextForAngular__CachedResult = null;
            this.getIntervalFieldLabelTextForAngular__update();
        }
        return this.getIntervalFieldLabelTextForAngular__CachedResult;
    }

    public getIntervalFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalFieldLabelTextForAngular__update())
        )).then(__v => this.getIntervalFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalFieldInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getIntervalFieldInputTypeForAngular__CachedResult: string = undefined;
    public getIntervalFieldInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldInputTypeForAngular__CachedResult === undefined) {
            this.getIntervalFieldInputTypeForAngular__CachedResult = null;
            this.getIntervalFieldInputTypeForAngular__update();
        }
        return this.getIntervalFieldInputTypeForAngular__CachedResult;
    }

    public getIntervalFieldInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalFieldInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalFieldInputTypeForAngular__update())
        )).then(__v => this.getIntervalFieldInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getInterval(__regObsToDomainObj, __regObsToStateVar), "_interval");
        return val_$;
    }

    private getIntervalFieldEntryForAngular__CachedResult: string = undefined;
    public getIntervalFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldEntryForAngular__CachedResult === undefined) {
            this.getIntervalFieldEntryForAngular__CachedResult = null;
            this.getIntervalFieldEntryForAngular__update();
        }
        return this.getIntervalFieldEntryForAngular__CachedResult;
    }

    public getIntervalFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldEntryForAngular__update' + this.computeHash([]), () => this.getIntervalFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldEntryForAngular__update' + this.computeHash([]), () => this.getIntervalFieldEntryForAngular__update())
        )).then(__v => this.getIntervalFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalFieldEntry(conv_val_$);
        this.setInterval(val_$);
    }

    public getIntervalFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14ch";
        return val_$;
    }

    private getIntervalFieldWidthForAngular__CachedResult: string = undefined;
    public getIntervalFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldWidthForAngular__CachedResult === undefined) {
            this.getIntervalFieldWidthForAngular__CachedResult = null;
            this.getIntervalFieldWidthForAngular__update();
        }
        return this.getIntervalFieldWidthForAngular__CachedResult;
    }

    public getIntervalFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldWidthForAngular__update' + this.computeHash([]), () => this.getIntervalFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldWidthForAngular__update' + this.computeHash([]), () => this.getIntervalFieldWidthForAngular__update())
        )).then(__v => this.getIntervalFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getIntervalUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getIntervalUnitFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Interval unit";
        return val_$;
    }

    private getIntervalUnitFieldLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalUnitFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitFieldLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalUnitFieldLabelTextForAngular__CachedResult = null;
            this.getIntervalUnitFieldLabelTextForAngular__update();
        }
        return this.getIntervalUnitFieldLabelTextForAngular__CachedResult;
    }

    public getIntervalUnitFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldLabelTextForAngular__update())
        )).then(__v => this.getIntervalUnitFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getIntervalUnitFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getIntervalUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getIntervalUnitFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getIntervalUnitFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitFieldOptionsForAngular__CachedResult === undefined) {
            this.getIntervalUnitFieldOptionsForAngular__CachedResult = null;
            this.getIntervalUnitFieldOptionsForAngular__update();
        }
        return this.getIntervalUnitFieldOptionsForAngular__CachedResult;
    }

    public getIntervalUnitFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitFieldOptionsForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitFieldOptionsForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldOptionsForAngular__update())
        )).then(__v => this.getIntervalUnitFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIntervalUnitFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIntervalUnitFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getIntervalUnitFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getIntervalUnit(__regObsToDomainObj, __regObsToStateVar), "_intervalUnit");
        return val_$;
    }

    private getIntervalUnitFieldEntryForAngular__CachedResult: string = undefined;
    public getIntervalUnitFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitFieldEntryForAngular__CachedResult === undefined) {
            this.getIntervalUnitFieldEntryForAngular__CachedResult = null;
            this.getIntervalUnitFieldEntryForAngular__update();
        }
        return this.getIntervalUnitFieldEntryForAngular__CachedResult;
    }

    public getIntervalUnitFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitFieldEntryForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitFieldEntryForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldEntryForAngular__update())
        )).then(__v => this.getIntervalUnitFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalUnitFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalUnitFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalUnitFieldEntry(conv_val_$);
        this.setIntervalUnit(val_$);
    }

    public getIntervalUnitFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getIntervalUnitFieldWidthForAngular__CachedResult: string = undefined;
    public getIntervalUnitFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalUnitFieldWidthForAngular__CachedResult === undefined) {
            this.getIntervalUnitFieldWidthForAngular__CachedResult = null;
            this.getIntervalUnitFieldWidthForAngular__update();
        }
        return this.getIntervalUnitFieldWidthForAngular__CachedResult;
    }

    public getIntervalUnitFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getIntervalUnitFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getIntervalUnitFieldWidthForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalUnitFieldWidthForAngular__update' + this.computeHash([]), () => this.getIntervalUnitFieldWidthForAngular__update())
        )).then(__v => this.getIntervalUnitFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalUnitFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalUnitFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimingFieldsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTimingFieldsHeightForAngular__CachedResult: string = undefined;
    public getTimingFieldsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimingFieldsHeightForAngular__CachedResult === undefined) {
            this.getTimingFieldsHeightForAngular__CachedResult = null;
            this.getTimingFieldsHeightForAngular__update();
        }
        return this.getTimingFieldsHeightForAngular__CachedResult;
    }

    public getTimingFieldsHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimingFieldsHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimingFieldsHeightForAngular__update' + this.computeHash([]), () => this.getTimingFieldsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimingFieldsHeightForAngular__update' + this.computeHash([]), () => this.getTimingFieldsHeightForAngular__update())
        )).then(__v => this.getTimingFieldsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimingFieldsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimingFieldsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimingFieldsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getTimingFieldsWrapForAngular__CachedResult: string = undefined;
    public getTimingFieldsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimingFieldsWrapForAngular__CachedResult === undefined) {
            this.getTimingFieldsWrapForAngular__CachedResult = null;
            this.getTimingFieldsWrapForAngular__update();
        }
        return this.getTimingFieldsWrapForAngular__CachedResult;
    }

    public getTimingFieldsWrapForAngular__update(): void {
        
        Promise.resolve(this.getTimingFieldsWrapForAngular(
            this.createDomainObserverRegisterFunction('getTimingFieldsWrapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimingFieldsWrapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsWrapForAngular__update())
        )).then(__v => this.getTimingFieldsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimingFieldsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimingFieldsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimingFieldsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getTimingFieldsColGapForAngular__CachedResult: string = undefined;
    public getTimingFieldsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimingFieldsColGapForAngular__CachedResult === undefined) {
            this.getTimingFieldsColGapForAngular__CachedResult = null;
            this.getTimingFieldsColGapForAngular__update();
        }
        return this.getTimingFieldsColGapForAngular__CachedResult;
    }

    public getTimingFieldsColGapForAngular__update(): void {
        
        Promise.resolve(this.getTimingFieldsColGapForAngular(
            this.createDomainObserverRegisterFunction('getTimingFieldsColGapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimingFieldsColGapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsColGapForAngular__update())
        )).then(__v => this.getTimingFieldsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimingFieldsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimingFieldsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimingFieldsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getTimingFieldsRowGapForAngular__CachedResult: string = undefined;
    public getTimingFieldsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimingFieldsRowGapForAngular__CachedResult === undefined) {
            this.getTimingFieldsRowGapForAngular__CachedResult = null;
            this.getTimingFieldsRowGapForAngular__update();
        }
        return this.getTimingFieldsRowGapForAngular__CachedResult;
    }

    public getTimingFieldsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTimingFieldsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTimingFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimingFieldsRowGapForAngular__update' + this.computeHash([]), () => this.getTimingFieldsRowGapForAngular__update())
        )).then(__v => this.getTimingFieldsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimingFieldsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimingFieldsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasMessage(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getFormErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getFormMessage(__regObsToDomainObj, __regObsToStateVar), "_formMessage");
        return val_$;
    }

    private getFormErrorValueForAngular__CachedResult: string = undefined;
    public getFormErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormErrorValueForAngular__CachedResult === undefined) {
            this.getFormErrorValueForAngular__CachedResult = null;
            this.getFormErrorValueForAngular__update();
        }
        return this.getFormErrorValueForAngular__CachedResult;
    }

    public getFormErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getFormErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getFormErrorValueForAngular__update' + this.computeHash([]), () => this.getFormErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormErrorValueForAngular__update' + this.computeHash([]), () => this.getFormErrorValueForAngular__update())
        )).then(__v => this.getFormErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormErrorValue(__regObsToDomainObj, __regObsToStateVar);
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
        if (await this.submit() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.submit()));
        }
    }

    public getFormHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFormHeightForAngular__CachedResult: string = undefined;
    public getFormHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormHeightForAngular__CachedResult === undefined) {
            this.getFormHeightForAngular__CachedResult = null;
            this.getFormHeightForAngular__update();
        }
        return this.getFormHeightForAngular__CachedResult;
    }

    public getFormHeightForAngular__update(): void {
        
        Promise.resolve(this.getFormHeightForAngular(
            this.createDomainObserverRegisterFunction('getFormHeightForAngular__update' + this.computeHash([]), () => this.getFormHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormHeightForAngular__update' + this.computeHash([]), () => this.getFormHeightForAngular__update())
        )).then(__v => this.getFormHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.75rem";
        return val_$;
    }

    private getFormRowGapForAngular__CachedResult: string = undefined;
    public getFormRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormRowGapForAngular__CachedResult === undefined) {
            this.getFormRowGapForAngular__CachedResult = null;
            this.getFormRowGapForAngular__update();
        }
        return this.getFormRowGapForAngular__CachedResult;
    }

    public getFormRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFormRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFormRowGapForAngular__update' + this.computeHash([]), () => this.getFormRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormRowGapForAngular__update' + this.computeHash([]), () => this.getFormRowGapForAngular__update())
        )).then(__v => this.getFormRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    initFormMessage() {
        if (!this._formMessageSetExternally){
            this.setFormMessage("");
        }
    }

    initIntervalUnit() {
        if (!this._intervalUnitSetExternally){
            this.setIntervalUnit("WEEKS");
        }
        this.initFormMessage();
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

    initStartDate() {
        if (!this._startDateSetExternally){
            this.setStartDate("");
        }
        this.initDuration();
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

    protected allVarsInited: boolean = false;
    public init() {
        this.initDescription();
    }

    public destroy() {
    }
}
ScheduleFormTOP["__class"] = "gui.scheduling.ScheduleFormTOP";



