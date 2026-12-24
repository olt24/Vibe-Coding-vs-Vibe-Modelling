/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulationService } from 'ftdt/SimulationService';
import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationTOP extends EmptyFtdtObserver {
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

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

    public constructor() {
        super();
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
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
    }

    public getSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return this._simulationService;
    }

    private getSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationServiceForAngular__CachedResult === undefined) {
            this.getSimulationServiceForAngular__CachedResult = null;
            this.getSimulationServiceForAngular__update();
        }
        return this.getSimulationServiceForAngular__CachedResult;
    }

    public getSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getSimulationServiceForAngular__update' + this.computeHash([]), () => this.getSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationServiceForAngular__update' + this.computeHash([]), () => this.getSimulationServiceForAngular__update())
        )).then(__v => this.getSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
    }

    public notifySimulationServiceObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.Simulation" + this.uniqueIdentifier);
        this.getSimulationServiceForAngular__update();
    }

    public setSimulationService(val: SimulationService) {
        this._simulationServiceSetExternally = true;
        this._simulationService = val;
        this.notifySimulationServiceObservers();
    }

    setSimulationServiceInternal(val: SimulationService) {
        this._simulationService = val;
    }

    public getSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._simPackages;
    }

    private getSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimPackagesForAngular__CachedResult === undefined) {
            this.getSimPackagesForAngular__CachedResult = null;
            this.getSimPackagesForAngular__update();
        }
        return this.getSimPackagesForAngular__CachedResult;
    }

    public getSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update())
        )).then(__v => this.getSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))));
    }

    public notifySimPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simPackages", "gui.Simulation" + this.uniqueIdentifier);
        this.getSimPackagesForAngular__update();
    }

    public setSimPackages(val: Array<SimPackage>) {
        this._simPackagesSetExternally = true;
        this._simPackages = val;
        this.notifySimPackagesObservers();
    }

    setSimPackagesInternal(val: Array<SimPackage>) {
        this._simPackages = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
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
        
        ComponentObserverManager.callStateVariableObserver("_days", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_hours", "gui.Simulation" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_minutes", "gui.Simulation" + this.uniqueIdentifier);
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

    public getPageTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getPageTitleValueForAngular__CachedResult: string = undefined;
    public getPageTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageTitleValueForAngular__CachedResult === undefined) {
            this.getPageTitleValueForAngular__CachedResult = null;
            this.getPageTitleValueForAngular__update();
        }
        return this.getPageTitleValueForAngular__CachedResult;
    }

    public getPageTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getPageTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getPageTitleValueForAngular__update' + this.computeHash([]), () => this.getPageTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageTitleValueForAngular__update' + this.computeHash([]), () => this.getPageTitleValueForAngular__update())
        )).then(__v => this.getPageTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public restoreDefaults(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getFormDays(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days");
        return val_$;
    }

    private getFormDaysForAngular__CachedResult: string = undefined;
    public getFormDaysForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormDaysForAngular__CachedResult === undefined) {
            this.getFormDaysForAngular__CachedResult = null;
            this.getFormDaysForAngular__update();
        }
        return this.getFormDaysForAngular__CachedResult;
    }

    public getFormDaysForAngular__update(): void {
        
        Promise.resolve(this.getFormDaysForAngular(
            this.createDomainObserverRegisterFunction('getFormDaysForAngular__update' + this.computeHash([]), () => this.getFormDaysForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormDaysForAngular__update' + this.computeHash([]), () => this.getFormDaysForAngular__update())
        )).then(__v => this.getFormDaysForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormDaysForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormDays(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormDays(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormDays(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormDays(conv_val_$);
        this.setDays(val_$);
    }

    public getFormHours(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours");
        return val_$;
    }

    private getFormHoursForAngular__CachedResult: string = undefined;
    public getFormHoursForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormHoursForAngular__CachedResult === undefined) {
            this.getFormHoursForAngular__CachedResult = null;
            this.getFormHoursForAngular__update();
        }
        return this.getFormHoursForAngular__CachedResult;
    }

    public getFormHoursForAngular__update(): void {
        
        Promise.resolve(this.getFormHoursForAngular(
            this.createDomainObserverRegisterFunction('getFormHoursForAngular__update' + this.computeHash([]), () => this.getFormHoursForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormHoursForAngular__update' + this.computeHash([]), () => this.getFormHoursForAngular__update())
        )).then(__v => this.getFormHoursForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormHoursForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormHours(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormHours(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormHours(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormHours(conv_val_$);
        this.setHours(val_$);
    }

    public getFormMinutes(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes");
        return val_$;
    }

    private getFormMinutesForAngular__CachedResult: string = undefined;
    public getFormMinutesForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMinutesForAngular__CachedResult === undefined) {
            this.getFormMinutesForAngular__CachedResult = null;
            this.getFormMinutesForAngular__update();
        }
        return this.getFormMinutesForAngular__CachedResult;
    }

    public getFormMinutesForAngular__update(): void {
        
        Promise.resolve(this.getFormMinutesForAngular(
            this.createDomainObserverRegisterFunction('getFormMinutesForAngular__update' + this.computeHash([]), () => this.getFormMinutesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMinutesForAngular__update' + this.computeHash([]), () => this.getFormMinutesForAngular__update())
        )).then(__v => this.getFormMinutesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMinutesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMinutes(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMinutes(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMinutes(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMinutes(conv_val_$);
        this.setMinutes(val_$);
    }

    public getFormSpeedMultiplier(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier");
        return val_$;
    }

    private getFormSpeedMultiplierForAngular__CachedResult: string = undefined;
    public getFormSpeedMultiplierForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormSpeedMultiplierForAngular__CachedResult === undefined) {
            this.getFormSpeedMultiplierForAngular__CachedResult = null;
            this.getFormSpeedMultiplierForAngular__update();
        }
        return this.getFormSpeedMultiplierForAngular__CachedResult;
    }

    public getFormSpeedMultiplierForAngular__update(): void {
        
        Promise.resolve(this.getFormSpeedMultiplierForAngular(
            this.createDomainObserverRegisterFunction('getFormSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getFormSpeedMultiplierForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormSpeedMultiplierForAngular__update' + this.computeHash([]), () => this.getFormSpeedMultiplierForAngular__update())
        )).then(__v => this.getFormSpeedMultiplierForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormSpeedMultiplierForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormSpeedMultiplier(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormSpeedMultiplier(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormSpeedMultiplier(conv_val_$);
        this.setSpeedMultiplier(val_$);
    }

    public getFormPackageGenerationInterval(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval");
        return val_$;
    }

    private getFormPackageGenerationIntervalForAngular__CachedResult: string = undefined;
    public getFormPackageGenerationIntervalForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormPackageGenerationIntervalForAngular__CachedResult === undefined) {
            this.getFormPackageGenerationIntervalForAngular__CachedResult = null;
            this.getFormPackageGenerationIntervalForAngular__update();
        }
        return this.getFormPackageGenerationIntervalForAngular__CachedResult;
    }

    public getFormPackageGenerationIntervalForAngular__update(): void {
        
        Promise.resolve(this.getFormPackageGenerationIntervalForAngular(
            this.createDomainObserverRegisterFunction('getFormPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getFormPackageGenerationIntervalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormPackageGenerationIntervalForAngular__update' + this.computeHash([]), () => this.getFormPackageGenerationIntervalForAngular__update())
        )).then(__v => this.getFormPackageGenerationIntervalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormPackageGenerationIntervalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormPackageGenerationInterval(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormPackageGenerationInterval(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormPackageGenerationInterval(conv_val_$);
        this.setPackageGenerationInterval(val_$);
    }

    public getFormMSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01");
        return val_$;
    }

    private getFormMSortingLine01ForAngular__CachedResult: string = undefined;
    public getFormMSortingLine01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMSortingLine01ForAngular__CachedResult === undefined) {
            this.getFormMSortingLine01ForAngular__CachedResult = null;
            this.getFormMSortingLine01ForAngular__update();
        }
        return this.getFormMSortingLine01ForAngular__CachedResult;
    }

    public getFormMSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.getFormMSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('getFormMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getFormMSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMSortingLine01ForAngular__update' + this.computeHash([]), () => this.getFormMSortingLine01ForAngular__update())
        )).then(__v => this.getFormMSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMSortingLine01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMSortingLine01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMSortingLine01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMSortingLine01(conv_val_$);
        this.setMSortingLine01(val_$);
    }

    public getFormMVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02");
        return val_$;
    }

    private getFormMVacuumGripper02ForAngular__CachedResult: string = undefined;
    public getFormMVacuumGripper02ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMVacuumGripper02ForAngular__CachedResult === undefined) {
            this.getFormMVacuumGripper02ForAngular__CachedResult = null;
            this.getFormMVacuumGripper02ForAngular__update();
        }
        return this.getFormMVacuumGripper02ForAngular__CachedResult;
    }

    public getFormMVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.getFormMVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('getFormMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getFormMVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getFormMVacuumGripper02ForAngular__update())
        )).then(__v => this.getFormMVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMVacuumGripper02(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMVacuumGripper02(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMVacuumGripper02(conv_val_$);
        this.setMVacuumGripper02(val_$);
    }

    public getFormMConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01");
        return val_$;
    }

    private getFormMConveyorBelt01ForAngular__CachedResult: string = undefined;
    public getFormMConveyorBelt01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMConveyorBelt01ForAngular__CachedResult === undefined) {
            this.getFormMConveyorBelt01ForAngular__CachedResult = null;
            this.getFormMConveyorBelt01ForAngular__update();
        }
        return this.getFormMConveyorBelt01ForAngular__CachedResult;
    }

    public getFormMConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.getFormMConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('getFormMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getFormMConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getFormMConveyorBelt01ForAngular__update())
        )).then(__v => this.getFormMConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMConveyorBelt01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMConveyorBelt01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMConveyorBelt01(conv_val_$);
        this.setMConveyorBelt01(val_$);
    }

    public getFormMVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01");
        return val_$;
    }

    private getFormMVacuumGripper01ForAngular__CachedResult: string = undefined;
    public getFormMVacuumGripper01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMVacuumGripper01ForAngular__CachedResult === undefined) {
            this.getFormMVacuumGripper01ForAngular__CachedResult = null;
            this.getFormMVacuumGripper01ForAngular__update();
        }
        return this.getFormMVacuumGripper01ForAngular__CachedResult;
    }

    public getFormMVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.getFormMVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('getFormMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getFormMVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getFormMVacuumGripper01ForAngular__update())
        )).then(__v => this.getFormMVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMVacuumGripper01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMVacuumGripper01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMVacuumGripper01(conv_val_$);
        this.setMVacuumGripper01(val_$);
    }

    public getFormMMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01");
        return val_$;
    }

    private getFormMMultiProcessing01ForAngular__CachedResult: string = undefined;
    public getFormMMultiProcessing01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMMultiProcessing01ForAngular__CachedResult === undefined) {
            this.getFormMMultiProcessing01ForAngular__CachedResult = null;
            this.getFormMMultiProcessing01ForAngular__update();
        }
        return this.getFormMMultiProcessing01ForAngular__CachedResult;
    }

    public getFormMMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.getFormMMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('getFormMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getFormMMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getFormMMultiProcessing01ForAngular__update())
        )).then(__v => this.getFormMMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMMultiProcessing01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMMultiProcessing01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMMultiProcessing01(conv_val_$);
        this.setMMultiProcessing01(val_$);
    }

    public getFormMHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01");
        return val_$;
    }

    private getFormMHighBay01ForAngular__CachedResult: string = undefined;
    public getFormMHighBay01ForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFormMHighBay01ForAngular__CachedResult === undefined) {
            this.getFormMHighBay01ForAngular__CachedResult = null;
            this.getFormMHighBay01ForAngular__update();
        }
        return this.getFormMHighBay01ForAngular__CachedResult;
    }

    public getFormMHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.getFormMHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('getFormMHighBay01ForAngular__update' + this.computeHash([]), () => this.getFormMHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFormMHighBay01ForAngular__update' + this.computeHash([]), () => this.getFormMHighBay01ForAngular__update())
        )).then(__v => this.getFormMHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFormMHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFormMHighBay01(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFormMHighBay01(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFormMHighBay01(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFormMHighBay01(conv_val_$);
        this.setMHighBay01(val_$);
    }

    public formRestoreDefaults(event_$: void) {
        if (this.restoreDefaults() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.restoreDefaults());
        }
    }

    public async startDisabled(val_$_$0: SimulationService, val_$_$1: string, val_$_$2: string, val_$_$3: string, val_$_$4: string, val_$_$5: string, val_$_$6: string, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, val_$_$11: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async startRun(val_$_$0: string, val_$_$1: string, val_$_$2: string, val_$_$3: string, val_$_$4: string, val_$_$5: string, val_$_$6: string, val_$_$7: string, val_$_$8: string, val_$_$9: string, val_$_$10: string, 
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
        const val_$: boolean = await this.startDisabled(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToStateVar(this.getDays(__regObsToDomainObj, __regObsToStateVar), "_days"), __regObsToStateVar(this.getHours(__regObsToDomainObj, __regObsToStateVar), "_hours"), __regObsToStateVar(this.getMinutes(__regObsToDomainObj, __regObsToStateVar), "_minutes"), __regObsToStateVar(this.getSpeedMultiplier(__regObsToDomainObj, __regObsToStateVar), "_speedMultiplier"), __regObsToStateVar(this.getPackageGenerationInterval(__regObsToDomainObj, __regObsToStateVar), "_packageGenerationInterval"), __regObsToStateVar(this.getMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_mSortingLine01"), __regObsToStateVar(this.getMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper02"), __regObsToStateVar(this.getMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_mConveyorBelt01"), __regObsToStateVar(this.getMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_mVacuumGripper01"), __regObsToStateVar(this.getMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_mMultiProcessing01"), __regObsToStateVar(this.getMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_mHighBay01"), __regObsToDomainObj, __regObsToStateVar);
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
        if (await this.startRun(this.getDays(), this.getHours(), this.getMinutes(), this.getSpeedMultiplier(), this.getPackageGenerationInterval(), this.getMSortingLine01(), this.getMVacuumGripper02(), this.getMConveyorBelt01(), this.getMVacuumGripper01(), this.getMMultiProcessing01(), this.getMHighBay01()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.startRun(this.getDays(), this.getHours(), this.getMinutes(), this.getSpeedMultiplier(), this.getPackageGenerationInterval(), this.getMSortingLine01(), this.getMVacuumGripper02(), this.getMConveyorBelt01(), this.getMVacuumGripper01(), this.getMMultiProcessing01(), this.getMHighBay01())));
        }
    }

    public stopDisabled(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async stopRun(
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
        const val_$: string = "Stop run";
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

    public getStopButtonDisabled(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = this.stopDisabled(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getStopButtonDisabledForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getStopButtonDisabled(__regObsToDomainObj, __regObsToStateVar);
    }

    public async stopButtonLeftClick(event_$: void) {
        if (await this.stopRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.stopRun()));
        }
    }

    public getButtonRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getButtonRowHeightForAngular__CachedResult: string = undefined;
    public getButtonRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getButtonRowHeightForAngular__CachedResult === undefined) {
            this.getButtonRowHeightForAngular__CachedResult = null;
            this.getButtonRowHeightForAngular__update();
        }
        return this.getButtonRowHeightForAngular__CachedResult;
    }

    public getButtonRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getButtonRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getButtonRowHeightForAngular__update' + this.computeHash([]), () => this.getButtonRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getButtonRowHeightForAngular__update' + this.computeHash([]), () => this.getButtonRowHeightForAngular__update())
        )).then(__v => this.getButtonRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getButtonRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getButtonRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public progressActive(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getFullProgressBlockSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getFullProgressBlockSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getFullProgressBlockSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullProgressBlockSimulationServiceForAngular__CachedResult === undefined) {
            this.getFullProgressBlockSimulationServiceForAngular__CachedResult = null;
            this.getFullProgressBlockSimulationServiceForAngular__update();
        }
        return this.getFullProgressBlockSimulationServiceForAngular__CachedResult;
    }

    public getFullProgressBlockSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getFullProgressBlockSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getFullProgressBlockSimulationServiceForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullProgressBlockSimulationServiceForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockSimulationServiceForAngular__update())
        )).then(__v => this.getFullProgressBlockSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullProgressBlockSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getFullProgressBlockSimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    public getFullProgressBlockBarHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20px";
        return val_$;
    }

    private getFullProgressBlockBarHeightForAngular__CachedResult: string = undefined;
    public getFullProgressBlockBarHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullProgressBlockBarHeightForAngular__CachedResult === undefined) {
            this.getFullProgressBlockBarHeightForAngular__CachedResult = null;
            this.getFullProgressBlockBarHeightForAngular__update();
        }
        return this.getFullProgressBlockBarHeightForAngular__CachedResult;
    }

    public getFullProgressBlockBarHeightForAngular__update(): void {
        
        Promise.resolve(this.getFullProgressBlockBarHeightForAngular(
            this.createDomainObserverRegisterFunction('getFullProgressBlockBarHeightForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockBarHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullProgressBlockBarHeightForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockBarHeightForAngular__update())
        )).then(__v => this.getFullProgressBlockBarHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullProgressBlockBarHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullProgressBlockBarHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullProgressBlockBarWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "600px";
        return val_$;
    }

    private getFullProgressBlockBarWidthForAngular__CachedResult: string = undefined;
    public getFullProgressBlockBarWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullProgressBlockBarWidthForAngular__CachedResult === undefined) {
            this.getFullProgressBlockBarWidthForAngular__CachedResult = null;
            this.getFullProgressBlockBarWidthForAngular__update();
        }
        return this.getFullProgressBlockBarWidthForAngular__CachedResult;
    }

    public getFullProgressBlockBarWidthForAngular__update(): void {
        
        Promise.resolve(this.getFullProgressBlockBarWidthForAngular(
            this.createDomainObserverRegisterFunction('getFullProgressBlockBarWidthForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockBarWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullProgressBlockBarWidthForAngular__update' + this.computeHash([]), () => this.getFullProgressBlockBarWidthForAngular__update())
        )).then(__v => this.getFullProgressBlockBarWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullProgressBlockBarWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullProgressBlockBarWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.progressActive(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard2ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult === undefined) {
            this.getGuard2ConditionForAngular__CachedResult = null;
            this.getGuard2ConditionForAngular__update();
        }
        return this.getGuard2ConditionForAngular__CachedResult;
    }

    public getGuard2ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([]), () => this.getGuard2ConditionForAngular__update())
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFullProgressHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFullProgressHeightForAngular__CachedResult: string = undefined;
    public getFullProgressHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFullProgressHeightForAngular__CachedResult === undefined) {
            this.getFullProgressHeightForAngular__CachedResult = null;
            this.getFullProgressHeightForAngular__update();
        }
        return this.getFullProgressHeightForAngular__CachedResult;
    }

    public getFullProgressHeightForAngular__update(): void {
        
        Promise.resolve(this.getFullProgressHeightForAngular(
            this.createDomainObserverRegisterFunction('getFullProgressHeightForAngular__update' + this.computeHash([]), () => this.getFullProgressHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFullProgressHeightForAngular__update' + this.computeHash([]), () => this.getFullProgressHeightForAngular__update())
        )).then(__v => this.getFullProgressHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFullProgressHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFullProgressHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getPackageTrackingSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        const val_$: Array<SimPackage> = (await GemListUtil.toArraySync(__regObsToStateVar(await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar), "_simPackages")));
        return val_$;
    }

    private getPackageTrackingSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getPackageTrackingSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTrackingSimPackagesForAngular__CachedResult === undefined) {
            this.getPackageTrackingSimPackagesForAngular__CachedResult = null;
            this.getPackageTrackingSimPackagesForAngular__update();
        }
        return this.getPackageTrackingSimPackagesForAngular__CachedResult;
    }

    public getPackageTrackingSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getPackageTrackingSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getPackageTrackingSimPackagesForAngular__update' + this.computeHash([]), () => this.getPackageTrackingSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTrackingSimPackagesForAngular__update' + this.computeHash([]), () => this.getPackageTrackingSimPackagesForAngular__update())
        )).then(__v => this.getPackageTrackingSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPackageTrackingSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getPackageTrackingSimPackages(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPackageTrackingSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getPackageTrackingSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getPackageTrackingSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTrackingSimulationServiceForAngular__CachedResult === undefined) {
            this.getPackageTrackingSimulationServiceForAngular__CachedResult = null;
            this.getPackageTrackingSimulationServiceForAngular__update();
        }
        return this.getPackageTrackingSimulationServiceForAngular__CachedResult;
    }

    public getPackageTrackingSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getPackageTrackingSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getPackageTrackingSimulationServiceForAngular__update' + this.computeHash([]), () => this.getPackageTrackingSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTrackingSimulationServiceForAngular__update' + this.computeHash([]), () => this.getPackageTrackingSimulationServiceForAngular__update())
        )).then(__v => this.getPackageTrackingSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageTrackingSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getPackageTrackingSimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    public runStateText(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.runStateText(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunStateValueForAngular__CachedResult: string = undefined;
    public getRunStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunStateValueForAngular__CachedResult === undefined) {
            this.getRunStateValueForAngular__CachedResult = null;
            this.getRunStateValueForAngular__update();
        }
        return this.getRunStateValueForAngular__CachedResult;
    }

    public getRunStateValueForAngular__update(): void {
        
        Promise.resolve(this.getRunStateValueForAngular(
            this.createDomainObserverRegisterFunction('getRunStateValueForAngular__update' + this.computeHash([]), () => this.getRunStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunStateValueForAngular__update' + this.computeHash([]), () => this.getRunStateValueForAngular__update())
        )).then(__v => this.getRunStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public statusText(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStatusMessageValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.statusText(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getStatusMessageValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusMessageValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavContainer0SimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getNavContainer0SimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getNavContainer0SimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0SimulationServiceForAngular__CachedResult === undefined) {
            this.getNavContainer0SimulationServiceForAngular__CachedResult = null;
            this.getNavContainer0SimulationServiceForAngular__update();
        }
        return this.getNavContainer0SimulationServiceForAngular__CachedResult;
    }

    public getNavContainer0SimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0SimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0SimulationServiceForAngular__update' + this.computeHash([]), () => this.getNavContainer0SimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0SimulationServiceForAngular__update' + this.computeHash([]), () => this.getNavContainer0SimulationServiceForAngular__update())
        )).then(__v => this.getNavContainer0SimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0SimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getNavContainer0SimulationService(__regObsToDomainObj, __regObsToStateVar));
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

    initMinutes() {
        if (!this._minutesSetExternally){
            this.setMinutes("30");
        }
        this.initSpeedMultiplier();
    }

    initHours() {
        if (!this._hoursSetExternally){
            this.setHours("2");
        }
        this.initMinutes();
    }

    initDays() {
        if (!this._daysSetExternally){
            this.setDays("0");
        }
        this.initHours();
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        this.initDays();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initSimPackages();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimPackage_subscribeManagerEvents());
        await this.initSimulationService();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimPackageDeleted(gemId_$: number) {
        this.notifySimPackagesObservers();
    }

    public async notifySimPackageAdded(val_$: SimPackage) {
        this.notifySimPackagesObservers();
    }
}
SimulationTOP["__class"] = "gui.SimulationTOP";
SimulationTOP["__interfaces"] = ["ftdt.FtdtObserver"];




