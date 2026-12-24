/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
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

    /*private*/ _simulationDays: string;

    _simulationDaysSetExternally: boolean;

    /*private*/ _simulationHours: string;

    _simulationHoursSetExternally: boolean;

    /*private*/ _simulationMinutes: string;

    _simulationMinutesSetExternally: boolean;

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

    /*private*/ _restore: (p1: void) => void;

    _restoreSetExternally: boolean;

    public constructor() {
        if (this._simulationDays === undefined) { this._simulationDays = null; }
        this._simulationDaysSetExternally = false;
        if (this._simulationHours === undefined) { this._simulationHours = null; }
        this._simulationHoursSetExternally = false;
        if (this._simulationMinutes === undefined) { this._simulationMinutes = null; }
        this._simulationMinutesSetExternally = false;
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
        if (this._restore === undefined) { this._restore = null; }
        this._restoreSetExternally = false;
    }

    public getSimulationDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._simulationDays;
    }

    private getSimulationDaysForAngular__CachedResult: string = undefined;
    public getSimulationDaysForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationDaysForAngular__CachedResult === undefined) {
            this.getSimulationDaysForAngular__CachedResult = null;
            this.getSimulationDaysForAngular__update();
        }
        return this.getSimulationDaysForAngular__CachedResult;
    }

    public getSimulationDaysForAngular__update(): void {
        
        Promise.resolve(this.getSimulationDaysForAngular(
            this.createDomainObserverRegisterFunction('getSimulationDaysForAngular__update' + this.computeHash([]), () => this.getSimulationDaysForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationDaysForAngular__update' + this.computeHash([]), () => this.getSimulationDaysForAngular__update())
        )).then(__v => this.getSimulationDaysForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationDaysForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays");
    }

    public notifySimulationDaysObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationDays", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getSimulationDaysForAngular__update();
    }

    public setSimulationDays(val: string) {
        this._simulationDaysSetExternally = true;
        this._simulationDays = val;
        this.notifySimulationDaysObservers();
    }

    setSimulationDaysInternal(val: string) {
        this._simulationDays = val;
    }

    public getSimulationHours(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._simulationHours;
    }

    private getSimulationHoursForAngular__CachedResult: string = undefined;
    public getSimulationHoursForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationHoursForAngular__CachedResult === undefined) {
            this.getSimulationHoursForAngular__CachedResult = null;
            this.getSimulationHoursForAngular__update();
        }
        return this.getSimulationHoursForAngular__CachedResult;
    }

    public getSimulationHoursForAngular__update(): void {
        
        Promise.resolve(this.getSimulationHoursForAngular(
            this.createDomainObserverRegisterFunction('getSimulationHoursForAngular__update' + this.computeHash([]), () => this.getSimulationHoursForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationHoursForAngular__update' + this.computeHash([]), () => this.getSimulationHoursForAngular__update())
        )).then(__v => this.getSimulationHoursForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationHoursForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours");
    }

    public notifySimulationHoursObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationHours", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getSimulationHoursForAngular__update();
    }

    public setSimulationHours(val: string) {
        this._simulationHoursSetExternally = true;
        this._simulationHours = val;
        this.notifySimulationHoursObservers();
    }

    setSimulationHoursInternal(val: string) {
        this._simulationHours = val;
    }

    public getSimulationMinutes(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._simulationMinutes;
    }

    private getSimulationMinutesForAngular__CachedResult: string = undefined;
    public getSimulationMinutesForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationMinutesForAngular__CachedResult === undefined) {
            this.getSimulationMinutesForAngular__CachedResult = null;
            this.getSimulationMinutesForAngular__update();
        }
        return this.getSimulationMinutesForAngular__CachedResult;
    }

    public getSimulationMinutesForAngular__update(): void {
        
        Promise.resolve(this.getSimulationMinutesForAngular(
            this.createDomainObserverRegisterFunction('getSimulationMinutesForAngular__update' + this.computeHash([]), () => this.getSimulationMinutesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationMinutesForAngular__update' + this.computeHash([]), () => this.getSimulationMinutesForAngular__update())
        )).then(__v => this.getSimulationMinutesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationMinutesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes");
    }

    public notifySimulationMinutesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationMinutes", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getSimulationMinutesForAngular__update();
    }

    public setSimulationMinutes(val: string) {
        this._simulationMinutesSetExternally = true;
        this._simulationMinutes = val;
        this.notifySimulationMinutesObservers();
    }

    setSimulationMinutesInternal(val: string) {
        this._simulationMinutes = val;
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

    public getRestore(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._restore));
    }

    private getRestoreForAngular__CachedResult: (p1: void) => void = undefined;
    public getRestoreForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestoreForAngular__CachedResult === undefined) {
            this.getRestoreForAngular__CachedResult = null;
            this.getRestoreForAngular__update();
        }
        return this.getRestoreForAngular__CachedResult;
    }

    public getRestoreForAngular__update(): void {
        
        Promise.resolve(this.getRestoreForAngular(
            this.createDomainObserverRegisterFunction('getRestoreForAngular__update' + this.computeHash([]), () => this.getRestoreForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestoreForAngular__update' + this.computeHash([]), () => this.getRestoreForAngular__update())
        )).then(__v => this.getRestoreForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestoreForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getRestore(), "_restore")));
    }

    public notifyRestoreObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_restore", "gui.SimulationParameterForm" + this.uniqueIdentifier);
        this.getRestoreForAngular__update();
    }

    public setRestore(val: (p1: void) => void) {
        this._restoreSetExternally = true;
        this._restore = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyRestoreObservers();
    }

    setRestoreInternal(val: (p1: void) => void) {
        this._restore = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getDurationTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulated duration T";
        return val_$;
    }

    private getDurationTitleValueForAngular__CachedResult: string = undefined;
    public getDurationTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationTitleValueForAngular__CachedResult === undefined) {
            this.getDurationTitleValueForAngular__CachedResult = null;
            this.getDurationTitleValueForAngular__update();
        }
        return this.getDurationTitleValueForAngular__CachedResult;
    }

    public getDurationTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationTitleValueForAngular__update' + this.computeHash([]), () => this.getDurationTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationTitleValueForAngular__update' + this.computeHash([]), () => this.getDurationTitleValueForAngular__update())
        )).then(__v => this.getDurationTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysFieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "simulationDays";
        return val_$;
    }

    private getDaysFieldLabelForAngular__CachedResult: string = undefined;
    public getDaysFieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysFieldLabelForAngular__CachedResult === undefined) {
            this.getDaysFieldLabelForAngular__CachedResult = null;
            this.getDaysFieldLabelForAngular__update();
        }
        return this.getDaysFieldLabelForAngular__CachedResult;
    }

    public getDaysFieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getDaysFieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getDaysFieldLabelForAngular__update' + this.computeHash([]), () => this.getDaysFieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysFieldLabelForAngular__update' + this.computeHash([]), () => this.getDaysFieldLabelForAngular__update())
        )).then(__v => this.getDaysFieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysFieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysFieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysFieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "days";
        return val_$;
    }

    private getDaysFieldKindForAngular__CachedResult: string = undefined;
    public getDaysFieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysFieldKindForAngular__CachedResult === undefined) {
            this.getDaysFieldKindForAngular__CachedResult = null;
            this.getDaysFieldKindForAngular__update();
        }
        return this.getDaysFieldKindForAngular__CachedResult;
    }

    public getDaysFieldKindForAngular__update(): void {
        
        Promise.resolve(this.getDaysFieldKindForAngular(
            this.createDomainObserverRegisterFunction('getDaysFieldKindForAngular__update' + this.computeHash([]), () => this.getDaysFieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysFieldKindForAngular__update' + this.computeHash([]), () => this.getDaysFieldKindForAngular__update())
        )).then(__v => this.getDaysFieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysFieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysFieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDaysFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays");
        return val_$;
    }

    private getDaysFieldEntryForAngular__CachedResult: string = undefined;
    public getDaysFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDaysFieldEntryForAngular__CachedResult === undefined) {
            this.getDaysFieldEntryForAngular__CachedResult = null;
            this.getDaysFieldEntryForAngular__update();
        }
        return this.getDaysFieldEntryForAngular__CachedResult;
    }

    public getDaysFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDaysFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDaysFieldEntryForAngular__update' + this.computeHash([]), () => this.getDaysFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDaysFieldEntryForAngular__update' + this.computeHash([]), () => this.getDaysFieldEntryForAngular__update())
        )).then(__v => this.getDaysFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDaysFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDaysFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDaysFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDaysFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDaysFieldEntry(conv_val_$);
        this.setSimulationDays(val_$);
    }

    public getHoursFieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "simulationHours";
        return val_$;
    }

    private getHoursFieldLabelForAngular__CachedResult: string = undefined;
    public getHoursFieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursFieldLabelForAngular__CachedResult === undefined) {
            this.getHoursFieldLabelForAngular__CachedResult = null;
            this.getHoursFieldLabelForAngular__update();
        }
        return this.getHoursFieldLabelForAngular__CachedResult;
    }

    public getHoursFieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getHoursFieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getHoursFieldLabelForAngular__update' + this.computeHash([]), () => this.getHoursFieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursFieldLabelForAngular__update' + this.computeHash([]), () => this.getHoursFieldLabelForAngular__update())
        )).then(__v => this.getHoursFieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursFieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursFieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursFieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "hours";
        return val_$;
    }

    private getHoursFieldKindForAngular__CachedResult: string = undefined;
    public getHoursFieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursFieldKindForAngular__CachedResult === undefined) {
            this.getHoursFieldKindForAngular__CachedResult = null;
            this.getHoursFieldKindForAngular__update();
        }
        return this.getHoursFieldKindForAngular__CachedResult;
    }

    public getHoursFieldKindForAngular__update(): void {
        
        Promise.resolve(this.getHoursFieldKindForAngular(
            this.createDomainObserverRegisterFunction('getHoursFieldKindForAngular__update' + this.computeHash([]), () => this.getHoursFieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursFieldKindForAngular__update' + this.computeHash([]), () => this.getHoursFieldKindForAngular__update())
        )).then(__v => this.getHoursFieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursFieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursFieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHoursFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours");
        return val_$;
    }

    private getHoursFieldEntryForAngular__CachedResult: string = undefined;
    public getHoursFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHoursFieldEntryForAngular__CachedResult === undefined) {
            this.getHoursFieldEntryForAngular__CachedResult = null;
            this.getHoursFieldEntryForAngular__update();
        }
        return this.getHoursFieldEntryForAngular__CachedResult;
    }

    public getHoursFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getHoursFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getHoursFieldEntryForAngular__update' + this.computeHash([]), () => this.getHoursFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHoursFieldEntryForAngular__update' + this.computeHash([]), () => this.getHoursFieldEntryForAngular__update())
        )).then(__v => this.getHoursFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHoursFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHoursFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHoursFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHoursFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHoursFieldEntry(conv_val_$);
        this.setSimulationHours(val_$);
    }

    public getMinutesFieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "simulationMinutes";
        return val_$;
    }

    private getMinutesFieldLabelForAngular__CachedResult: string = undefined;
    public getMinutesFieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesFieldLabelForAngular__CachedResult === undefined) {
            this.getMinutesFieldLabelForAngular__CachedResult = null;
            this.getMinutesFieldLabelForAngular__update();
        }
        return this.getMinutesFieldLabelForAngular__CachedResult;
    }

    public getMinutesFieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getMinutesFieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getMinutesFieldLabelForAngular__update' + this.computeHash([]), () => this.getMinutesFieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesFieldLabelForAngular__update' + this.computeHash([]), () => this.getMinutesFieldLabelForAngular__update())
        )).then(__v => this.getMinutesFieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesFieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesFieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMinutesFieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "minutes";
        return val_$;
    }

    private getMinutesFieldKindForAngular__CachedResult: string = undefined;
    public getMinutesFieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesFieldKindForAngular__CachedResult === undefined) {
            this.getMinutesFieldKindForAngular__CachedResult = null;
            this.getMinutesFieldKindForAngular__update();
        }
        return this.getMinutesFieldKindForAngular__CachedResult;
    }

    public getMinutesFieldKindForAngular__update(): void {
        
        Promise.resolve(this.getMinutesFieldKindForAngular(
            this.createDomainObserverRegisterFunction('getMinutesFieldKindForAngular__update' + this.computeHash([]), () => this.getMinutesFieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesFieldKindForAngular__update' + this.computeHash([]), () => this.getMinutesFieldKindForAngular__update())
        )).then(__v => this.getMinutesFieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesFieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesFieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMinutesFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes");
        return val_$;
    }

    private getMinutesFieldEntryForAngular__CachedResult: string = undefined;
    public getMinutesFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMinutesFieldEntryForAngular__CachedResult === undefined) {
            this.getMinutesFieldEntryForAngular__CachedResult = null;
            this.getMinutesFieldEntryForAngular__update();
        }
        return this.getMinutesFieldEntryForAngular__CachedResult;
    }

    public getMinutesFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getMinutesFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getMinutesFieldEntryForAngular__update' + this.computeHash([]), () => this.getMinutesFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMinutesFieldEntryForAngular__update' + this.computeHash([]), () => this.getMinutesFieldEntryForAngular__update())
        )).then(__v => this.getMinutesFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMinutesFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMinutesFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMinutesFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMinutesFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMinutesFieldEntry(conv_val_$);
        this.setSimulationMinutes(val_$);
    }

    public getDurationRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getDurationRowWrapForAngular__CachedResult: string = undefined;
    public getDurationRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationRowWrapForAngular__CachedResult === undefined) {
            this.getDurationRowWrapForAngular__CachedResult = null;
            this.getDurationRowWrapForAngular__update();
        }
        return this.getDurationRowWrapForAngular__CachedResult;
    }

    public getDurationRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getDurationRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getDurationRowWrapForAngular__update' + this.computeHash([]), () => this.getDurationRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationRowWrapForAngular__update' + this.computeHash([]), () => this.getDurationRowWrapForAngular__update())
        )).then(__v => this.getDurationRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationRowWrap(__regObsToDomainObj, __regObsToStateVar);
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

    public getDurationRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getDurationRowRowGapForAngular__CachedResult: string = undefined;
    public getDurationRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationRowRowGapForAngular__CachedResult === undefined) {
            this.getDurationRowRowGapForAngular__CachedResult = null;
            this.getDurationRowRowGapForAngular__update();
        }
        return this.getDurationRowRowGapForAngular__CachedResult;
    }

    public getDurationRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDurationRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDurationRowRowGapForAngular__update' + this.computeHash([]), () => this.getDurationRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationRowRowGapForAngular__update' + this.computeHash([]), () => this.getDurationRowRowGapForAngular__update())
        )).then(__v => this.getDurationRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedFieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "speedMultiplier";
        return val_$;
    }

    private getSpeedFieldLabelForAngular__CachedResult: string = undefined;
    public getSpeedFieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldLabelForAngular__CachedResult === undefined) {
            this.getSpeedFieldLabelForAngular__CachedResult = null;
            this.getSpeedFieldLabelForAngular__update();
        }
        return this.getSpeedFieldLabelForAngular__CachedResult;
    }

    public getSpeedFieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldLabelForAngular__update' + this.computeHash([]), () => this.getSpeedFieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldLabelForAngular__update' + this.computeHash([]), () => this.getSpeedFieldLabelForAngular__update())
        )).then(__v => this.getSpeedFieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedFieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "speed";
        return val_$;
    }

    private getSpeedFieldKindForAngular__CachedResult: string = undefined;
    public getSpeedFieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldKindForAngular__CachedResult === undefined) {
            this.getSpeedFieldKindForAngular__CachedResult = null;
            this.getSpeedFieldKindForAngular__update();
        }
        return this.getSpeedFieldKindForAngular__CachedResult;
    }

    public getSpeedFieldKindForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldKindForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldKindForAngular__update' + this.computeHash([]), () => this.getSpeedFieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldKindForAngular__update' + this.computeHash([]), () => this.getSpeedFieldKindForAngular__update())
        )).then(__v => this.getSpeedFieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSpeedFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier");
        return val_$;
    }

    private getSpeedFieldEntryForAngular__CachedResult: string = undefined;
    public getSpeedFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSpeedFieldEntryForAngular__CachedResult === undefined) {
            this.getSpeedFieldEntryForAngular__CachedResult = null;
            this.getSpeedFieldEntryForAngular__update();
        }
        return this.getSpeedFieldEntryForAngular__CachedResult;
    }

    public getSpeedFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getSpeedFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getSpeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSpeedFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSpeedFieldEntryForAngular__update' + this.computeHash([]), () => this.getSpeedFieldEntryForAngular__update())
        )).then(__v => this.getSpeedFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSpeedFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSpeedFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSpeedFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSpeedFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSpeedFieldEntry(conv_val_$);
        this.setSpeedMultiplier(val_$);
    }

    public getIntervalFieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "packageGenerationInterval (min)";
        return val_$;
    }

    private getIntervalFieldLabelForAngular__CachedResult: string = undefined;
    public getIntervalFieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldLabelForAngular__CachedResult === undefined) {
            this.getIntervalFieldLabelForAngular__CachedResult = null;
            this.getIntervalFieldLabelForAngular__update();
        }
        return this.getIntervalFieldLabelForAngular__CachedResult;
    }

    public getIntervalFieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldLabelForAngular__update' + this.computeHash([]), () => this.getIntervalFieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldLabelForAngular__update' + this.computeHash([]), () => this.getIntervalFieldLabelForAngular__update())
        )).then(__v => this.getIntervalFieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalFieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "interval";
        return val_$;
    }

    private getIntervalFieldKindForAngular__CachedResult: string = undefined;
    public getIntervalFieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIntervalFieldKindForAngular__CachedResult === undefined) {
            this.getIntervalFieldKindForAngular__CachedResult = null;
            this.getIntervalFieldKindForAngular__update();
        }
        return this.getIntervalFieldKindForAngular__CachedResult;
    }

    public getIntervalFieldKindForAngular__update(): void {
        
        Promise.resolve(this.getIntervalFieldKindForAngular(
            this.createDomainObserverRegisterFunction('getIntervalFieldKindForAngular__update' + this.computeHash([]), () => this.getIntervalFieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIntervalFieldKindForAngular__update' + this.computeHash([]), () => this.getIntervalFieldKindForAngular__update())
        )).then(__v => this.getIntervalFieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIntervalFieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIntervalFieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIntervalFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval");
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
        this.setPackageGenerationInterval(val_$);
    }

    public getRunRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getRunRowWrapForAngular__CachedResult: string = undefined;
    public getRunRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowWrapForAngular__CachedResult === undefined) {
            this.getRunRowWrapForAngular__CachedResult = null;
            this.getRunRowWrapForAngular__update();
        }
        return this.getRunRowWrapForAngular__CachedResult;
    }

    public getRunRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getRunRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getRunRowWrapForAngular__update' + this.computeHash([]), () => this.getRunRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowWrapForAngular__update' + this.computeHash([]), () => this.getRunRowWrapForAngular__update())
        )).then(__v => this.getRunRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getRunRowColGapForAngular__CachedResult: string = undefined;
    public getRunRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowColGapForAngular__CachedResult === undefined) {
            this.getRunRowColGapForAngular__CachedResult = null;
            this.getRunRowColGapForAngular__update();
        }
        return this.getRunRowColGapForAngular__CachedResult;
    }

    public getRunRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getRunRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getRunRowColGapForAngular__update' + this.computeHash([]), () => this.getRunRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowColGapForAngular__update' + this.computeHash([]), () => this.getRunRowColGapForAngular__update())
        )).then(__v => this.getRunRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getRunRowRowGapForAngular__CachedResult: string = undefined;
    public getRunRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowRowGapForAngular__CachedResult === undefined) {
            this.getRunRowRowGapForAngular__CachedResult = null;
            this.getRunRowRowGapForAngular__update();
        }
        return this.getRunRowRowGapForAngular__CachedResult;
    }

    public getRunRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunRowRowGapForAngular__update' + this.computeHash([]), () => this.getRunRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowRowGapForAngular__update' + this.computeHash([]), () => this.getRunRowRowGapForAngular__update())
        )).then(__v => this.getRunRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiplierTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "machinePowerMultipliers";
        return val_$;
    }

    private getMultiplierTitleValueForAngular__CachedResult: string = undefined;
    public getMultiplierTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierTitleValueForAngular__CachedResult === undefined) {
            this.getMultiplierTitleValueForAngular__CachedResult = null;
            this.getMultiplierTitleValueForAngular__update();
        }
        return this.getMultiplierTitleValueForAngular__CachedResult;
    }

    public getMultiplierTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierTitleValueForAngular__update' + this.computeHash([]), () => this.getMultiplierTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierTitleValueForAngular__update' + this.computeHash([]), () => this.getMultiplierTitleValueForAngular__update())
        )).then(__v => this.getMultiplierTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "SortingLine01";
        return val_$;
    }

    private getSortingLine01FieldLabelForAngular__CachedResult: string = undefined;
    public getSortingLine01FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01FieldLabelForAngular__CachedResult === undefined) {
            this.getSortingLine01FieldLabelForAngular__CachedResult = null;
            this.getSortingLine01FieldLabelForAngular__update();
        }
        return this.getSortingLine01FieldLabelForAngular__CachedResult;
    }

    public getSortingLine01FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01FieldLabelForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01FieldLabelForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldLabelForAngular__update())
        )).then(__v => this.getSortingLine01FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getSortingLine01FieldKindForAngular__CachedResult: string = undefined;
    public getSortingLine01FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01FieldKindForAngular__CachedResult === undefined) {
            this.getSortingLine01FieldKindForAngular__CachedResult = null;
            this.getSortingLine01FieldKindForAngular__update();
        }
        return this.getSortingLine01FieldKindForAngular__CachedResult;
    }

    public getSortingLine01FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01FieldKindForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01FieldKindForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldKindForAngular__update())
        )).then(__v => this.getSortingLine01FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortingLine01FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01");
        return val_$;
    }

    private getSortingLine01FieldEntryForAngular__CachedResult: string = undefined;
    public getSortingLine01FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01FieldEntryForAngular__CachedResult === undefined) {
            this.getSortingLine01FieldEntryForAngular__CachedResult = null;
            this.getSortingLine01FieldEntryForAngular__update();
        }
        return this.getSortingLine01FieldEntryForAngular__CachedResult;
    }

    public getSortingLine01FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01FieldEntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01FieldEntryForAngular__update' + this.computeHash([]), () => this.getSortingLine01FieldEntryForAngular__update())
        )).then(__v => this.getSortingLine01FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortingLine01FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortingLine01FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSortingLine01FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSortingLine01FieldEntry(conv_val_$);
        this.setMSortingLine01(val_$);
    }

    public getVacuumGripper02FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper02";
        return val_$;
    }

    private getVacuumGripper02FieldLabelForAngular__CachedResult: string = undefined;
    public getVacuumGripper02FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02FieldLabelForAngular__CachedResult === undefined) {
            this.getVacuumGripper02FieldLabelForAngular__CachedResult = null;
            this.getVacuumGripper02FieldLabelForAngular__update();
        }
        return this.getVacuumGripper02FieldLabelForAngular__CachedResult;
    }

    public getVacuumGripper02FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02FieldLabelForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02FieldLabelForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldLabelForAngular__update())
        )).then(__v => this.getVacuumGripper02FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper02FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getVacuumGripper02FieldKindForAngular__CachedResult: string = undefined;
    public getVacuumGripper02FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02FieldKindForAngular__CachedResult === undefined) {
            this.getVacuumGripper02FieldKindForAngular__CachedResult = null;
            this.getVacuumGripper02FieldKindForAngular__update();
        }
        return this.getVacuumGripper02FieldKindForAngular__CachedResult;
    }

    public getVacuumGripper02FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02FieldKindForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02FieldKindForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldKindForAngular__update())
        )).then(__v => this.getVacuumGripper02FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper02FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02");
        return val_$;
    }

    private getVacuumGripper02FieldEntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper02FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02FieldEntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper02FieldEntryForAngular__CachedResult = null;
            this.getVacuumGripper02FieldEntryForAngular__update();
        }
        return this.getVacuumGripper02FieldEntryForAngular__CachedResult;
    }

    public getVacuumGripper02FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02FieldEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02FieldEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02FieldEntryForAngular__update())
        )).then(__v => this.getVacuumGripper02FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper02FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper02FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setVacuumGripper02FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertVacuumGripper02FieldEntry(conv_val_$);
        this.setMVacuumGripper02(val_$);
    }

    public getConveyorBelt01FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ConveyorBelt01";
        return val_$;
    }

    private getConveyorBelt01FieldLabelForAngular__CachedResult: string = undefined;
    public getConveyorBelt01FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01FieldLabelForAngular__CachedResult === undefined) {
            this.getConveyorBelt01FieldLabelForAngular__CachedResult = null;
            this.getConveyorBelt01FieldLabelForAngular__update();
        }
        return this.getConveyorBelt01FieldLabelForAngular__CachedResult;
    }

    public getConveyorBelt01FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01FieldLabelForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01FieldLabelForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldLabelForAngular__update())
        )).then(__v => this.getConveyorBelt01FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBelt01FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getConveyorBelt01FieldKindForAngular__CachedResult: string = undefined;
    public getConveyorBelt01FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01FieldKindForAngular__CachedResult === undefined) {
            this.getConveyorBelt01FieldKindForAngular__CachedResult = null;
            this.getConveyorBelt01FieldKindForAngular__update();
        }
        return this.getConveyorBelt01FieldKindForAngular__CachedResult;
    }

    public getConveyorBelt01FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01FieldKindForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01FieldKindForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldKindForAngular__update())
        )).then(__v => this.getConveyorBelt01FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConveyorBelt01FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01");
        return val_$;
    }

    private getConveyorBelt01FieldEntryForAngular__CachedResult: string = undefined;
    public getConveyorBelt01FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01FieldEntryForAngular__CachedResult === undefined) {
            this.getConveyorBelt01FieldEntryForAngular__CachedResult = null;
            this.getConveyorBelt01FieldEntryForAngular__update();
        }
        return this.getConveyorBelt01FieldEntryForAngular__CachedResult;
    }

    public getConveyorBelt01FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01FieldEntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01FieldEntryForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01FieldEntryForAngular__update())
        )).then(__v => this.getConveyorBelt01FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConveyorBelt01FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertConveyorBelt01FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setConveyorBelt01FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertConveyorBelt01FieldEntry(conv_val_$);
        this.setMConveyorBelt01(val_$);
    }

    public getVacuumGripper01FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "VacuumGripper01";
        return val_$;
    }

    private getVacuumGripper01FieldLabelForAngular__CachedResult: string = undefined;
    public getVacuumGripper01FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01FieldLabelForAngular__CachedResult === undefined) {
            this.getVacuumGripper01FieldLabelForAngular__CachedResult = null;
            this.getVacuumGripper01FieldLabelForAngular__update();
        }
        return this.getVacuumGripper01FieldLabelForAngular__CachedResult;
    }

    public getVacuumGripper01FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01FieldLabelForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01FieldLabelForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldLabelForAngular__update())
        )).then(__v => this.getVacuumGripper01FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper01FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getVacuumGripper01FieldKindForAngular__CachedResult: string = undefined;
    public getVacuumGripper01FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01FieldKindForAngular__CachedResult === undefined) {
            this.getVacuumGripper01FieldKindForAngular__CachedResult = null;
            this.getVacuumGripper01FieldKindForAngular__update();
        }
        return this.getVacuumGripper01FieldKindForAngular__CachedResult;
    }

    public getVacuumGripper01FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01FieldKindForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01FieldKindForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldKindForAngular__update())
        )).then(__v => this.getVacuumGripper01FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getVacuumGripper01FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01");
        return val_$;
    }

    private getVacuumGripper01FieldEntryForAngular__CachedResult: string = undefined;
    public getVacuumGripper01FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01FieldEntryForAngular__CachedResult === undefined) {
            this.getVacuumGripper01FieldEntryForAngular__CachedResult = null;
            this.getVacuumGripper01FieldEntryForAngular__update();
        }
        return this.getVacuumGripper01FieldEntryForAngular__CachedResult;
    }

    public getVacuumGripper01FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01FieldEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01FieldEntryForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01FieldEntryForAngular__update())
        )).then(__v => this.getVacuumGripper01FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getVacuumGripper01FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertVacuumGripper01FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setVacuumGripper01FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertVacuumGripper01FieldEntry(conv_val_$);
        this.setMVacuumGripper01(val_$);
    }

    public getMultiProcessing01FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "MultiProcessing01";
        return val_$;
    }

    private getMultiProcessing01FieldLabelForAngular__CachedResult: string = undefined;
    public getMultiProcessing01FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01FieldLabelForAngular__CachedResult === undefined) {
            this.getMultiProcessing01FieldLabelForAngular__CachedResult = null;
            this.getMultiProcessing01FieldLabelForAngular__update();
        }
        return this.getMultiProcessing01FieldLabelForAngular__CachedResult;
    }

    public getMultiProcessing01FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01FieldLabelForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01FieldLabelForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldLabelForAngular__update())
        )).then(__v => this.getMultiProcessing01FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessing01FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getMultiProcessing01FieldKindForAngular__CachedResult: string = undefined;
    public getMultiProcessing01FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01FieldKindForAngular__CachedResult === undefined) {
            this.getMultiProcessing01FieldKindForAngular__CachedResult = null;
            this.getMultiProcessing01FieldKindForAngular__update();
        }
        return this.getMultiProcessing01FieldKindForAngular__CachedResult;
    }

    public getMultiProcessing01FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01FieldKindForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01FieldKindForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldKindForAngular__update())
        )).then(__v => this.getMultiProcessing01FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiProcessing01FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01");
        return val_$;
    }

    private getMultiProcessing01FieldEntryForAngular__CachedResult: string = undefined;
    public getMultiProcessing01FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01FieldEntryForAngular__CachedResult === undefined) {
            this.getMultiProcessing01FieldEntryForAngular__CachedResult = null;
            this.getMultiProcessing01FieldEntryForAngular__update();
        }
        return this.getMultiProcessing01FieldEntryForAngular__CachedResult;
    }

    public getMultiProcessing01FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01FieldEntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01FieldEntryForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01FieldEntryForAngular__update())
        )).then(__v => this.getMultiProcessing01FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiProcessing01FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertMultiProcessing01FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setMultiProcessing01FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertMultiProcessing01FieldEntry(conv_val_$);
        this.setMMultiProcessing01(val_$);
    }

    public getHighBay01FieldLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "HighBay01";
        return val_$;
    }

    private getHighBay01FieldLabelForAngular__CachedResult: string = undefined;
    public getHighBay01FieldLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01FieldLabelForAngular__CachedResult === undefined) {
            this.getHighBay01FieldLabelForAngular__CachedResult = null;
            this.getHighBay01FieldLabelForAngular__update();
        }
        return this.getHighBay01FieldLabelForAngular__CachedResult;
    }

    public getHighBay01FieldLabelForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01FieldLabelForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01FieldLabelForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01FieldLabelForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldLabelForAngular__update())
        )).then(__v => this.getHighBay01FieldLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01FieldLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01FieldLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBay01FieldKind(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "multiplier";
        return val_$;
    }

    private getHighBay01FieldKindForAngular__CachedResult: string = undefined;
    public getHighBay01FieldKindForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01FieldKindForAngular__CachedResult === undefined) {
            this.getHighBay01FieldKindForAngular__CachedResult = null;
            this.getHighBay01FieldKindForAngular__update();
        }
        return this.getHighBay01FieldKindForAngular__CachedResult;
    }

    public getHighBay01FieldKindForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01FieldKindForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01FieldKindForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldKindForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01FieldKindForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldKindForAngular__update())
        )).then(__v => this.getHighBay01FieldKindForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01FieldKindForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01FieldKind(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHighBay01FieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01");
        return val_$;
    }

    private getHighBay01FieldEntryForAngular__CachedResult: string = undefined;
    public getHighBay01FieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01FieldEntryForAngular__CachedResult === undefined) {
            this.getHighBay01FieldEntryForAngular__CachedResult = null;
            this.getHighBay01FieldEntryForAngular__update();
        }
        return this.getHighBay01FieldEntryForAngular__CachedResult;
    }

    public getHighBay01FieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01FieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01FieldEntryForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01FieldEntryForAngular__update' + this.computeHash([]), () => this.getHighBay01FieldEntryForAngular__update())
        )).then(__v => this.getHighBay01FieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01FieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHighBay01FieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertHighBay01FieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setHighBay01FieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertHighBay01FieldEntry(conv_val_$);
        this.setMHighBay01(val_$);
    }

    public getMultiplierRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMultiplierRowWrapForAngular__CachedResult: string = undefined;
    public getMultiplierRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierRowWrapForAngular__CachedResult === undefined) {
            this.getMultiplierRowWrapForAngular__CachedResult = null;
            this.getMultiplierRowWrapForAngular__update();
        }
        return this.getMultiplierRowWrapForAngular__CachedResult;
    }

    public getMultiplierRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierRowWrapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierRowWrapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowWrapForAngular__update())
        )).then(__v => this.getMultiplierRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiplierRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMultiplierRowColGapForAngular__CachedResult: string = undefined;
    public getMultiplierRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierRowColGapForAngular__CachedResult === undefined) {
            this.getMultiplierRowColGapForAngular__CachedResult = null;
            this.getMultiplierRowColGapForAngular__update();
        }
        return this.getMultiplierRowColGapForAngular__CachedResult;
    }

    public getMultiplierRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierRowColGapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierRowColGapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowColGapForAngular__update())
        )).then(__v => this.getMultiplierRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMultiplierRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getMultiplierRowRowGapForAngular__CachedResult: string = undefined;
    public getMultiplierRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiplierRowRowGapForAngular__CachedResult === undefined) {
            this.getMultiplierRowRowGapForAngular__CachedResult = null;
            this.getMultiplierRowRowGapForAngular__update();
        }
        return this.getMultiplierRowRowGapForAngular__CachedResult;
    }

    public getMultiplierRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMultiplierRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMultiplierRowRowGapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiplierRowRowGapForAngular__update' + this.computeHash([]), () => this.getMultiplierRowRowGapForAngular__update())
        )).then(__v => this.getMultiplierRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiplierRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMultiplierRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(val_$_$0: string, val_$_$1: string, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTotalDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(__regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays"), __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours"), __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTotalDurationValueForAngular__CachedResult: string = undefined;
    public getTotalDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalDurationValueForAngular__CachedResult === undefined) {
            this.getTotalDurationValueForAngular__CachedResult = null;
            this.getTotalDurationValueForAngular__update();
        }
        return this.getTotalDurationValueForAngular__CachedResult;
    }

    public getTotalDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getTotalDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getTotalDurationValueForAngular__update' + this.computeHash([]), () => this.getTotalDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalDurationValueForAngular__update' + this.computeHash([]), () => this.getTotalDurationValueForAngular__update())
        )).then(__v => this.getTotalDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalDurationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTotalDurationWidthForAngular__CachedResult: string = undefined;
    public getTotalDurationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalDurationWidthForAngular__CachedResult === undefined) {
            this.getTotalDurationWidthForAngular__CachedResult = null;
            this.getTotalDurationWidthForAngular__update();
        }
        return this.getTotalDurationWidthForAngular__CachedResult;
    }

    public getTotalDurationWidthForAngular__update(): void {
        
        Promise.resolve(this.getTotalDurationWidthForAngular(
            this.createDomainObserverRegisterFunction('getTotalDurationWidthForAngular__update' + this.computeHash([]), () => this.getTotalDurationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalDurationWidthForAngular__update' + this.computeHash([]), () => this.getTotalDurationWidthForAngular__update())
        )).then(__v => this.getTotalDurationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalDurationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalDurationWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealDurationText(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getRealDurationValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getRealDurationText(__regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays"), __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours"), __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealDurationValueForAngular__CachedResult: string = undefined;
    public getRealDurationValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealDurationValueForAngular__CachedResult === undefined) {
            this.getRealDurationValueForAngular__CachedResult = null;
            this.getRealDurationValueForAngular__update();
        }
        return this.getRealDurationValueForAngular__CachedResult;
    }

    public getRealDurationValueForAngular__update(): void {
        
        Promise.resolve(this.getRealDurationValueForAngular(
            this.createDomainObserverRegisterFunction('getRealDurationValueForAngular__update' + this.computeHash([]), () => this.getRealDurationValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealDurationValueForAngular__update' + this.computeHash([]), () => this.getRealDurationValueForAngular__update())
        )).then(__v => this.getRealDurationValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealDurationValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealDurationValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealDurationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRealDurationWidthForAngular__CachedResult: string = undefined;
    public getRealDurationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealDurationWidthForAngular__CachedResult === undefined) {
            this.getRealDurationWidthForAngular__CachedResult = null;
            this.getRealDurationWidthForAngular__update();
        }
        return this.getRealDurationWidthForAngular__CachedResult;
    }

    public getRealDurationWidthForAngular__update(): void {
        
        Promise.resolve(this.getRealDurationWidthForAngular(
            this.createDomainObserverRegisterFunction('getRealDurationWidthForAngular__update' + this.computeHash([]), () => this.getRealDurationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealDurationWidthForAngular__update' + this.computeHash([]), () => this.getRealDurationWidthForAngular__update())
        )).then(__v => this.getRealDurationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealDurationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealDurationWidth(__regObsToDomainObj, __regObsToStateVar);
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
        if (this.getRestore() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.getRestore());
        }
    }

    public getResultRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getResultRowWrapForAngular__CachedResult: string = undefined;
    public getResultRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultRowWrapForAngular__CachedResult === undefined) {
            this.getResultRowWrapForAngular__CachedResult = null;
            this.getResultRowWrapForAngular__update();
        }
        return this.getResultRowWrapForAngular__CachedResult;
    }

    public getResultRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getResultRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getResultRowWrapForAngular__update' + this.computeHash([]), () => this.getResultRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultRowWrapForAngular__update' + this.computeHash([]), () => this.getResultRowWrapForAngular__update())
        )).then(__v => this.getResultRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getResultRowColGapForAngular__CachedResult: string = undefined;
    public getResultRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultRowColGapForAngular__CachedResult === undefined) {
            this.getResultRowColGapForAngular__CachedResult = null;
            this.getResultRowColGapForAngular__update();
        }
        return this.getResultRowColGapForAngular__CachedResult;
    }

    public getResultRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getResultRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getResultRowColGapForAngular__update' + this.computeHash([]), () => this.getResultRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultRowColGapForAngular__update' + this.computeHash([]), () => this.getResultRowColGapForAngular__update())
        )).then(__v => this.getResultRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getResultRowVAlignForAngular__CachedResult: string = undefined;
    public getResultRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultRowVAlignForAngular__CachedResult === undefined) {
            this.getResultRowVAlignForAngular__CachedResult = null;
            this.getResultRowVAlignForAngular__update();
        }
        return this.getResultRowVAlignForAngular__CachedResult;
    }

    public getResultRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getResultRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getResultRowVAlignForAngular__update' + this.computeHash([]), () => this.getResultRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultRowVAlignForAngular__update' + this.computeHash([]), () => this.getResultRowVAlignForAngular__update())
        )).then(__v => this.getResultRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getParametersRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getParametersRowGapForAngular__CachedResult: string = undefined;
    public getParametersRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParametersRowGapForAngular__CachedResult === undefined) {
            this.getParametersRowGapForAngular__CachedResult = null;
            this.getParametersRowGapForAngular__update();
        }
        return this.getParametersRowGapForAngular__CachedResult;
    }

    public getParametersRowGapForAngular__update(): void {
        
        Promise.resolve(this.getParametersRowGapForAngular(
            this.createDomainObserverRegisterFunction('getParametersRowGapForAngular__update' + this.computeHash([]), () => this.getParametersRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParametersRowGapForAngular__update' + this.computeHash([]), () => this.getParametersRowGapForAngular__update())
        )).then(__v => this.getParametersRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParametersRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParametersRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getParametersHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getParametersHeightForAngular__CachedResult: string = undefined;
    public getParametersHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParametersHeightForAngular__CachedResult === undefined) {
            this.getParametersHeightForAngular__CachedResult = null;
            this.getParametersHeightForAngular__update();
        }
        return this.getParametersHeightForAngular__CachedResult;
    }

    public getParametersHeightForAngular__update(): void {
        
        Promise.resolve(this.getParametersHeightForAngular(
            this.createDomainObserverRegisterFunction('getParametersHeightForAngular__update' + this.computeHash([]), () => this.getParametersHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParametersHeightForAngular__update' + this.computeHash([]), () => this.getParametersHeightForAngular__update())
        )).then(__v => this.getParametersHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParametersHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParametersHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initRestore() {
        if (!this._restoreSetExternally){
        }
    }

    initMHighBay01() {
        if (!this._mHighBay01SetExternally){
        }
        this.initRestore();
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

    initSimulationMinutes() {
        if (!this._simulationMinutesSetExternally){
        }
        this.initSpeedMultiplier();
    }

    initSimulationHours() {
        if (!this._simulationHoursSetExternally){
        }
        this.initSimulationMinutes();
    }

    initSimulationDays() {
        if (!this._simulationDaysSetExternally){
        }
        this.initSimulationHours();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initSimulationDays();
    }

    public destroy() {
    }
}
SimulationParameterFormTOP["__class"] = "gui.SimulationParameterFormTOP";



