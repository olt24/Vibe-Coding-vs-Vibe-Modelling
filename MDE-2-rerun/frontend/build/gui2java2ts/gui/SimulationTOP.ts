/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationTOP.nextId++;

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
            let hash: number = SimulationTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.Simulation" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationDays", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationHours", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationMinutes", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_speedMultiplier", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_packageGenerationInterval", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mSortingLine01", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mVacuumGripper02", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mConveyorBelt01", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mVacuumGripper01", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mMultiProcessing01", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_mHighBay01", "gui.Simulation" + this.uniqueIdentifier);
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

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getTitleValueForAngular__CachedResult: string = undefined;
    public getTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleValueForAngular__CachedResult === undefined) {
            this.getTitleValueForAngular__CachedResult = null;
            this.getTitleValueForAngular__update();
        }
        return this.getTitleValueForAngular__CachedResult;
    }

    public getTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update())
        )).then(__v => this.getTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getTitleSizeForAngular__CachedResult: string = undefined;
    public getTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleSizeForAngular__CachedResult === undefined) {
            this.getTitleSizeForAngular__CachedResult = null;
            this.getTitleSizeForAngular__update();
        }
        return this.getTitleSizeForAngular__CachedResult;
    }

    public getTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update())
        )).then(__v => this.getTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getParameterFormSimulationDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays");
        return val_$;
    }

    private getParameterFormSimulationDaysForAngular__CachedResult: string = undefined;
    public getParameterFormSimulationDaysForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSimulationDaysForAngular__CachedResult === undefined) {
            this.getParameterFormSimulationDaysForAngular__CachedResult = null;
            this.getParameterFormSimulationDaysForAngular__update();
        }
        return this.getParameterFormSimulationDaysForAngular__CachedResult;
    }

    public getParameterFormSimulationDaysForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSimulationDaysForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSimulationDaysForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationDaysForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSimulationDaysForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationDaysForAngular__update())
        )).then(__v => this.getParameterFormSimulationDaysForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSimulationDaysForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSimulationDays(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSimulationDays(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSimulationDays(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSimulationDays(conv_val_$);
        this.setSimulationDays(val_$);
    }

    public getParameterFormSimulationHours(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours");
        return val_$;
    }

    private getParameterFormSimulationHoursForAngular__CachedResult: string = undefined;
    public getParameterFormSimulationHoursForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSimulationHoursForAngular__CachedResult === undefined) {
            this.getParameterFormSimulationHoursForAngular__CachedResult = null;
            this.getParameterFormSimulationHoursForAngular__update();
        }
        return this.getParameterFormSimulationHoursForAngular__CachedResult;
    }

    public getParameterFormSimulationHoursForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSimulationHoursForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSimulationHoursForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationHoursForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSimulationHoursForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationHoursForAngular__update())
        )).then(__v => this.getParameterFormSimulationHoursForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSimulationHoursForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSimulationHours(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSimulationHours(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSimulationHours(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSimulationHours(conv_val_$);
        this.setSimulationHours(val_$);
    }

    public getParameterFormSimulationMinutes(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes");
        return val_$;
    }

    private getParameterFormSimulationMinutesForAngular__CachedResult: string = undefined;
    public getParameterFormSimulationMinutesForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSimulationMinutesForAngular__CachedResult === undefined) {
            this.getParameterFormSimulationMinutesForAngular__CachedResult = null;
            this.getParameterFormSimulationMinutesForAngular__update();
        }
        return this.getParameterFormSimulationMinutesForAngular__CachedResult;
    }

    public getParameterFormSimulationMinutesForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSimulationMinutesForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSimulationMinutesForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationMinutesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSimulationMinutesForAngular__update' + this.computeHash([]), () => this.getParameterFormSimulationMinutesForAngular__update())
        )).then(__v => this.getParameterFormSimulationMinutesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSimulationMinutesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSimulationMinutes(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSimulationMinutes(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSimulationMinutes(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSimulationMinutes(conv_val_$);
        this.setSimulationMinutes(val_$);
    }

    public getParameterFormSpeedMultiplier(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier");
        return val_$;
    }

    private getParameterFormSpeedMultiplierForAngular__CachedResult: string = undefined;
    public getParameterFormSpeedMultiplierForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormSpeedMultiplierForAngular__CachedResult === undefined) {
            this.getParameterFormSpeedMultiplierForAngular__CachedResult = null;
            this.getParameterFormSpeedMultiplierForAngular__update();
        }
        return this.getParameterFormSpeedMultiplierForAngular__CachedResult;
    }

    public getParameterFormSpeedMultiplierForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormSpeedMultiplierForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getParameterFormSpeedMultiplierForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getParameterFormSpeedMultiplierForAngular__update())
        )).then(__v => this.getParameterFormSpeedMultiplierForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormSpeedMultiplierForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormSpeedMultiplier(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormSpeedMultiplier(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormSpeedMultiplier(conv_val_$);
        this.setSpeedMultiplier(val_$);
    }

    public getParameterFormPackageGenerationInterval(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval");
        return val_$;
    }

    private getParameterFormPackageGenerationIntervalForAngular__CachedResult: string = undefined;
    public getParameterFormPackageGenerationIntervalForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormPackageGenerationIntervalForAngular__CachedResult === undefined) {
            this.getParameterFormPackageGenerationIntervalForAngular__CachedResult = null;
            this.getParameterFormPackageGenerationIntervalForAngular__update();
        }
        return this.getParameterFormPackageGenerationIntervalForAngular__CachedResult;
    }

    public getParameterFormPackageGenerationIntervalForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormPackageGenerationIntervalForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getParameterFormPackageGenerationIntervalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getParameterFormPackageGenerationIntervalForAngular__update())
        )).then(__v => this.getParameterFormPackageGenerationIntervalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormPackageGenerationIntervalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormPackageGenerationInterval(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormPackageGenerationInterval(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormPackageGenerationInterval(conv_val_$);
        this.setPackageGenerationInterval(val_$);
    }

    public getParameterFormMSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01");
        return val_$;
    }

    private getParameterFormMSortingLine01ForAngular__CachedResult: string = undefined;
    public getParameterFormMSortingLine01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMSortingLine01ForAngular__CachedResult === undefined) {
            this.getParameterFormMSortingLine01ForAngular__CachedResult = null;
            this.getParameterFormMSortingLine01ForAngular__update();
        }
        return this.getParameterFormMSortingLine01ForAngular__CachedResult;
    }

    public getParameterFormMSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMSortingLine01ForAngular__update())
        )).then(__v => this.getParameterFormMSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMSortingLine01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMSortingLine01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMSortingLine01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMSortingLine01(conv_val_$);
        this.setMSortingLine01(val_$);
    }

    public getParameterFormMVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02");
        return val_$;
    }

    private getParameterFormMVacuumGripper02ForAngular__CachedResult: string = undefined;
    public getParameterFormMVacuumGripper02ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMVacuumGripper02ForAngular__CachedResult === undefined) {
            this.getParameterFormMVacuumGripper02ForAngular__CachedResult = null;
            this.getParameterFormMVacuumGripper02ForAngular__update();
        }
        return this.getParameterFormMVacuumGripper02ForAngular__CachedResult;
    }

    public getParameterFormMVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getParameterFormMVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getParameterFormMVacuumGripper02ForAngular__update())
        )).then(__v => this.getParameterFormMVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMVacuumGripper02(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMVacuumGripper02(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMVacuumGripper02(conv_val_$);
        this.setMVacuumGripper02(val_$);
    }

    public getParameterFormMConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01");
        return val_$;
    }

    private getParameterFormMConveyorBelt01ForAngular__CachedResult: string = undefined;
    public getParameterFormMConveyorBelt01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMConveyorBelt01ForAngular__CachedResult === undefined) {
            this.getParameterFormMConveyorBelt01ForAngular__CachedResult = null;
            this.getParameterFormMConveyorBelt01ForAngular__update();
        }
        return this.getParameterFormMConveyorBelt01ForAngular__CachedResult;
    }

    public getParameterFormMConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMConveyorBelt01ForAngular__update())
        )).then(__v => this.getParameterFormMConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMConveyorBelt01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMConveyorBelt01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMConveyorBelt01(conv_val_$);
        this.setMConveyorBelt01(val_$);
    }

    public getParameterFormMVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01");
        return val_$;
    }

    private getParameterFormMVacuumGripper01ForAngular__CachedResult: string = undefined;
    public getParameterFormMVacuumGripper01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMVacuumGripper01ForAngular__CachedResult === undefined) {
            this.getParameterFormMVacuumGripper01ForAngular__CachedResult = null;
            this.getParameterFormMVacuumGripper01ForAngular__update();
        }
        return this.getParameterFormMVacuumGripper01ForAngular__CachedResult;
    }

    public getParameterFormMVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMVacuumGripper01ForAngular__update())
        )).then(__v => this.getParameterFormMVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMVacuumGripper01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMVacuumGripper01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMVacuumGripper01(conv_val_$);
        this.setMVacuumGripper01(val_$);
    }

    public getParameterFormMMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01");
        return val_$;
    }

    private getParameterFormMMultiProcessing01ForAngular__CachedResult: string = undefined;
    public getParameterFormMMultiProcessing01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMMultiProcessing01ForAngular__CachedResult === undefined) {
            this.getParameterFormMMultiProcessing01ForAngular__CachedResult = null;
            this.getParameterFormMMultiProcessing01ForAngular__update();
        }
        return this.getParameterFormMMultiProcessing01ForAngular__CachedResult;
    }

    public getParameterFormMMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMMultiProcessing01ForAngular__update())
        )).then(__v => this.getParameterFormMMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMMultiProcessing01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMMultiProcessing01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMMultiProcessing01(conv_val_$);
        this.setMMultiProcessing01(val_$);
    }

    public getParameterFormMHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01");
        return val_$;
    }

    private getParameterFormMHighBay01ForAngular__CachedResult: string = undefined;
    public getParameterFormMHighBay01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterFormMHighBay01ForAngular__CachedResult === undefined) {
            this.getParameterFormMHighBay01ForAngular__CachedResult = null;
            this.getParameterFormMHighBay01ForAngular__update();
        }
        return this.getParameterFormMHighBay01ForAngular__CachedResult;
    }

    public getParameterFormMHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.getParameterFormMHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('getParameterFormMHighBay01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterFormMHighBay01ForAngular__update' + this.computeHash([]), () => this.getParameterFormMHighBay01ForAngular__update())
        )).then(__v => this.getParameterFormMHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterFormMHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterFormMHighBay01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertParameterFormMHighBay01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setParameterFormMHighBay01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertParameterFormMHighBay01(conv_val_$);
        this.setMHighBay01(val_$);
    }

    public parameterFormRestore(event_$: void) {
        if (this.restoreDefaults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.restoreDefaults());
        }
    }

    public async isStartDisabled(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, val_$_$4: string, val_$_$5: string, val_$_$6: string, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async startSimulation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getStartButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start run";
        return val_$;
    }

    private getStartButtonLabelForAngular__CachedResult: string = undefined;
    public getStartButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartButtonLabelForAngular__CachedResult === undefined) {
            this.getStartButtonLabelForAngular__CachedResult = null;
            this.getStartButtonLabelForAngular__update();
        }
        return this.getStartButtonLabelForAngular__CachedResult;
    }

    public getStartButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getStartButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getStartButtonLabelForAngular__update' + this.computeHash([]), () => this.getStartButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartButtonLabelForAngular__update' + this.computeHash([]), () => this.getStartButtonLabelForAngular__update())
        )).then(__v => this.getStartButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getStartButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        const val_$: boolean = await this.isStartDisabled(__regObsToStateVar(this.getSimulationDays(__regObsToDomainObj, __regObsToStateVar), "_simulationDays"), __regObsToStateVar(this.getSimulationHours(__regObsToDomainObj, __regObsToStateVar), "_simulationHours"), __regObsToStateVar(this.getSimulationMinutes(__regObsToDomainObj, __regObsToStateVar), "_simulationMinutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval"), __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01"), __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02"), __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01"), __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01"), __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01"), __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getStartButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartButtonDisabledForAngular__CachedResult === undefined) {
            this.getStartButtonDisabledForAngular__CachedResult = null;
            this.getStartButtonDisabledForAngular__update();
        }
        return this.getStartButtonDisabledForAngular__CachedResult;
    }

    public getStartButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getStartButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getStartButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStartButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStartButtonDisabledForAngular__update())
        )).then(__v => this.getStartButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getStartButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getStartButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public async startButtonLeftClick(event_$: void) {
        if (await this.startSimulation() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startSimulation()));
        }
    }

    public async isStopDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async stopSimulation(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getStopButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Stop run and keep results";
        return val_$;
    }

    private getStopButtonLabelForAngular__CachedResult: string = undefined;
    public getStopButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStopButtonLabelForAngular__CachedResult === undefined) {
            this.getStopButtonLabelForAngular__CachedResult = null;
            this.getStopButtonLabelForAngular__update();
        }
        return this.getStopButtonLabelForAngular__CachedResult;
    }

    public getStopButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getStopButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getStopButtonLabelForAngular__update' + this.computeHash([]), () => this.getStopButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStopButtonLabelForAngular__update' + this.computeHash([]), () => this.getStopButtonLabelForAngular__update())
        )).then(__v => this.getStopButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStopButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStopButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getStopButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        const val_$: boolean = await this.isStopDisabled(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStopButtonDisabledForAngular__CachedResult: boolean = undefined;
    public getStopButtonDisabledForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStopButtonDisabledForAngular__CachedResult === undefined) {
            this.getStopButtonDisabledForAngular__CachedResult = null;
            this.getStopButtonDisabledForAngular__update();
        }
        return this.getStopButtonDisabledForAngular__CachedResult;
    }

    public getStopButtonDisabledForAngular__update(): void {
        
        Promise.resolve(this.getStopButtonDisabledForAngular(
            this.createDomainObserverRegisterFunction('getStopButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStopButtonDisabledForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStopButtonDisabledForAngular__update' + this.computeHash([]), () => this.getStopButtonDisabledForAngular__update())
        )).then(__v => this.getStopButtonDisabledForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getStopButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getStopButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public async stopButtonLeftClick(event_$: void) {
        if (await this.stopSimulation() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.stopSimulation()));
        }
    }

    public async getStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getStatusMessageValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getStatusText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatusMessageValueForAngular__CachedResult: string = undefined;
    public getStatusMessageValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusMessageValueForAngular__CachedResult === undefined) {
            this.getStatusMessageValueForAngular__CachedResult = null;
            this.getStatusMessageValueForAngular__update();
        }
        return this.getStatusMessageValueForAngular__CachedResult;
    }

    public getStatusMessageValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusMessageValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusMessageValueForAngular__update' + this.computeHash([]), () => this.getStatusMessageValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusMessageValueForAngular__update' + this.computeHash([]), () => this.getStatusMessageValueForAngular__update())
        )).then(__v => this.getStatusMessageValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getStatusMessageValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getStatusMessageValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusMessageWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStatusMessageWidthForAngular__CachedResult: string = undefined;
    public getStatusMessageWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusMessageWidthForAngular__CachedResult === undefined) {
            this.getStatusMessageWidthForAngular__CachedResult = null;
            this.getStatusMessageWidthForAngular__update();
        }
        return this.getStatusMessageWidthForAngular__CachedResult;
    }

    public getStatusMessageWidthForAngular__update(): void {
        
        Promise.resolve(this.getStatusMessageWidthForAngular(
            this.createDomainObserverRegisterFunction('getStatusMessageWidthForAngular__update' + this.computeHash([]), () => this.getStatusMessageWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusMessageWidthForAngular__update' + this.computeHash([]), () => this.getStatusMessageWidthForAngular__update())
        )).then(__v => this.getStatusMessageWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusMessageWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusMessageWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getActionRowColGapForAngular__CachedResult: string = undefined;
    public getActionRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowColGapForAngular__CachedResult === undefined) {
            this.getActionRowColGapForAngular__CachedResult = null;
            this.getActionRowColGapForAngular__update();
        }
        return this.getActionRowColGapForAngular__CachedResult;
    }

    public getActionRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getActionRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getActionRowColGapForAngular__update' + this.computeHash([]), () => this.getActionRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowColGapForAngular__update' + this.computeHash([]), () => this.getActionRowColGapForAngular__update())
        )).then(__v => this.getActionRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getActionRowVAlignForAngular__CachedResult: string = undefined;
    public getActionRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionRowVAlignForAngular__CachedResult === undefined) {
            this.getActionRowVAlignForAngular__CachedResult = null;
            this.getActionRowVAlignForAngular__update();
        }
        return this.getActionRowVAlignForAngular__CachedResult;
    }

    public getActionRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getActionRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getActionRowVAlignForAngular__update' + this.computeHash([]), () => this.getActionRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionRowVAlignForAngular__update' + this.computeHash([]), () => this.getActionRowVAlignForAngular__update())
        )).then(__v => this.getActionRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isProgressShown(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isProgressShown(__regObsToDomainObj, __regObsToStateVar);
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

    initMHighBay01() {
        if (!this._mHighBay01SetExternally){
            this.setMHighBay01("1.0");
        }
    }

    initMMultiProcessing01() {
        if (!this._mMultiProcessing01SetExternally){
            this.setMMultiProcessing01("1.0");
        }
        this.initMHighBay01();
    }

    initMVacuumGripper01() {
        if (!this._mVacuumGripper01SetExternally){
            this.setMVacuumGripper01("1.0");
        }
        this.initMMultiProcessing01();
    }

    initMConveyorBelt01() {
        if (!this._mConveyorBelt01SetExternally){
            this.setMConveyorBelt01("1.0");
        }
        this.initMVacuumGripper01();
    }

    initMVacuumGripper02() {
        if (!this._mVacuumGripper02SetExternally){
            this.setMVacuumGripper02("1.0");
        }
        this.initMConveyorBelt01();
    }

    initMSortingLine01() {
        if (!this._mSortingLine01SetExternally){
            this.setMSortingLine01("1.0");
        }
        this.initMVacuumGripper02();
    }

    initPackageGenerationInterval() {
        if (!this._packageGenerationIntervalSetExternally){
            this.setPackageGenerationInterval("1.0");
        }
        this.initMSortingLine01();
    }

    initSpeedMultiplier() {
        if (!this._speedMultiplierSetExternally){
            this.setSpeedMultiplier("2");
        }
        this.initPackageGenerationInterval();
    }

    initSimulationMinutes() {
        if (!this._simulationMinutesSetExternally){
            this.setSimulationMinutes("30");
        }
        this.initSpeedMultiplier();
    }

    initSimulationHours() {
        if (!this._simulationHoursSetExternally){
            this.setSimulationHours("2");
        }
        this.initSimulationMinutes();
    }

    initSimulationDays() {
        if (!this._simulationDaysSetExternally){
            this.setSimulationDays("0");
        }
        this.initSimulationHours();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        this.initSimulationDays();
    }

    public destroy() {
    }
}
SimulationTOP["__class"] = "gui.SimulationTOP";



