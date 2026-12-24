/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class NewScheduleFormTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = NewScheduleFormTOP.nextId++;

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
            let hash: number = NewScheduleFormTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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

    /*private*/ _repeatEvery: string;

    _repeatEverySetExternally: boolean;

    /*private*/ _repeatUnit: string;

    _repeatUnitSetExternally: boolean;

    /*private*/ _problem: string;

    _problemSetExternally: boolean;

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
        if (this._repeatEvery === undefined) { this._repeatEvery = null; }
        this._repeatEverySetExternally = false;
        if (this._repeatUnit === undefined) { this._repeatUnit = null; }
        this._repeatUnitSetExternally = false;
        if (this._problem === undefined) { this._problem = null; }
        this._problemSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_description", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_startDate", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_duration", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_durationUnit", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_repeatEvery", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_repeatUnit", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_problem", "gui.scheduling.NewScheduleForm" + this.uniqueIdentifier);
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

    public getDescriptionInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22rem";
        return val_$;
    }

    private getDescriptionInputWidthForAngular__CachedResult: string = undefined;
    public getDescriptionInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDescriptionInputWidthForAngular__CachedResult === undefined) {
            this.getDescriptionInputWidthForAngular__CachedResult = null;
            this.getDescriptionInputWidthForAngular__update();
        }
        return this.getDescriptionInputWidthForAngular__CachedResult;
    }

    public getDescriptionInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getDescriptionInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getDescriptionInputWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDescriptionInputWidthForAngular__update' + this.computeHash([]), () => this.getDescriptionInputWidthForAngular__update())
        )).then(__v => this.getDescriptionInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDescriptionInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDescriptionInputWidth(__regObsToDomainObj, __regObsToStateVar);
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
        const val_$: string = __regObsToStateVar(this.getDescription(__regObsToDomainObj, __regObsToStateVar), "_description");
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
        this.setDescription(val_$);
    }

    public async machineOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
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

    public async getMachineInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.machineOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine");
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
        this.setMachine(val_$);
    }

    public getStartInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12rem";
        return val_$;
    }

    private getStartInputWidthForAngular__CachedResult: string = undefined;
    public getStartInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartInputWidthForAngular__CachedResult === undefined) {
            this.getStartInputWidthForAngular__CachedResult = null;
            this.getStartInputWidthForAngular__update();
        }
        return this.getStartInputWidthForAngular__CachedResult;
    }

    public getStartInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getStartInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getStartInputWidthForAngular__update' + this.computeHash([]), () => this.getStartInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartInputWidthForAngular__update' + this.computeHash([]), () => this.getStartInputWidthForAngular__update())
        )).then(__v => this.getStartInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start date";
        return val_$;
    }

    private getStartInputLabelTextForAngular__CachedResult: string = undefined;
    public getStartInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartInputLabelTextForAngular__CachedResult === undefined) {
            this.getStartInputLabelTextForAngular__CachedResult = null;
            this.getStartInputLabelTextForAngular__update();
        }
        return this.getStartInputLabelTextForAngular__CachedResult;
    }

    public getStartInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getStartInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getStartInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartInputLabelTextForAngular__update' + this.computeHash([]), () => this.getStartInputLabelTextForAngular__update())
        )).then(__v => this.getStartInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "date";
        return val_$;
    }

    private getStartInputInputTypeForAngular__CachedResult: string = undefined;
    public getStartInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartInputInputTypeForAngular__CachedResult === undefined) {
            this.getStartInputInputTypeForAngular__CachedResult = null;
            this.getStartInputInputTypeForAngular__update();
        }
        return this.getStartInputInputTypeForAngular__CachedResult;
    }

    public getStartInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getStartInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getStartInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartInputInputTypeForAngular__update' + this.computeHash([]), () => this.getStartInputInputTypeForAngular__update())
        )).then(__v => this.getStartInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStartInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStartDate(__regObsToDomainObj, __regObsToStateVar), "_startDate");
        return val_$;
    }

    private getStartInputEntryForAngular__CachedResult: string = undefined;
    public getStartInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartInputEntryForAngular__CachedResult === undefined) {
            this.getStartInputEntryForAngular__CachedResult = null;
            this.getStartInputEntryForAngular__update();
        }
        return this.getStartInputEntryForAngular__CachedResult;
    }

    public getStartInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getStartInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getStartInputEntryForAngular__update' + this.computeHash([]), () => this.getStartInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartInputEntryForAngular__update' + this.computeHash([]), () => this.getStartInputEntryForAngular__update())
        )).then(__v => this.getStartInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertStartInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setStartInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertStartInputEntry(conv_val_$);
        this.setStartDate(val_$);
    }

    public getWhatRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getWhatRowColGapForAngular__CachedResult: string = undefined;
    public getWhatRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhatRowColGapForAngular__CachedResult === undefined) {
            this.getWhatRowColGapForAngular__CachedResult = null;
            this.getWhatRowColGapForAngular__update();
        }
        return this.getWhatRowColGapForAngular__CachedResult;
    }

    public getWhatRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getWhatRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getWhatRowColGapForAngular__update' + this.computeHash([]), () => this.getWhatRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhatRowColGapForAngular__update' + this.computeHash([]), () => this.getWhatRowColGapForAngular__update())
        )).then(__v => this.getWhatRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhatRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhatRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhatRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getWhatRowRowGapForAngular__CachedResult: string = undefined;
    public getWhatRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhatRowRowGapForAngular__CachedResult === undefined) {
            this.getWhatRowRowGapForAngular__CachedResult = null;
            this.getWhatRowRowGapForAngular__update();
        }
        return this.getWhatRowRowGapForAngular__CachedResult;
    }

    public getWhatRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getWhatRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getWhatRowRowGapForAngular__update' + this.computeHash([]), () => this.getWhatRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhatRowRowGapForAngular__update' + this.computeHash([]), () => this.getWhatRowRowGapForAngular__update())
        )).then(__v => this.getWhatRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhatRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhatRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhatRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getWhatRowWrapForAngular__CachedResult: string = undefined;
    public getWhatRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhatRowWrapForAngular__CachedResult === undefined) {
            this.getWhatRowWrapForAngular__CachedResult = null;
            this.getWhatRowWrapForAngular__update();
        }
        return this.getWhatRowWrapForAngular__CachedResult;
    }

    public getWhatRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getWhatRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getWhatRowWrapForAngular__update' + this.computeHash([]), () => this.getWhatRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhatRowWrapForAngular__update' + this.computeHash([]), () => this.getWhatRowWrapForAngular__update())
        )).then(__v => this.getWhatRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhatRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhatRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhatRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWhatRowHeightForAngular__CachedResult: string = undefined;
    public getWhatRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhatRowHeightForAngular__CachedResult === undefined) {
            this.getWhatRowHeightForAngular__CachedResult = null;
            this.getWhatRowHeightForAngular__update();
        }
        return this.getWhatRowHeightForAngular__CachedResult;
    }

    public getWhatRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getWhatRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getWhatRowHeightForAngular__update' + this.computeHash([]), () => this.getWhatRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhatRowHeightForAngular__update' + this.computeHash([]), () => this.getWhatRowHeightForAngular__update())
        )).then(__v => this.getWhatRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhatRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhatRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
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

    public getDurationInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getDurationInputInputTypeForAngular__CachedResult: string = undefined;
    public getDurationInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationInputInputTypeForAngular__CachedResult === undefined) {
            this.getDurationInputInputTypeForAngular__CachedResult = null;
            this.getDurationInputInputTypeForAngular__update();
        }
        return this.getDurationInputInputTypeForAngular__CachedResult;
    }

    public getDurationInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDurationInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDurationInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDurationInputInputTypeForAngular__update())
        )).then(__v => this.getDurationInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDuration(__regObsToDomainObj, __regObsToStateVar), "_duration");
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
        this.setDuration(val_$);
    }

    public async durationUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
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

    public getDurationUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Unit of duration";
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

    public async getDurationUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.durationUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getDurationUnit(__regObsToDomainObj, __regObsToStateVar), "_durationUnit");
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
        this.setDurationUnit(val_$);
    }

    public getEveryInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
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

    public getEveryInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getEveryInputInputTypeForAngular__CachedResult: string = undefined;
    public getEveryInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEveryInputInputTypeForAngular__CachedResult === undefined) {
            this.getEveryInputInputTypeForAngular__CachedResult = null;
            this.getEveryInputInputTypeForAngular__update();
        }
        return this.getEveryInputInputTypeForAngular__CachedResult;
    }

    public getEveryInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getEveryInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getEveryInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEveryInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEveryInputInputTypeForAngular__update' + this.computeHash([]), () => this.getEveryInputInputTypeForAngular__update())
        )).then(__v => this.getEveryInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEveryInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEveryInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEveryInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getRepeatEvery(__regObsToDomainObj, __regObsToStateVar), "_repeatEvery");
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
        this.setRepeatEvery(val_$);
    }

    public async repeatUnitOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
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

    public getRepeatUnitInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Unit of interval";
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

    public async getRepeatUnitInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.repeatUnitOptions(__regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = __regObsToStateVar(this.getRepeatUnit(__regObsToDomainObj, __regObsToStateVar), "_repeatUnit");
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
        this.setRepeatUnit(val_$);
    }

    public getWhenRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getWhenRowColGapForAngular__CachedResult: string = undefined;
    public getWhenRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhenRowColGapForAngular__CachedResult === undefined) {
            this.getWhenRowColGapForAngular__CachedResult = null;
            this.getWhenRowColGapForAngular__update();
        }
        return this.getWhenRowColGapForAngular__CachedResult;
    }

    public getWhenRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getWhenRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getWhenRowColGapForAngular__update' + this.computeHash([]), () => this.getWhenRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhenRowColGapForAngular__update' + this.computeHash([]), () => this.getWhenRowColGapForAngular__update())
        )).then(__v => this.getWhenRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhenRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhenRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhenRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getWhenRowRowGapForAngular__CachedResult: string = undefined;
    public getWhenRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhenRowRowGapForAngular__CachedResult === undefined) {
            this.getWhenRowRowGapForAngular__CachedResult = null;
            this.getWhenRowRowGapForAngular__update();
        }
        return this.getWhenRowRowGapForAngular__CachedResult;
    }

    public getWhenRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getWhenRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getWhenRowRowGapForAngular__update' + this.computeHash([]), () => this.getWhenRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhenRowRowGapForAngular__update' + this.computeHash([]), () => this.getWhenRowRowGapForAngular__update())
        )).then(__v => this.getWhenRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhenRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhenRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhenRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getWhenRowWrapForAngular__CachedResult: string = undefined;
    public getWhenRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhenRowWrapForAngular__CachedResult === undefined) {
            this.getWhenRowWrapForAngular__CachedResult = null;
            this.getWhenRowWrapForAngular__update();
        }
        return this.getWhenRowWrapForAngular__CachedResult;
    }

    public getWhenRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getWhenRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getWhenRowWrapForAngular__update' + this.computeHash([]), () => this.getWhenRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhenRowWrapForAngular__update' + this.computeHash([]), () => this.getWhenRowWrapForAngular__update())
        )).then(__v => this.getWhenRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhenRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhenRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWhenRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getWhenRowHeightForAngular__CachedResult: string = undefined;
    public getWhenRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWhenRowHeightForAngular__CachedResult === undefined) {
            this.getWhenRowHeightForAngular__CachedResult = null;
            this.getWhenRowHeightForAngular__update();
        }
        return this.getWhenRowHeightForAngular__CachedResult;
    }

    public getWhenRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getWhenRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getWhenRowHeightForAngular__update' + this.computeHash([]), () => this.getWhenRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWhenRowHeightForAngular__update' + this.computeHash([]), () => this.getWhenRowHeightForAngular__update())
        )).then(__v => this.getWhenRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWhenRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWhenRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasProblem(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getProblemTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getProblem(__regObsToDomainObj, __regObsToStateVar), "_problem");
        return val_$;
    }

    private getProblemTextValueForAngular__CachedResult: string = undefined;
    public getProblemTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextValueForAngular__CachedResult === undefined) {
            this.getProblemTextValueForAngular__CachedResult = null;
            this.getProblemTextValueForAngular__update();
        }
        return this.getProblemTextValueForAngular__CachedResult;
    }

    public getProblemTextValueForAngular__update(): void {
        
        Promise.resolve(this.getProblemTextValueForAngular(
            this.createDomainObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([]), () => this.getProblemTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemTextValueForAngular__update' + this.computeHash([]), () => this.getProblemTextValueForAngular__update())
        )).then(__v => this.getProblemTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProblemTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProblemTextHeightForAngular__CachedResult: string = undefined;
    public getProblemTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProblemTextHeightForAngular__CachedResult === undefined) {
            this.getProblemTextHeightForAngular__CachedResult = null;
            this.getProblemTextHeightForAngular__update();
        }
        return this.getProblemTextHeightForAngular__CachedResult;
    }

    public getProblemTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getProblemTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([]), () => this.getProblemTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProblemTextHeightForAngular__update' + this.computeHash([]), () => this.getProblemTextHeightForAngular__update())
        )).then(__v => this.getProblemTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProblemTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProblemTextHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getFormBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getFormBodyRowGapForAngular__CachedResult: string = undefined;
    public getFormBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormBodyRowGapForAngular__CachedResult === undefined) {
            this.getFormBodyRowGapForAngular__CachedResult = null;
            this.getFormBodyRowGapForAngular__update();
        }
        return this.getFormBodyRowGapForAngular__CachedResult;
    }

    public getFormBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFormBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFormBodyRowGapForAngular__update' + this.computeHash([]), () => this.getFormBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormBodyRowGapForAngular__update' + this.computeHash([]), () => this.getFormBodyRowGapForAngular__update())
        )).then(__v => this.getFormBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFormBodyHeightForAngular__CachedResult: string = undefined;
    public getFormBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormBodyHeightForAngular__CachedResult === undefined) {
            this.getFormBodyHeightForAngular__CachedResult = null;
            this.getFormBodyHeightForAngular__update();
        }
        return this.getFormBodyHeightForAngular__CachedResult;
    }

    public getFormBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getFormBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getFormBodyHeightForAngular__update' + this.computeHash([]), () => this.getFormBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormBodyHeightForAngular__update' + this.computeHash([]), () => this.getFormBodyHeightForAngular__update())
        )).then(__v => this.getFormBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFormCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "New schedule";
        return val_$;
    }

    private getFormCardTitleForAngular__CachedResult: string = undefined;
    public getFormCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormCardTitleForAngular__CachedResult === undefined) {
            this.getFormCardTitleForAngular__CachedResult = null;
            this.getFormCardTitleForAngular__update();
        }
        return this.getFormCardTitleForAngular__CachedResult;
    }

    public getFormCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getFormCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getFormCardTitleForAngular__update' + this.computeHash([]), () => this.getFormCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormCardTitleForAngular__update' + this.computeHash([]), () => this.getFormCardTitleForAngular__update())
        )).then(__v => this.getFormCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    initProblem() {
        if (!this._problemSetExternally){
            this.setProblem("");
        }
    }

    initRepeatUnit() {
        if (!this._repeatUnitSetExternally){
            this.setRepeatUnit("WEEKS");
        }
        this.initProblem();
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
NewScheduleFormTOP["__class"] = "gui.scheduling.NewScheduleFormTOP";



