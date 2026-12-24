/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemTextInputValidity } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationParameterFormTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationParameterFormTOP.nextId++;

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
            let hash: number = SimulationParameterFormTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.SimulationParameterForm" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.SimulationParameterForm" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _days: string;

    _daysSetExternally: boolean;

    /*private*/ _hours: string;

    _hoursSetExternally: boolean;

    /*private*/ _minutes: string;

    _minutesSetExternally: boolean;

    /*private*/ _speedMultiplier: string;

    _speedMultiplierSetExternally: boolean;

    /*private*/ _packageGenerationInterval: string;

    _packageGenerationIntervalSetExternally: boolean;

    /*private*/ _mSortingLine01: string;

    _mSortingLine01SetExternally: boolean;

    /*private*/ _mVacuumGripper02: string;

    _mVacuumGripper02SetExternally: boolean;

    /*private*/ _mConveyorBelt01: string;

    _mConveyorBelt01SetExternally: boolean;

    /*private*/ _mVacuumGripper01: string;

    _mVacuumGripper01SetExternally: boolean;

    /*private*/ _mMultiProcessing01: string;

    _mMultiProcessing01SetExternally: boolean;

    /*private*/ _mHighBay01: string;

    _mHighBay01SetExternally: boolean;

    /*private*/ _restoreDefaults: (p1: void) => void;

    _restoreDefaultsSetExternally: boolean;

    public constructor() {
        if (this._days === undefined) { this._days = null; }
        this._daysSetExternally = false;
        if (this._hours === undefined) { this._hours = null; }
        this._hoursSetExternally = false;
        if (this._minutes === undefined) { this._minutes = null; }
        this._minutesSetExternally = false;
        if (this._speedMultiplier === undefined) { this._speedMultiplier = null; }
        this._speedMultiplierSetExternally = false;
        if (this._packageGenerationInterval === undefined) { this._packageGenerationInterval = null; }
        this._packageGenerationIntervalSetExternally = false;
        if (this._mSortingLine01 === undefined) { this._mSortingLine01 = null; }
        this._mSortingLine01SetExternally = false;
        if (this._mVacuumGripper02 === undefined) { this._mVacuumGripper02 = null; }
        this._mVacuumGripper02SetExternally = false;
        if (this._mConveyorBelt01 === undefined) { this._mConveyorBelt01 = null; }
        this._mConveyorBelt01SetExternally = false;
        if (this._mVacuumGripper01 === undefined) { this._mVacuumGripper01 = null; }
        this._mVacuumGripper01SetExternally = false;
        if (this._mMultiProcessing01 === undefined) { this._mMultiProcessing01 = null; }
        this._mMultiProcessing01SetExternally = false;
        if (this._mHighBay01 === undefined) { this._mHighBay01 = null; }
        this._mHighBay01SetExternally = false;
        if (this._restoreDefaults === undefined) { this._restoreDefaults = null; }
        this._restoreDefaultsSetExternally = false;
    }

    public getDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._days;
    }

    private getDaysForAngular__CachedResult: string = undefined;
    public getDaysForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysForAngular__CachedResult === undefined) {
            this.getDaysForAngular__CachedResult = null;
            this.getDaysForAngular__update();
        }
        return this.getDaysForAngular__CachedResult;
    }

    public getDaysForAngular__update(): void {
        
        Promise.resolve(this.getDaysForAngular(
            this.createDomainObserverRegisterFunction('getDaysForAngular__update' + this.computeHash([]), () => this.getDaysForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysForAngular__update' + this.computeHash([]), () => this.getDaysForAngular__update())
        )).then(__v => this.getDaysForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days");
    }

    public notifyDaysObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_days", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getDaysForAngular__update();
    }

    public setDays(val: string) {
        this._daysSetExternally = true;
        this._days = val;
        this.notifyDaysObservers();
    }

    setDaysInternal(val: string) {
        this._days = val;
    }

    public getHours(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._hours;
    }

    private getHoursForAngular__CachedResult: string = undefined;
    public getHoursForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursForAngular__CachedResult === undefined) {
            this.getHoursForAngular__CachedResult = null;
            this.getHoursForAngular__update();
        }
        return this.getHoursForAngular__CachedResult;
    }

    public getHoursForAngular__update(): void {
        
        Promise.resolve(this.getHoursForAngular(
            this.createDomainObserverRegisterFunction('getHoursForAngular__update' + this.computeHash([]), () => this.getHoursForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursForAngular__update' + this.computeHash([]), () => this.getHoursForAngular__update())
        )).then(__v => this.getHoursForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours");
    }

    public notifyHoursObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_hours", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getHoursForAngular__update();
    }

    public setHours(val: string) {
        this._hoursSetExternally = true;
        this._hours = val;
        this.notifyHoursObservers();
    }

    setHoursInternal(val: string) {
        this._hours = val;
    }

    public getMinutes(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._minutes;
    }

    private getMinutesForAngular__CachedResult: string = undefined;
    public getMinutesForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesForAngular__CachedResult === undefined) {
            this.getMinutesForAngular__CachedResult = null;
            this.getMinutesForAngular__update();
        }
        return this.getMinutesForAngular__CachedResult;
    }

    public getMinutesForAngular__update(): void {
        
        Promise.resolve(this.getMinutesForAngular(
            this.createDomainObserverRegisterFunction('getMinutesForAngular__update' + this.computeHash([]), () => this.getMinutesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesForAngular__update' + this.computeHash([]), () => this.getMinutesForAngular__update())
        )).then(__v => this.getMinutesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes");
    }

    public notifyMinutesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_minutes", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMinutesForAngular__update();
    }

    public setMinutes(val: string) {
        this._minutesSetExternally = true;
        this._minutes = val;
        this.notifyMinutesObservers();
    }

    setMinutesInternal(val: string) {
        this._minutes = val;
    }

    public getSpeedMultiplier(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._speedMultiplier;
    }

    private getSpeedMultiplierForAngular__CachedResult: string = undefined;
    public getSpeedMultiplierForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedMultiplierForAngular__CachedResult === undefined) {
            this.getSpeedMultiplierForAngular__CachedResult = null;
            this.getSpeedMultiplierForAngular__update();
        }
        return this.getSpeedMultiplierForAngular__CachedResult;
    }

    public getSpeedMultiplierForAngular__update(): void {
        
        Promise.resolve(this.getSpeedMultiplierForAngular(
            this.createDomainObserverRegisterFunction('getSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getSpeedMultiplierForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getSpeedMultiplierForAngular__update())
        )).then(__v => this.getSpeedMultiplierForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedMultiplierForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier");
    }

    public notifySpeedMultiplierObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_speedMultiplier", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getSpeedMultiplierForAngular__update();
    }

    public setSpeedMultiplier(val: string) {
        this._speedMultiplierSetExternally = true;
        this._speedMultiplier = val;
        this.notifySpeedMultiplierObservers();
    }

    setSpeedMultiplierInternal(val: string) {
        this._speedMultiplier = val;
    }

    public getPackageGenerationInterval(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._packageGenerationInterval;
    }

    private getPackageGenerationIntervalForAngular__CachedResult: string = undefined;
    public getPackageGenerationIntervalForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageGenerationIntervalForAngular__CachedResult === undefined) {
            this.getPackageGenerationIntervalForAngular__CachedResult = null;
            this.getPackageGenerationIntervalForAngular__update();
        }
        return this.getPackageGenerationIntervalForAngular__CachedResult;
    }

    public getPackageGenerationIntervalForAngular__update(): void {
        
        Promise.resolve(this.getPackageGenerationIntervalForAngular(
            this.createDomainObserverRegisterFunction('getPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getPackageGenerationIntervalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getPackageGenerationIntervalForAngular__update())
        )).then(__v => this.getPackageGenerationIntervalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageGenerationIntervalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval");
    }

    public notifyPackageGenerationIntervalObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packageGenerationInterval", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getPackageGenerationIntervalForAngular__update();
    }

    public setPackageGenerationInterval(val: string) {
        this._packageGenerationIntervalSetExternally = true;
        this._packageGenerationInterval = val;
        this.notifyPackageGenerationIntervalObservers();
    }

    setPackageGenerationIntervalInternal(val: string) {
        this._packageGenerationInterval = val;
    }

    public getMSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mSortingLine01;
    }

    private getMSortingLine01ForAngular__CachedResult: string = undefined;
    public getMSortingLine01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMSortingLine01ForAngular__CachedResult === undefined) {
            this.getMSortingLine01ForAngular__CachedResult = null;
            this.getMSortingLine01ForAngular__update();
        }
        return this.getMSortingLine01ForAngular__CachedResult;
    }

    public getMSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.getMSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('getMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getMSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getMSortingLine01ForAngular__update())
        )).then(__v => this.getMSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01");
    }

    public notifyMSortingLine01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mSortingLine01", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMSortingLine01ForAngular__update();
    }

    public setMSortingLine01(val: string) {
        this._mSortingLine01SetExternally = true;
        this._mSortingLine01 = val;
        this.notifyMSortingLine01Observers();
    }

    setMSortingLine01Internal(val: string) {
        this._mSortingLine01 = val;
    }

    public getMVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mVacuumGripper02;
    }

    private getMVacuumGripper02ForAngular__CachedResult: string = undefined;
    public getMVacuumGripper02ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMVacuumGripper02ForAngular__CachedResult === undefined) {
            this.getMVacuumGripper02ForAngular__CachedResult = null;
            this.getMVacuumGripper02ForAngular__update();
        }
        return this.getMVacuumGripper02ForAngular__CachedResult;
    }

    public getMVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.getMVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('getMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getMVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getMVacuumGripper02ForAngular__update())
        )).then(__v => this.getMVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02");
    }

    public notifyMVacuumGripper02Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mVacuumGripper02", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMVacuumGripper02ForAngular__update();
    }

    public setMVacuumGripper02(val: string) {
        this._mVacuumGripper02SetExternally = true;
        this._mVacuumGripper02 = val;
        this.notifyMVacuumGripper02Observers();
    }

    setMVacuumGripper02Internal(val: string) {
        this._mVacuumGripper02 = val;
    }

    public getMConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mConveyorBelt01;
    }

    private getMConveyorBelt01ForAngular__CachedResult: string = undefined;
    public getMConveyorBelt01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMConveyorBelt01ForAngular__CachedResult === undefined) {
            this.getMConveyorBelt01ForAngular__CachedResult = null;
            this.getMConveyorBelt01ForAngular__update();
        }
        return this.getMConveyorBelt01ForAngular__CachedResult;
    }

    public getMConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.getMConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('getMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getMConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getMConveyorBelt01ForAngular__update())
        )).then(__v => this.getMConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01");
    }

    public notifyMConveyorBelt01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mConveyorBelt01", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMConveyorBelt01ForAngular__update();
    }

    public setMConveyorBelt01(val: string) {
        this._mConveyorBelt01SetExternally = true;
        this._mConveyorBelt01 = val;
        this.notifyMConveyorBelt01Observers();
    }

    setMConveyorBelt01Internal(val: string) {
        this._mConveyorBelt01 = val;
    }

    public getMVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mVacuumGripper01;
    }

    private getMVacuumGripper01ForAngular__CachedResult: string = undefined;
    public getMVacuumGripper01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMVacuumGripper01ForAngular__CachedResult === undefined) {
            this.getMVacuumGripper01ForAngular__CachedResult = null;
            this.getMVacuumGripper01ForAngular__update();
        }
        return this.getMVacuumGripper01ForAngular__CachedResult;
    }

    public getMVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.getMVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('getMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getMVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getMVacuumGripper01ForAngular__update())
        )).then(__v => this.getMVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01");
    }

    public notifyMVacuumGripper01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mVacuumGripper01", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMVacuumGripper01ForAngular__update();
    }

    public setMVacuumGripper01(val: string) {
        this._mVacuumGripper01SetExternally = true;
        this._mVacuumGripper01 = val;
        this.notifyMVacuumGripper01Observers();
    }

    setMVacuumGripper01Internal(val: string) {
        this._mVacuumGripper01 = val;
    }

    public getMMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mMultiProcessing01;
    }

    private getMMultiProcessing01ForAngular__CachedResult: string = undefined;
    public getMMultiProcessing01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMMultiProcessing01ForAngular__CachedResult === undefined) {
            this.getMMultiProcessing01ForAngular__CachedResult = null;
            this.getMMultiProcessing01ForAngular__update();
        }
        return this.getMMultiProcessing01ForAngular__CachedResult;
    }

    public getMMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.getMMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('getMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getMMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getMMultiProcessing01ForAngular__update())
        )).then(__v => this.getMMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01");
    }

    public notifyMMultiProcessing01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mMultiProcessing01", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMMultiProcessing01ForAngular__update();
    }

    public setMMultiProcessing01(val: string) {
        this._mMultiProcessing01SetExternally = true;
        this._mMultiProcessing01 = val;
        this.notifyMMultiProcessing01Observers();
    }

    setMMultiProcessing01Internal(val: string) {
        this._mMultiProcessing01 = val;
    }

    public getMHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._mHighBay01;
    }

    private getMHighBay01ForAngular__CachedResult: string = undefined;
    public getMHighBay01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMHighBay01ForAngular__CachedResult === undefined) {
            this.getMHighBay01ForAngular__CachedResult = null;
            this.getMHighBay01ForAngular__update();
        }
        return this.getMHighBay01ForAngular__CachedResult;
    }

    public getMHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.getMHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('getMHighBay01ForAngular__update' + this.computeHash([]), () => this.getMHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMHighBay01ForAngular__update' + this.computeHash([]), () => this.getMHighBay01ForAngular__update())
        )).then(__v => this.getMHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01");
    }

    public notifyMHighBay01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_mHighBay01", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getMHighBay01ForAngular__update();
    }

    public setMHighBay01(val: string) {
        this._mHighBay01SetExternally = true;
        this._mHighBay01 = val;
        this.notifyMHighBay01Observers();
    }

    setMHighBay01Internal(val: string) {
        this._mHighBay01 = val;
    }

    public getRestoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._restoreDefaults));
    }

    private getRestoreDefaultsForAngular__CachedResult: (p1: void) => void = undefined;
    public getRestoreDefaultsForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestoreDefaultsForAngular__CachedResult === undefined) {
            this.getRestoreDefaultsForAngular__CachedResult = null;
            this.getRestoreDefaultsForAngular__update();
        }
        return this.getRestoreDefaultsForAngular__CachedResult;
    }

    public getRestoreDefaultsForAngular__update(): void {
        
        Promise.resolve(this.getRestoreDefaultsForAngular(
            this.createDomainObserverRegisterFunction('getRestoreDefaultsForAngular__update' + this.computeHash([]), () => this.getRestoreDefaultsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestoreDefaultsForAngular__update' + this.computeHash([]), () => this.getRestoreDefaultsForAngular__update())
        )).then(__v => this.getRestoreDefaultsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestoreDefaultsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getRestoreDefaults(), "_restoreDefaults")));
    }

    public notifyRestoreDefaultsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_restoreDefaults", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getRestoreDefaultsForAngular__update();
    }

    public setRestoreDefaults(val: (p1: void) => void) {
        this._restoreDefaultsSetExternally = true;
        this._restoreDefaults = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyRestoreDefaultsObservers();
    }

    setRestoreDefaultsInternal(val: (p1: void) => void) {
        this._restoreDefaults = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getFormTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulated duration, speed and package interval";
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

    public daysValidity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getDaysInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getDaysInputInputTypeForAngular__CachedResult: string = undefined;
    public getDaysInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputInputTypeForAngular__CachedResult === undefined) {
            this.getDaysInputInputTypeForAngular__CachedResult = null;
            this.getDaysInputInputTypeForAngular__update();
        }
        return this.getDaysInputInputTypeForAngular__CachedResult;
    }

    public getDaysInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDaysInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputInputTypeForAngular__update' + this.computeHash([]), () => this.getDaysInputInputTypeForAngular__update())
        )).then(__v => this.getDaysInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Days (0 to 365)";
        return val_$;
    }

    private getDaysInputLabelTextForAngular__CachedResult: string = undefined;
    public getDaysInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputLabelTextForAngular__CachedResult === undefined) {
            this.getDaysInputLabelTextForAngular__CachedResult = null;
            this.getDaysInputLabelTextForAngular__update();
        }
        return this.getDaysInputLabelTextForAngular__CachedResult;
    }

    public getDaysInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDaysInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDaysInputLabelTextForAngular__update())
        )).then(__v => this.getDaysInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days");
        return val_$;
    }

    private getDaysInputEntryForAngular__CachedResult: string = undefined;
    public getDaysInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputEntryForAngular__CachedResult === undefined) {
            this.getDaysInputEntryForAngular__CachedResult = null;
            this.getDaysInputEntryForAngular__update();
        }
        return this.getDaysInputEntryForAngular__CachedResult;
    }

    public getDaysInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputEntryForAngular__update' + this.computeHash([]), () => this.getDaysInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputEntryForAngular__update' + this.computeHash([]), () => this.getDaysInputEntryForAngular__update())
        )).then(__v => this.getDaysInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDaysInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDaysInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDaysInputEntry(conv_val_$);
        this.setDays(val_$);
    }

    public getDaysInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.daysValidity(__regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDaysInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getDaysInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysInputValidityForAngular__CachedResult === undefined) {
            this.getDaysInputValidityForAngular__CachedResult = null;
            this.getDaysInputValidityForAngular__update();
        }
        return this.getDaysInputValidityForAngular__CachedResult;
    }

    public getDaysInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getDaysInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getDaysInputValidityForAngular__update' + this.computeHash([]), () => this.getDaysInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysInputValidityForAngular__update' + this.computeHash([]), () => this.getDaysInputValidityForAngular__update())
        )).then(__v => this.getDaysInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getDaysInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public hoursValidity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getHoursInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getHoursInputInputTypeForAngular__CachedResult: string = undefined;
    public getHoursInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputInputTypeForAngular__CachedResult === undefined) {
            this.getHoursInputInputTypeForAngular__CachedResult = null;
            this.getHoursInputInputTypeForAngular__update();
        }
        return this.getHoursInputInputTypeForAngular__CachedResult;
    }

    public getHoursInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputInputTypeForAngular__update' + this.computeHash([]), () => this.getHoursInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputInputTypeForAngular__update' + this.computeHash([]), () => this.getHoursInputInputTypeForAngular__update())
        )).then(__v => this.getHoursInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Hours (0 to 23)";
        return val_$;
    }

    private getHoursInputLabelTextForAngular__CachedResult: string = undefined;
    public getHoursInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputLabelTextForAngular__CachedResult === undefined) {
            this.getHoursInputLabelTextForAngular__CachedResult = null;
            this.getHoursInputLabelTextForAngular__update();
        }
        return this.getHoursInputLabelTextForAngular__CachedResult;
    }

    public getHoursInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHoursInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHoursInputLabelTextForAngular__update())
        )).then(__v => this.getHoursInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours");
        return val_$;
    }

    private getHoursInputEntryForAngular__CachedResult: string = undefined;
    public getHoursInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputEntryForAngular__CachedResult === undefined) {
            this.getHoursInputEntryForAngular__CachedResult = null;
            this.getHoursInputEntryForAngular__update();
        }
        return this.getHoursInputEntryForAngular__CachedResult;
    }

    public getHoursInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputEntryForAngular__update' + this.computeHash([]), () => this.getHoursInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputEntryForAngular__update' + this.computeHash([]), () => this.getHoursInputEntryForAngular__update())
        )).then(__v => this.getHoursInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHoursInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHoursInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHoursInputEntry(conv_val_$);
        this.setHours(val_$);
    }

    public getHoursInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.hoursValidity(__regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHoursInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getHoursInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursInputValidityForAngular__CachedResult === undefined) {
            this.getHoursInputValidityForAngular__CachedResult = null;
            this.getHoursInputValidityForAngular__update();
        }
        return this.getHoursInputValidityForAngular__CachedResult;
    }

    public getHoursInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getHoursInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getHoursInputValidityForAngular__update' + this.computeHash([]), () => this.getHoursInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursInputValidityForAngular__update' + this.computeHash([]), () => this.getHoursInputValidityForAngular__update())
        )).then(__v => this.getHoursInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getHoursInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public minutesValidity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getMinutesInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getMinutesInputInputTypeForAngular__CachedResult: string = undefined;
    public getMinutesInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputInputTypeForAngular__CachedResult === undefined) {
            this.getMinutesInputInputTypeForAngular__CachedResult = null;
            this.getMinutesInputInputTypeForAngular__update();
        }
        return this.getMinutesInputInputTypeForAngular__CachedResult;
    }

    public getMinutesInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputInputTypeForAngular__update' + this.computeHash([]), () => this.getMinutesInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputInputTypeForAngular__update' + this.computeHash([]), () => this.getMinutesInputInputTypeForAngular__update())
        )).then(__v => this.getMinutesInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMinutesInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Minutes (0 to 59)";
        return val_$;
    }

    private getMinutesInputLabelTextForAngular__CachedResult: string = undefined;
    public getMinutesInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputLabelTextForAngular__CachedResult === undefined) {
            this.getMinutesInputLabelTextForAngular__CachedResult = null;
            this.getMinutesInputLabelTextForAngular__update();
        }
        return this.getMinutesInputLabelTextForAngular__CachedResult;
    }

    public getMinutesInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMinutesInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMinutesInputLabelTextForAngular__update())
        )).then(__v => this.getMinutesInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMinutesInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes");
        return val_$;
    }

    private getMinutesInputEntryForAngular__CachedResult: string = undefined;
    public getMinutesInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputEntryForAngular__CachedResult === undefined) {
            this.getMinutesInputEntryForAngular__CachedResult = null;
            this.getMinutesInputEntryForAngular__update();
        }
        return this.getMinutesInputEntryForAngular__CachedResult;
    }

    public getMinutesInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputEntryForAngular__update' + this.computeHash([]), () => this.getMinutesInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputEntryForAngular__update' + this.computeHash([]), () => this.getMinutesInputEntryForAngular__update())
        )).then(__v => this.getMinutesInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMinutesInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMinutesInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMinutesInputEntry(conv_val_$);
        this.setMinutes(val_$);
    }

    public getMinutesInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.minutesValidity(__regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMinutesInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getMinutesInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesInputValidityForAngular__CachedResult === undefined) {
            this.getMinutesInputValidityForAngular__CachedResult = null;
            this.getMinutesInputValidityForAngular__update();
        }
        return this.getMinutesInputValidityForAngular__CachedResult;
    }

    public getMinutesInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getMinutesInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getMinutesInputValidityForAngular__update' + this.computeHash([]), () => this.getMinutesInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesInputValidityForAngular__update' + this.computeHash([]), () => this.getMinutesInputValidityForAngular__update())
        )).then(__v => this.getMinutesInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getMinutesInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public speedValidity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getSpeedInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getSpeedInputInputTypeForAngular__CachedResult: string = undefined;
    public getSpeedInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputInputTypeForAngular__CachedResult === undefined) {
            this.getSpeedInputInputTypeForAngular__CachedResult = null;
            this.getSpeedInputInputTypeForAngular__update();
        }
        return this.getSpeedInputInputTypeForAngular__CachedResult;
    }

    public getSpeedInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSpeedInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSpeedInputInputTypeForAngular__update())
        )).then(__v => this.getSpeedInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Speed multiplier (1 to 500)";
        return val_$;
    }

    private getSpeedInputLabelTextForAngular__CachedResult: string = undefined;
    public getSpeedInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputLabelTextForAngular__CachedResult === undefined) {
            this.getSpeedInputLabelTextForAngular__CachedResult = null;
            this.getSpeedInputLabelTextForAngular__update();
        }
        return this.getSpeedInputLabelTextForAngular__CachedResult;
    }

    public getSpeedInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSpeedInputLabelTextForAngular__update())
        )).then(__v => this.getSpeedInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier");
        return val_$;
    }

    private getSpeedInputEntryForAngular__CachedResult: string = undefined;
    public getSpeedInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputEntryForAngular__CachedResult === undefined) {
            this.getSpeedInputEntryForAngular__CachedResult = null;
            this.getSpeedInputEntryForAngular__update();
        }
        return this.getSpeedInputEntryForAngular__CachedResult;
    }

    public getSpeedInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSpeedInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputEntryForAngular__update' + this.computeHash([]), () => this.getSpeedInputEntryForAngular__update())
        )).then(__v => this.getSpeedInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSpeedInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSpeedInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSpeedInputEntry(conv_val_$);
        this.setSpeedMultiplier(val_$);
    }

    public getSpeedInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.speedValidity(__regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSpeedInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getSpeedInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedInputValidityForAngular__CachedResult === undefined) {
            this.getSpeedInputValidityForAngular__CachedResult = null;
            this.getSpeedInputValidityForAngular__update();
        }
        return this.getSpeedInputValidityForAngular__CachedResult;
    }

    public getSpeedInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getSpeedInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getSpeedInputValidityForAngular__update' + this.computeHash([]), () => this.getSpeedInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedInputValidityForAngular__update' + this.computeHash([]), () => this.getSpeedInputValidityForAngular__update())
        )).then(__v => this.getSpeedInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getSpeedInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public intervalValidity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getIntervalInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getIntervalInputInputTypeForAngular__CachedResult: string = undefined;
    public getIntervalInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputInputTypeForAngular__CachedResult === undefined) {
            this.getIntervalInputInputTypeForAngular__CachedResult = null;
            this.getIntervalInputInputTypeForAngular__update();
        }
        return this.getIntervalInputInputTypeForAngular__CachedResult;
    }

    public getIntervalInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputInputTypeForAngular__update' + this.computeHash([]), () => this.getIntervalInputInputTypeForAngular__update())
        )).then(__v => this.getIntervalInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Package interval in minutes (1.0 to 5.0)";
        return val_$;
    }

    private getIntervalInputLabelTextForAngular__CachedResult: string = undefined;
    public getIntervalInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputLabelTextForAngular__CachedResult === undefined) {
            this.getIntervalInputLabelTextForAngular__CachedResult = null;
            this.getIntervalInputLabelTextForAngular__update();
        }
        return this.getIntervalInputLabelTextForAngular__CachedResult;
    }

    public getIntervalInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputLabelTextForAngular__update' + this.computeHash([]), () => this.getIntervalInputLabelTextForAngular__update())
        )).then(__v => this.getIntervalInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval");
        return val_$;
    }

    private getIntervalInputEntryForAngular__CachedResult: string = undefined;
    public getIntervalInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputEntryForAngular__CachedResult === undefined) {
            this.getIntervalInputEntryForAngular__CachedResult = null;
            this.getIntervalInputEntryForAngular__update();
        }
        return this.getIntervalInputEntryForAngular__CachedResult;
    }

    public getIntervalInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputEntryForAngular__update' + this.computeHash([]), () => this.getIntervalInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputEntryForAngular__update' + this.computeHash([]), () => this.getIntervalInputEntryForAngular__update())
        )).then(__v => this.getIntervalInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertIntervalInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setIntervalInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertIntervalInputEntry(conv_val_$);
        this.setPackageGenerationInterval(val_$);
    }

    public getIntervalInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.intervalValidity(__regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getIntervalInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getIntervalInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalInputValidityForAngular__CachedResult === undefined) {
            this.getIntervalInputValidityForAngular__CachedResult = null;
            this.getIntervalInputValidityForAngular__update();
        }
        return this.getIntervalInputValidityForAngular__CachedResult;
    }

    public getIntervalInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getIntervalInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getIntervalInputValidityForAngular__update' + this.computeHash([]), () => this.getIntervalInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalInputValidityForAngular__update' + this.computeHash([]), () => this.getIntervalInputValidityForAngular__update())
        )).then(__v => this.getIntervalInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getIntervalInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMainRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMainRowHeightForAngular__CachedResult: string = undefined;
    public getMainRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMainRowHeightForAngular__CachedResult === undefined) {
            this.getMainRowHeightForAngular__CachedResult = null;
            this.getMainRowHeightForAngular__update();
        }
        return this.getMainRowHeightForAngular__CachedResult;
    }

    public getMainRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMainRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMainRowHeightForAngular__update' + this.computeHash([]), () => this.getMainRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMainRowHeightForAngular__update' + this.computeHash([]), () => this.getMainRowHeightForAngular__update())
        )).then(__v => this.getMainRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMainRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMainRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public durationInfo(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.durationInfo(__regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days"), __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours"), __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationTextValueForAngular__CachedResult: string = undefined;
    public getDurationTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationTextValueForAngular__CachedResult === undefined) {
            this.getDurationTextValueForAngular__CachedResult = null;
            this.getDurationTextValueForAngular__update();
        }
        return this.getDurationTextValueForAngular__CachedResult;
    }

    public getDurationTextValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationTextValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([]), () => this.getDurationTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([]), () => this.getDurationTextValueForAngular__update())
        )).then(__v => this.getDurationTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Power multiplier per machine (0.5 to 2.0), in process order";
        return val_$;
    }

    private getMachineTitleValueForAngular__CachedResult: string = undefined;
    public getMachineTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineTitleValueForAngular__CachedResult === undefined) {
            this.getMachineTitleValueForAngular__CachedResult = null;
            this.getMachineTitleValueForAngular__update();
        }
        return this.getMachineTitleValueForAngular__CachedResult;
    }

    public getMachineTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineTitleValueForAngular__update' + this.computeHash([]), () => this.getMachineTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineTitleValueForAngular__update' + this.computeHash([]), () => this.getMachineTitleValueForAngular__update())
        )).then(__v => this.getMachineTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public sortingLine01Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getSortingLineInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getSortingLineInputInputTypeForAngular__CachedResult: string = undefined;
    public getSortingLineInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputInputTypeForAngular__CachedResult === undefined) {
            this.getSortingLineInputInputTypeForAngular__CachedResult = null;
            this.getSortingLineInputInputTypeForAngular__update();
        }
        return this.getSortingLineInputInputTypeForAngular__CachedResult;
    }

    public getSortingLineInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSortingLineInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputInputTypeForAngular__update' + this.computeHash([]), () => this.getSortingLineInputInputTypeForAngular__update())
        )).then(__v => this.getSortingLineInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "SortingLine01";
        return val_$;
    }

    private getSortingLineInputLabelTextForAngular__CachedResult: string = undefined;
    public getSortingLineInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputLabelTextForAngular__CachedResult === undefined) {
            this.getSortingLineInputLabelTextForAngular__CachedResult = null;
            this.getSortingLineInputLabelTextForAngular__update();
        }
        return this.getSortingLineInputLabelTextForAngular__CachedResult;
    }

    public getSortingLineInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortingLineInputLabelTextForAngular__update())
        )).then(__v => this.getSortingLineInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLineInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01");
        return val_$;
    }

    private getSortingLineInputEntryForAngular__CachedResult: string = undefined;
    public getSortingLineInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputEntryForAngular__CachedResult === undefined) {
            this.getSortingLineInputEntryForAngular__CachedResult = null;
            this.getSortingLineInputEntryForAngular__update();
        }
        return this.getSortingLineInputEntryForAngular__CachedResult;
    }

    public getSortingLineInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputEntryForAngular__update' + this.computeHash([]), () => this.getSortingLineInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputEntryForAngular__update' + this.computeHash([]), () => this.getSortingLineInputEntryForAngular__update())
        )).then(__v => this.getSortingLineInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLineInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLineInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSortingLineInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSortingLineInputEntry(conv_val_$);
        this.setMSortingLine01(val_$);
    }

    public getSortingLineInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.sortingLine01Validity(__regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSortingLineInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getSortingLineInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLineInputValidityForAngular__CachedResult === undefined) {
            this.getSortingLineInputValidityForAngular__CachedResult = null;
            this.getSortingLineInputValidityForAngular__update();
        }
        return this.getSortingLineInputValidityForAngular__CachedResult;
    }

    public getSortingLineInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getSortingLineInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getSortingLineInputValidityForAngular__update' + this.computeHash([]), () => this.getSortingLineInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLineInputValidityForAngular__update' + this.computeHash([]), () => this.getSortingLineInputValidityForAngular__update())
        )).then(__v => this.getSortingLineInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLineInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getSortingLineInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper02Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getGripper2InputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getGripper2InputInputTypeForAngular__CachedResult: string = undefined;
    public getGripper2InputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2InputInputTypeForAngular__CachedResult === undefined) {
            this.getGripper2InputInputTypeForAngular__CachedResult = null;
            this.getGripper2InputInputTypeForAngular__update();
        }
        return this.getGripper2InputInputTypeForAngular__CachedResult;
    }

    public getGripper2InputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getGripper2InputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getGripper2InputInputTypeForAngular__update' + this.computeHash([]), () => this.getGripper2InputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2InputInputTypeForAngular__update' + this.computeHash([]), () => this.getGripper2InputInputTypeForAngular__update())
        )).then(__v => this.getGripper2InputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2InputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2InputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper02";
        return val_$;
    }

    private getGripper2InputLabelTextForAngular__CachedResult: string = undefined;
    public getGripper2InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2InputLabelTextForAngular__CachedResult === undefined) {
            this.getGripper2InputLabelTextForAngular__CachedResult = null;
            this.getGripper2InputLabelTextForAngular__update();
        }
        return this.getGripper2InputLabelTextForAngular__CachedResult;
    }

    public getGripper2InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getGripper2InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getGripper2InputLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper2InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2InputLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper2InputLabelTextForAngular__update())
        )).then(__v => this.getGripper2InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper2InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02");
        return val_$;
    }

    private getGripper2InputEntryForAngular__CachedResult: string = undefined;
    public getGripper2InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2InputEntryForAngular__CachedResult === undefined) {
            this.getGripper2InputEntryForAngular__CachedResult = null;
            this.getGripper2InputEntryForAngular__update();
        }
        return this.getGripper2InputEntryForAngular__CachedResult;
    }

    public getGripper2InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getGripper2InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getGripper2InputEntryForAngular__update' + this.computeHash([]), () => this.getGripper2InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2InputEntryForAngular__update' + this.computeHash([]), () => this.getGripper2InputEntryForAngular__update())
        )).then(__v => this.getGripper2InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper2InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertGripper2InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setGripper2InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertGripper2InputEntry(conv_val_$);
        this.setMVacuumGripper02(val_$);
    }

    public getGripper2InputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.vacuumGripper02Validity(__regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGripper2InputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getGripper2InputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper2InputValidityForAngular__CachedResult === undefined) {
            this.getGripper2InputValidityForAngular__CachedResult = null;
            this.getGripper2InputValidityForAngular__update();
        }
        return this.getGripper2InputValidityForAngular__CachedResult;
    }

    public getGripper2InputValidityForAngular__update(): void {
        
        Promise.resolve(this.getGripper2InputValidityForAngular(
            this.createDomainObserverRegisterFunction('getGripper2InputValidityForAngular__update' + this.computeHash([]), () => this.getGripper2InputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper2InputValidityForAngular__update' + this.computeHash([]), () => this.getGripper2InputValidityForAngular__update())
        )).then(__v => this.getGripper2InputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper2InputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getGripper2InputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public conveyorBelt01Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getBeltInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getBeltInputInputTypeForAngular__CachedResult: string = undefined;
    public getBeltInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltInputInputTypeForAngular__CachedResult === undefined) {
            this.getBeltInputInputTypeForAngular__CachedResult = null;
            this.getBeltInputInputTypeForAngular__update();
        }
        return this.getBeltInputInputTypeForAngular__CachedResult;
    }

    public getBeltInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getBeltInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getBeltInputInputTypeForAngular__update' + this.computeHash([]), () => this.getBeltInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltInputInputTypeForAngular__update' + this.computeHash([]), () => this.getBeltInputInputTypeForAngular__update())
        )).then(__v => this.getBeltInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ConveyorBelt01";
        return val_$;
    }

    private getBeltInputLabelTextForAngular__CachedResult: string = undefined;
    public getBeltInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltInputLabelTextForAngular__CachedResult === undefined) {
            this.getBeltInputLabelTextForAngular__CachedResult = null;
            this.getBeltInputLabelTextForAngular__update();
        }
        return this.getBeltInputLabelTextForAngular__CachedResult;
    }

    public getBeltInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getBeltInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getBeltInputLabelTextForAngular__update' + this.computeHash([]), () => this.getBeltInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltInputLabelTextForAngular__update' + this.computeHash([]), () => this.getBeltInputLabelTextForAngular__update())
        )).then(__v => this.getBeltInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBeltInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01");
        return val_$;
    }

    private getBeltInputEntryForAngular__CachedResult: string = undefined;
    public getBeltInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltInputEntryForAngular__CachedResult === undefined) {
            this.getBeltInputEntryForAngular__CachedResult = null;
            this.getBeltInputEntryForAngular__update();
        }
        return this.getBeltInputEntryForAngular__CachedResult;
    }

    public getBeltInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getBeltInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getBeltInputEntryForAngular__update' + this.computeHash([]), () => this.getBeltInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltInputEntryForAngular__update' + this.computeHash([]), () => this.getBeltInputEntryForAngular__update())
        )).then(__v => this.getBeltInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBeltInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertBeltInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setBeltInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertBeltInputEntry(conv_val_$);
        this.setMConveyorBelt01(val_$);
    }

    public getBeltInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.conveyorBelt01Validity(__regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getBeltInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getBeltInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBeltInputValidityForAngular__CachedResult === undefined) {
            this.getBeltInputValidityForAngular__CachedResult = null;
            this.getBeltInputValidityForAngular__update();
        }
        return this.getBeltInputValidityForAngular__CachedResult;
    }

    public getBeltInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getBeltInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getBeltInputValidityForAngular__update' + this.computeHash([]), () => this.getBeltInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBeltInputValidityForAngular__update' + this.computeHash([]), () => this.getBeltInputValidityForAngular__update())
        )).then(__v => this.getBeltInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBeltInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getBeltInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public vacuumGripper01Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getGripper1InputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getGripper1InputInputTypeForAngular__CachedResult: string = undefined;
    public getGripper1InputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1InputInputTypeForAngular__CachedResult === undefined) {
            this.getGripper1InputInputTypeForAngular__CachedResult = null;
            this.getGripper1InputInputTypeForAngular__update();
        }
        return this.getGripper1InputInputTypeForAngular__CachedResult;
    }

    public getGripper1InputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getGripper1InputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getGripper1InputInputTypeForAngular__update' + this.computeHash([]), () => this.getGripper1InputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1InputInputTypeForAngular__update' + this.computeHash([]), () => this.getGripper1InputInputTypeForAngular__update())
        )).then(__v => this.getGripper1InputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1InputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1InputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper01";
        return val_$;
    }

    private getGripper1InputLabelTextForAngular__CachedResult: string = undefined;
    public getGripper1InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1InputLabelTextForAngular__CachedResult === undefined) {
            this.getGripper1InputLabelTextForAngular__CachedResult = null;
            this.getGripper1InputLabelTextForAngular__update();
        }
        return this.getGripper1InputLabelTextForAngular__CachedResult;
    }

    public getGripper1InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getGripper1InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getGripper1InputLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper1InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1InputLabelTextForAngular__update' + this.computeHash([]), () => this.getGripper1InputLabelTextForAngular__update())
        )).then(__v => this.getGripper1InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGripper1InputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01");
        return val_$;
    }

    private getGripper1InputEntryForAngular__CachedResult: string = undefined;
    public getGripper1InputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1InputEntryForAngular__CachedResult === undefined) {
            this.getGripper1InputEntryForAngular__CachedResult = null;
            this.getGripper1InputEntryForAngular__update();
        }
        return this.getGripper1InputEntryForAngular__CachedResult;
    }

    public getGripper1InputEntryForAngular__update(): void {
        
        Promise.resolve(this.getGripper1InputEntryForAngular(
            this.createDomainObserverRegisterFunction('getGripper1InputEntryForAngular__update' + this.computeHash([]), () => this.getGripper1InputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1InputEntryForAngular__update' + this.computeHash([]), () => this.getGripper1InputEntryForAngular__update())
        )).then(__v => this.getGripper1InputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1InputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGripper1InputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertGripper1InputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setGripper1InputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertGripper1InputEntry(conv_val_$);
        this.setMVacuumGripper01(val_$);
    }

    public getGripper1InputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.vacuumGripper01Validity(__regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGripper1InputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getGripper1InputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGripper1InputValidityForAngular__CachedResult === undefined) {
            this.getGripper1InputValidityForAngular__CachedResult = null;
            this.getGripper1InputValidityForAngular__update();
        }
        return this.getGripper1InputValidityForAngular__CachedResult;
    }

    public getGripper1InputValidityForAngular__update(): void {
        
        Promise.resolve(this.getGripper1InputValidityForAngular(
            this.createDomainObserverRegisterFunction('getGripper1InputValidityForAngular__update' + this.computeHash([]), () => this.getGripper1InputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGripper1InputValidityForAngular__update' + this.computeHash([]), () => this.getGripper1InputValidityForAngular__update())
        )).then(__v => this.getGripper1InputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGripper1InputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getGripper1InputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public multiProcessing01Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getMultiInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getMultiInputInputTypeForAngular__CachedResult: string = undefined;
    public getMultiInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiInputInputTypeForAngular__CachedResult === undefined) {
            this.getMultiInputInputTypeForAngular__CachedResult = null;
            this.getMultiInputInputTypeForAngular__update();
        }
        return this.getMultiInputInputTypeForAngular__CachedResult;
    }

    public getMultiInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getMultiInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getMultiInputInputTypeForAngular__update' + this.computeHash([]), () => this.getMultiInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiInputInputTypeForAngular__update' + this.computeHash([]), () => this.getMultiInputInputTypeForAngular__update())
        )).then(__v => this.getMultiInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "MultiProcessing01";
        return val_$;
    }

    private getMultiInputLabelTextForAngular__CachedResult: string = undefined;
    public getMultiInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiInputLabelTextForAngular__CachedResult === undefined) {
            this.getMultiInputLabelTextForAngular__CachedResult = null;
            this.getMultiInputLabelTextForAngular__update();
        }
        return this.getMultiInputLabelTextForAngular__CachedResult;
    }

    public getMultiInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getMultiInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getMultiInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiInputLabelTextForAngular__update' + this.computeHash([]), () => this.getMultiInputLabelTextForAngular__update())
        )).then(__v => this.getMultiInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01");
        return val_$;
    }

    private getMultiInputEntryForAngular__CachedResult: string = undefined;
    public getMultiInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiInputEntryForAngular__CachedResult === undefined) {
            this.getMultiInputEntryForAngular__CachedResult = null;
            this.getMultiInputEntryForAngular__update();
        }
        return this.getMultiInputEntryForAngular__CachedResult;
    }

    public getMultiInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getMultiInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getMultiInputEntryForAngular__update' + this.computeHash([]), () => this.getMultiInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiInputEntryForAngular__update' + this.computeHash([]), () => this.getMultiInputEntryForAngular__update())
        )).then(__v => this.getMultiInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMultiInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMultiInputEntry(conv_val_$);
        this.setMMultiProcessing01(val_$);
    }

    public getMultiInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.multiProcessing01Validity(__regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMultiInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getMultiInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiInputValidityForAngular__CachedResult === undefined) {
            this.getMultiInputValidityForAngular__CachedResult = null;
            this.getMultiInputValidityForAngular__update();
        }
        return this.getMultiInputValidityForAngular__CachedResult;
    }

    public getMultiInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getMultiInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getMultiInputValidityForAngular__update' + this.computeHash([]), () => this.getMultiInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiInputValidityForAngular__update' + this.computeHash([]), () => this.getMultiInputValidityForAngular__update())
        )).then(__v => this.getMultiInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getMultiInputValidity(__regObsToDomainObj, __regObsToStateVar);
    }

    public highBay01Validity(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return null;
    }

    public getHighBayInputInputType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "number";
        return val_$;
    }

    private getHighBayInputInputTypeForAngular__CachedResult: string = undefined;
    public getHighBayInputInputTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputInputTypeForAngular__CachedResult === undefined) {
            this.getHighBayInputInputTypeForAngular__CachedResult = null;
            this.getHighBayInputInputTypeForAngular__update();
        }
        return this.getHighBayInputInputTypeForAngular__CachedResult;
    }

    public getHighBayInputInputTypeForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputInputTypeForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputInputTypeForAngular__update' + this.computeHash([]), () => this.getHighBayInputInputTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputInputTypeForAngular__update' + this.computeHash([]), () => this.getHighBayInputInputTypeForAngular__update())
        )).then(__v => this.getHighBayInputInputTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputInputTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayInputInputType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "HighBay01";
        return val_$;
    }

    private getHighBayInputLabelTextForAngular__CachedResult: string = undefined;
    public getHighBayInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputLabelTextForAngular__CachedResult === undefined) {
            this.getHighBayInputLabelTextForAngular__CachedResult = null;
            this.getHighBayInputLabelTextForAngular__update();
        }
        return this.getHighBayInputLabelTextForAngular__CachedResult;
    }

    public getHighBayInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputLabelTextForAngular__update' + this.computeHash([]), () => this.getHighBayInputLabelTextForAngular__update())
        )).then(__v => this.getHighBayInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBayInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01");
        return val_$;
    }

    private getHighBayInputEntryForAngular__CachedResult: string = undefined;
    public getHighBayInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputEntryForAngular__CachedResult === undefined) {
            this.getHighBayInputEntryForAngular__CachedResult = null;
            this.getHighBayInputEntryForAngular__update();
        }
        return this.getHighBayInputEntryForAngular__CachedResult;
    }

    public getHighBayInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputEntryForAngular__update' + this.computeHash([]), () => this.getHighBayInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputEntryForAngular__update' + this.computeHash([]), () => this.getHighBayInputEntryForAngular__update())
        )).then(__v => this.getHighBayInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBayInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBayInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHighBayInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHighBayInputEntry(conv_val_$);
        this.setMHighBay01(val_$);
    }

    public getHighBayInputValidity(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        if (false){
            return null;
        }
        const val_$: GemTextInputValidity = this.highBay01Validity(__regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHighBayInputValidityForAngular__CachedResult: GemTextInputValidity = undefined;
    public getHighBayInputValidityForAngular__ChangeDetection(): GemTextInputValidity {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBayInputValidityForAngular__CachedResult === undefined) {
            this.getHighBayInputValidityForAngular__CachedResult = null;
            this.getHighBayInputValidityForAngular__update();
        }
        return this.getHighBayInputValidityForAngular__CachedResult;
    }

    public getHighBayInputValidityForAngular__update(): void {
        
        Promise.resolve(this.getHighBayInputValidityForAngular(
            this.createDomainObserverRegisterFunction('getHighBayInputValidityForAngular__update' + this.computeHash([]), () => this.getHighBayInputValidityForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBayInputValidityForAngular__update' + this.computeHash([]), () => this.getHighBayInputValidityForAngular__update())
        )).then(__v => this.getHighBayInputValidityForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBayInputValidityForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemTextInputValidity {
        return this.getHighBayInputValidity(__regObsToDomainObj, __regObsToStateVar);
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

    public async problemInfo(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, val_$_$4: string, val_$_$5: string, val_$_$6: string, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getProblemTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.problemInfo(__regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days"), __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours"), __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval"), __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01"), __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02"), __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01"), __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01"), __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01"), __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getProblemTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getProblemTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRestoreButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Restore defaults";
        return val_$;
    }

    private getRestoreButtonLabelForAngular__CachedResult: string = undefined;
    public getRestoreButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestoreButtonLabelForAngular__CachedResult === undefined) {
            this.getRestoreButtonLabelForAngular__CachedResult = null;
            this.getRestoreButtonLabelForAngular__update();
        }
        return this.getRestoreButtonLabelForAngular__CachedResult;
    }

    public getRestoreButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getRestoreButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getRestoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestoreButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestoreButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestoreButtonLabelForAngular__update())
        )).then(__v => this.getRestoreButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestoreButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRestoreButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public restoreButtonLeftClick(event_$: void) {
        if (this.getRestoreDefaults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getRestoreDefaults());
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

    initRestoreDefaults() {
        if (!this._restoreDefaultsSetExternally){
        }
    }

    initMHighBay01() {
        if (!this._mHighBay01SetExternally){
        }
        this.initRestoreDefaults();
    }

    initMMultiProcessing01() {
        if (!this._mMultiProcessing01SetExternally){
        }
        this.initMHighBay01();
    }

    initMVacuumGripper01() {
        if (!this._mVacuumGripper01SetExternally){
        }
        this.initMMultiProcessing01();
    }

    initMConveyorBelt01() {
        if (!this._mConveyorBelt01SetExternally){
        }
        this.initMVacuumGripper01();
    }

    initMVacuumGripper02() {
        if (!this._mVacuumGripper02SetExternally){
        }
        this.initMConveyorBelt01();
    }

    initMSortingLine01() {
        if (!this._mSortingLine01SetExternally){
        }
        this.initMVacuumGripper02();
    }

    initPackageGenerationInterval() {
        if (!this._packageGenerationIntervalSetExternally){
        }
        this.initMSortingLine01();
    }

    initSpeedMultiplier() {
        if (!this._speedMultiplierSetExternally){
        }
        this.initPackageGenerationInterval();
    }

    initMinutes() {
        if (!this._minutesSetExternally){
        }
        this.initSpeedMultiplier();
    }

    initHours() {
        if (!this._hoursSetExternally){
        }
        this.initMinutes();
    }

    initDays() {
        if (!this._daysSetExternally){
        }
        this.initHours();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initDays();
    }

    public destroy() {
    }
}
SimulationParameterFormTOP["__class"] = "gui.SimulationParameterFormTOP";



