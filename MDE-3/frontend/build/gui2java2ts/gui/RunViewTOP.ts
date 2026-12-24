/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { OptimizationService } from 'ftdt/OptimizationService';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { StringHelper } from '@umlp/commonj2ts';
import { GemBarChartData } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunViewTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunViewTOP.nextId++;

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
            let hash: number = RunViewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunView" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunView" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _optimizationService: OptimizationService;

    _optimizationServiceSetExternally: boolean;

    /*private*/ _run: SimulationRun;

    _runSetExternally: boolean;

    public gui_RunView_run_RoutingId: number;

    /*private*/ _keepG: boolean;

    _keepGSetExternally: boolean;

    /*private*/ _keepSortingLine01: boolean;

    _keepSortingLine01SetExternally: boolean;

    /*private*/ _keepVacuumGripper02: boolean;

    _keepVacuumGripper02SetExternally: boolean;

    /*private*/ _keepConveyorBelt01: boolean;

    _keepConveyorBelt01SetExternally: boolean;

    /*private*/ _keepVacuumGripper01: boolean;

    _keepVacuumGripper01SetExternally: boolean;

    /*private*/ _keepMultiProcessing01: boolean;

    _keepMultiProcessing01SetExternally: boolean;

    /*private*/ _keepHighBay01: boolean;

    _keepHighBay01SetExternally: boolean;

    /*private*/ _suggestionState: string;

    _suggestionStateSetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._optimizationService === undefined) { this._optimizationService = null; }
        this._optimizationServiceSetExternally = false;
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_RunView_run_RoutingId === undefined) { this.gui_RunView_run_RoutingId = null; }
        if (this._keepG === undefined) { this._keepG = null; }
        this._keepGSetExternally = false;
        if (this._keepSortingLine01 === undefined) { this._keepSortingLine01 = null; }
        this._keepSortingLine01SetExternally = false;
        if (this._keepVacuumGripper02 === undefined) { this._keepVacuumGripper02 = null; }
        this._keepVacuumGripper02SetExternally = false;
        if (this._keepConveyorBelt01 === undefined) { this._keepConveyorBelt01 = null; }
        this._keepConveyorBelt01SetExternally = false;
        if (this._keepVacuumGripper01 === undefined) { this._keepVacuumGripper01 = null; }
        this._keepVacuumGripper01SetExternally = false;
        if (this._keepMultiProcessing01 === undefined) { this._keepMultiProcessing01 = null; }
        this._keepMultiProcessing01SetExternally = false;
        if (this._keepHighBay01 === undefined) { this._keepHighBay01 = null; }
        this._keepHighBay01SetExternally = false;
        if (this._suggestionState === undefined) { this._suggestionState = null; }
        this._suggestionStateSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunView" + this.uniqueIdentifier);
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

    public getOptimizationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): OptimizationService {
        return this._optimizationService;
    }

    private getOptimizationServiceForAngular__CachedResult: OptimizationService = undefined;
    public getOptimizationServiceForAngular__ChangeDetection(): OptimizationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOptimizationServiceForAngular__CachedResult === undefined) {
            this.getOptimizationServiceForAngular__CachedResult = null;
            this.getOptimizationServiceForAngular__update();
        }
        return this.getOptimizationServiceForAngular__CachedResult;
    }

    public getOptimizationServiceForAngular__update(): void {
        
        Promise.resolve(this.getOptimizationServiceForAngular(
            this.createDomainObserverRegisterFunction('getOptimizationServiceForAngular__update' + this.computeHash([]), () => this.getOptimizationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOptimizationServiceForAngular__update' + this.computeHash([]), () => this.getOptimizationServiceForAngular__update())
        )).then(__v => this.getOptimizationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOptimizationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): OptimizationService {
        return __regObsToDomainObj(__regObsToStateVar(this.getOptimizationService(__regObsToDomainObj, __regObsToStateVar), "_optimizationService"));
    }

    public notifyOptimizationServiceObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_optimizationService", "gui.RunView" + this.uniqueIdentifier);
        this.getOptimizationServiceForAngular__update();
    }

    public setOptimizationService(val: OptimizationService) {
        this._optimizationServiceSetExternally = true;
        this._optimizationService = val;
        this.notifyOptimizationServiceObservers();
    }

    setOptimizationServiceInternal(val: OptimizationService) {
        this._optimizationService = val;
    }

    public getRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationRun {
        return this._run;
    }

    private getRunForAngular__CachedResult: SimulationRun = undefined;
    public getRunForAngular__ChangeDetection(): SimulationRun {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunForAngular__CachedResult === undefined) {
            this.getRunForAngular__CachedResult = null;
            this.getRunForAngular__update();
        }
        return this.getRunForAngular__CachedResult;
    }

    public getRunForAngular__update(): void {
        
        Promise.resolve(this.getRunForAngular(
            this.createDomainObserverRegisterFunction('getRunForAngular__update' + this.computeHash([]), () => this.getRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunForAngular__update' + this.computeHash([]), () => this.getRunForAngular__update())
        )).then(__v => this.getRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationRun {
        return __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
    }

    public notifyRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.RunView" + this.uniqueIdentifier);
        this.getRunForAngular__update();
    }

    public setRun(val: SimulationRun) {
        this._runSetExternally = true;
        this._run = val;
        this.notifyRunObservers();
    }

    setRunInternal(val: SimulationRun) {
        this._run = val;
    }

    public isKeepG(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepG;
    }

    private isKeepGForAngular__CachedResult: boolean = undefined;
    public isKeepGForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepGForAngular__CachedResult === undefined) {
            this.isKeepGForAngular__CachedResult = null;
            this.isKeepGForAngular__update();
        }
        return this.isKeepGForAngular__CachedResult;
    }

    public isKeepGForAngular__update(): void {
        
        Promise.resolve(this.isKeepGForAngular(
            this.createDomainObserverRegisterFunction('isKeepGForAngular__update' + this.computeHash([]), () => this.isKeepGForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepGForAngular__update' + this.computeHash([]), () => this.isKeepGForAngular__update())
        )).then(__v => this.isKeepGForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepGForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepG(__regObsToDomainObj, __regObsToStateVar), "_keepG");
    }

    public notifyKeepGObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepG", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepGForAngular__update();
    }

    public setKeepG(val: boolean) {
        this._keepGSetExternally = true;
        this._keepG = val;
        this.notifyKeepGObservers();
    }

    setKeepGInternal(val: boolean) {
        this._keepG = val;
    }

    public isKeepSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepSortingLine01;
    }

    private isKeepSortingLine01ForAngular__CachedResult: boolean = undefined;
    public isKeepSortingLine01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepSortingLine01ForAngular__CachedResult === undefined) {
            this.isKeepSortingLine01ForAngular__CachedResult = null;
            this.isKeepSortingLine01ForAngular__update();
        }
        return this.isKeepSortingLine01ForAngular__CachedResult;
    }

    public isKeepSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepSortingLine01ForAngular__update' + this.computeHash([]), () => this.isKeepSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepSortingLine01ForAngular__update' + this.computeHash([]), () => this.isKeepSortingLine01ForAngular__update())
        )).then(__v => this.isKeepSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_keepSortingLine01");
    }

    public notifyKeepSortingLine01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepSortingLine01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepSortingLine01ForAngular__update();
    }

    public setKeepSortingLine01(val: boolean) {
        this._keepSortingLine01SetExternally = true;
        this._keepSortingLine01 = val;
        this.notifyKeepSortingLine01Observers();
    }

    setKeepSortingLine01Internal(val: boolean) {
        this._keepSortingLine01 = val;
    }

    public isKeepVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepVacuumGripper02;
    }

    private isKeepVacuumGripper02ForAngular__CachedResult: boolean = undefined;
    public isKeepVacuumGripper02ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepVacuumGripper02ForAngular__CachedResult === undefined) {
            this.isKeepVacuumGripper02ForAngular__CachedResult = null;
            this.isKeepVacuumGripper02ForAngular__update();
        }
        return this.isKeepVacuumGripper02ForAngular__CachedResult;
    }

    public isKeepVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.isKeepVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('isKeepVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isKeepVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isKeepVacuumGripper02ForAngular__update())
        )).then(__v => this.isKeepVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_keepVacuumGripper02");
    }

    public notifyKeepVacuumGripper02Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepVacuumGripper02", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepVacuumGripper02ForAngular__update();
    }

    public setKeepVacuumGripper02(val: boolean) {
        this._keepVacuumGripper02SetExternally = true;
        this._keepVacuumGripper02 = val;
        this.notifyKeepVacuumGripper02Observers();
    }

    setKeepVacuumGripper02Internal(val: boolean) {
        this._keepVacuumGripper02 = val;
    }

    public isKeepConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepConveyorBelt01;
    }

    private isKeepConveyorBelt01ForAngular__CachedResult: boolean = undefined;
    public isKeepConveyorBelt01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepConveyorBelt01ForAngular__CachedResult === undefined) {
            this.isKeepConveyorBelt01ForAngular__CachedResult = null;
            this.isKeepConveyorBelt01ForAngular__update();
        }
        return this.isKeepConveyorBelt01ForAngular__CachedResult;
    }

    public isKeepConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isKeepConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isKeepConveyorBelt01ForAngular__update())
        )).then(__v => this.isKeepConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_keepConveyorBelt01");
    }

    public notifyKeepConveyorBelt01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepConveyorBelt01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepConveyorBelt01ForAngular__update();
    }

    public setKeepConveyorBelt01(val: boolean) {
        this._keepConveyorBelt01SetExternally = true;
        this._keepConveyorBelt01 = val;
        this.notifyKeepConveyorBelt01Observers();
    }

    setKeepConveyorBelt01Internal(val: boolean) {
        this._keepConveyorBelt01 = val;
    }

    public isKeepVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepVacuumGripper01;
    }

    private isKeepVacuumGripper01ForAngular__CachedResult: boolean = undefined;
    public isKeepVacuumGripper01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepVacuumGripper01ForAngular__CachedResult === undefined) {
            this.isKeepVacuumGripper01ForAngular__CachedResult = null;
            this.isKeepVacuumGripper01ForAngular__update();
        }
        return this.isKeepVacuumGripper01ForAngular__CachedResult;
    }

    public isKeepVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isKeepVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isKeepVacuumGripper01ForAngular__update())
        )).then(__v => this.isKeepVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_keepVacuumGripper01");
    }

    public notifyKeepVacuumGripper01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepVacuumGripper01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepVacuumGripper01ForAngular__update();
    }

    public setKeepVacuumGripper01(val: boolean) {
        this._keepVacuumGripper01SetExternally = true;
        this._keepVacuumGripper01 = val;
        this.notifyKeepVacuumGripper01Observers();
    }

    setKeepVacuumGripper01Internal(val: boolean) {
        this._keepVacuumGripper01 = val;
    }

    public isKeepMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMultiProcessing01;
    }

    private isKeepMultiProcessing01ForAngular__CachedResult: boolean = undefined;
    public isKeepMultiProcessing01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMultiProcessing01ForAngular__CachedResult === undefined) {
            this.isKeepMultiProcessing01ForAngular__CachedResult = null;
            this.isKeepMultiProcessing01ForAngular__update();
        }
        return this.isKeepMultiProcessing01ForAngular__CachedResult;
    }

    public isKeepMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isKeepMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isKeepMultiProcessing01ForAngular__update())
        )).then(__v => this.isKeepMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_keepMultiProcessing01");
    }

    public notifyKeepMultiProcessing01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMultiProcessing01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMultiProcessing01ForAngular__update();
    }

    public setKeepMultiProcessing01(val: boolean) {
        this._keepMultiProcessing01SetExternally = true;
        this._keepMultiProcessing01 = val;
        this.notifyKeepMultiProcessing01Observers();
    }

    setKeepMultiProcessing01Internal(val: boolean) {
        this._keepMultiProcessing01 = val;
    }

    public isKeepHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepHighBay01;
    }

    private isKeepHighBay01ForAngular__CachedResult: boolean = undefined;
    public isKeepHighBay01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepHighBay01ForAngular__CachedResult === undefined) {
            this.isKeepHighBay01ForAngular__CachedResult = null;
            this.isKeepHighBay01ForAngular__update();
        }
        return this.isKeepHighBay01ForAngular__CachedResult;
    }

    public isKeepHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepHighBay01ForAngular__update' + this.computeHash([]), () => this.isKeepHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepHighBay01ForAngular__update' + this.computeHash([]), () => this.isKeepHighBay01ForAngular__update())
        )).then(__v => this.isKeepHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepHighBay01(__regObsToDomainObj, __regObsToStateVar), "_keepHighBay01");
    }

    public notifyKeepHighBay01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepHighBay01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepHighBay01ForAngular__update();
    }

    public setKeepHighBay01(val: boolean) {
        this._keepHighBay01SetExternally = true;
        this._keepHighBay01 = val;
        this.notifyKeepHighBay01Observers();
    }

    setKeepHighBay01Internal(val: boolean) {
        this._keepHighBay01 = val;
    }

    public getSuggestionState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._suggestionState;
    }

    private getSuggestionStateForAngular__CachedResult: string = undefined;
    public getSuggestionStateForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionStateForAngular__CachedResult === undefined) {
            this.getSuggestionStateForAngular__CachedResult = null;
            this.getSuggestionStateForAngular__update();
        }
        return this.getSuggestionStateForAngular__CachedResult;
    }

    public getSuggestionStateForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionStateForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionStateForAngular__update' + this.computeHash([]), () => this.getSuggestionStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionStateForAngular__update' + this.computeHash([]), () => this.getSuggestionStateForAngular__update())
        )).then(__v => this.getSuggestionStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSuggestionState(__regObsToDomainObj, __regObsToStateVar), "_suggestionState");
    }

    public notifySuggestionStateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_suggestionState", "gui.RunView" + this.uniqueIdentifier);
        this.getSuggestionStateForAngular__update();
    }

    public setSuggestionState(val: string) {
        this._suggestionStateSetExternally = true;
        this._suggestionState = val;
        this.notifySuggestionStateObservers();
    }

    setSuggestionStateInternal(val: string) {
        this._suggestionState = val;
    }

    public getTitleText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitleText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTitleTextValueForAngular__CachedResult: string = undefined;
    public getTitleTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleTextValueForAngular__CachedResult === undefined) {
            this.getTitleTextValueForAngular__CachedResult = null;
            this.getTitleTextValueForAngular__update();
        }
        return this.getTitleTextValueForAngular__CachedResult;
    }

    public getTitleTextValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleTextValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleTextValueForAngular__update' + this.computeHash([]), () => this.getTitleTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleTextValueForAngular__update' + this.computeHash([]), () => this.getTitleTextValueForAngular__update())
        )).then(__v => this.getTitleTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunFound(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public isStillRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getRunningTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "This run is still running; the results are not final yet.";
        return val_$;
    }

    private getRunningTextValueForAngular__CachedResult: string = undefined;
    public getRunningTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningTextValueForAngular__CachedResult === undefined) {
            this.getRunningTextValueForAngular__CachedResult = null;
            this.getRunningTextValueForAngular__update();
        }
        return this.getRunningTextValueForAngular__CachedResult;
    }

    public getRunningTextValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningTextValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningTextValueForAngular__update' + this.computeHash([]), () => this.getRunningTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningTextValueForAngular__update' + this.computeHash([]), () => this.getRunningTextValueForAngular__update())
        )).then(__v => this.getRunningTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isStillRunning(__regObsToDomainObj, __regObsToStateVar);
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

    public getStartText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStartTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getStartText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartTextValueForAngular__CachedResult: string = undefined;
    public getStartTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartTextValueForAngular__CachedResult === undefined) {
            this.getStartTextValueForAngular__CachedResult = null;
            this.getStartTextValueForAngular__update();
        }
        return this.getStartTextValueForAngular__CachedResult;
    }

    public getStartTextValueForAngular__update(): void {
        
        Promise.resolve(this.getStartTextValueForAngular(
            this.createDomainObserverRegisterFunction('getStartTextValueForAngular__update' + this.computeHash([]), () => this.getStartTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStartTextValueForAngular__update' + this.computeHash([]), () => this.getStartTextValueForAngular__update())
        )).then(__v => this.getStartTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStartTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStartTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(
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
        const val_$: string = this.getDurationText(__regObsToDomainObj, __regObsToStateVar);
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

    public getParametersTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Parameters";
        return val_$;
    }

    private getParametersTitleValueForAngular__CachedResult: string = undefined;
    public getParametersTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParametersTitleValueForAngular__CachedResult === undefined) {
            this.getParametersTitleValueForAngular__CachedResult = null;
            this.getParametersTitleValueForAngular__update();
        }
        return this.getParametersTitleValueForAngular__CachedResult;
    }

    public getParametersTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getParametersTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getParametersTitleValueForAngular__update' + this.computeHash([]), () => this.getParametersTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParametersTitleValueForAngular__update' + this.computeHash([]), () => this.getParametersTitleValueForAngular__update())
        )).then(__v => this.getParametersTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParametersTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParametersTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getParameterLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText4Value(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText4ValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult.get([line]) === undefined) {
            this.getGemText4ValueForAngular__CachedResult.set([line], null);
            this.getGemText4ValueForAngular__update(line);
        }
        return this.getGemText4ValueForAngular__CachedResult.get([line]);
    }

    public getGemText4ValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(line,
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([line]), () => this.getGemText4ValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([line]), () => this.getGemText4ValueForAngular__update(line))
        )).then(__v => this.getGemText4ValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getGemText4ValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText4Value(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getParameterLines(__regObsToDomainObj, __regObsToStateVar)));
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

    public getParameterColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getParameterColumnHeightForAngular__CachedResult: string = undefined;
    public getParameterColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterColumnHeightForAngular__CachedResult === undefined) {
            this.getParameterColumnHeightForAngular__CachedResult = null;
            this.getParameterColumnHeightForAngular__update();
        }
        return this.getParameterColumnHeightForAngular__CachedResult;
    }

    public getParameterColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getParameterColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getParameterColumnHeightForAngular__update' + this.computeHash([]), () => this.getParameterColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterColumnHeightForAngular__update' + this.computeHash([]), () => this.getParameterColumnHeightForAngular__update())
        )).then(__v => this.getParameterColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultsTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Results";
        return val_$;
    }

    private getResultsTitleValueForAngular__CachedResult: string = undefined;
    public getResultsTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsTitleValueForAngular__CachedResult === undefined) {
            this.getResultsTitleValueForAngular__CachedResult = null;
            this.getResultsTitleValueForAngular__update();
        }
        return this.getResultsTitleValueForAngular__CachedResult;
    }

    public getResultsTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getResultsTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getResultsTitleValueForAngular__update' + this.computeHash([]), () => this.getResultsTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsTitleValueForAngular__update' + this.computeHash([]), () => this.getResultsTitleValueForAngular__update())
        )).then(__v => this.getResultsTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultsTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultsTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getResultLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText6Value(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getGemText6ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText6ValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText6ValueForAngular__CachedResult.get([line]) === undefined) {
            this.getGemText6ValueForAngular__CachedResult.set([line], null);
            this.getGemText6ValueForAngular__update(line);
        }
        return this.getGemText6ValueForAngular__CachedResult.get([line]);
    }

    public getGemText6ValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getGemText6ValueForAngular(line,
            this.createDomainObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([line]), () => this.getGemText6ValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([line]), () => this.getGemText6ValueForAngular__update(line))
        )).then(__v => this.getGemText6ValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getGemText6ValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText6Value(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getResultLines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt5IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getResultColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getResultColumnHeightForAngular__CachedResult: string = undefined;
    public getResultColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultColumnHeightForAngular__CachedResult === undefined) {
            this.getResultColumnHeightForAngular__CachedResult = null;
            this.getResultColumnHeightForAngular__update();
        }
        return this.getResultColumnHeightForAngular__CachedResult;
    }

    public getResultColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getResultColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getResultColumnHeightForAngular__update' + this.computeHash([]), () => this.getResultColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultColumnHeightForAngular__update' + this.computeHash([]), () => this.getResultColumnHeightForAngular__update())
        )).then(__v => this.getResultColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machines";
        return val_$;
    }

    private getMachinesTitleValueForAngular__CachedResult: string = undefined;
    public getMachinesTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesTitleValueForAngular__CachedResult === undefined) {
            this.getMachinesTitleValueForAngular__CachedResult = null;
            this.getMachinesTitleValueForAngular__update();
        }
        return this.getMachinesTitleValueForAngular__CachedResult;
    }

    public getMachinesTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMachinesTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMachinesTitleValueForAngular__update' + this.computeHash([]), () => this.getMachinesTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesTitleValueForAngular__update' + this.computeHash([]), () => this.getMachinesTitleValueForAngular__update())
        )).then(__v => this.getMachinesTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineLines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText8Value(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getGemText8ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText8ValueForAngular__ChangeDetection(line: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText8ValueForAngular__CachedResult.get([line]) === undefined) {
            this.getGemText8ValueForAngular__CachedResult.set([line], null);
            this.getGemText8ValueForAngular__update(line);
        }
        return this.getGemText8ValueForAngular__CachedResult.get([line]);
    }

    public getGemText8ValueForAngular__update(line: string): void {
        
        Promise.resolve(this.getGemText8ValueForAngular(line,
            this.createDomainObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([line]), () => this.getGemText8ValueForAngular__update(line)),
            this.createStateVarObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([line]), () => this.getGemText8ValueForAngular__update(line))
        )).then(__v => this.getGemText8ValueForAngular__CachedResult.set([line], __v === undefined ? null : __v));
    }

    /*private*/ getGemText8ValueForAngular(line: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText8Value(line, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineLines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt7IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt7IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt7IterableForAngular__CachedResult === undefined) {
            this.getIt7IterableForAngular__CachedResult = null;
            this.getIt7IterableForAngular__update();
        }
        return this.getIt7IterableForAngular__CachedResult;
    }

    public getIt7IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt7IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update())
        )).then(__v => this.getIt7IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt7IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt7Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineColumnHeightForAngular__CachedResult: string = undefined;
    public getMachineColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineColumnHeightForAngular__CachedResult === undefined) {
            this.getMachineColumnHeightForAngular__CachedResult = null;
            this.getMachineColumnHeightForAngular__update();
        }
        return this.getMachineColumnHeightForAngular__CachedResult;
    }

    public getMachineColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineColumnHeightForAngular__update' + this.computeHash([]), () => this.getMachineColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineColumnHeightForAngular__update' + this.computeHash([]), () => this.getMachineColumnHeightForAngular__update())
        )).then(__v => this.getMachineColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoteText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNoteTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getNoteText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNoteTextValueForAngular__CachedResult: string = undefined;
    public getNoteTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoteTextValueForAngular__CachedResult === undefined) {
            this.getNoteTextValueForAngular__CachedResult = null;
            this.getNoteTextValueForAngular__update();
        }
        return this.getNoteTextValueForAngular__CachedResult;
    }

    public getNoteTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNoteTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNoteTextValueForAngular__update' + this.computeHash([]), () => this.getNoteTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoteTextValueForAngular__update' + this.computeHash([]), () => this.getNoteTextValueForAngular__update())
        )).then(__v => this.getNoteTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoteTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoteTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartsTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Charts";
        return val_$;
    }

    private getChartsTitleValueForAngular__CachedResult: string = undefined;
    public getChartsTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartsTitleValueForAngular__CachedResult === undefined) {
            this.getChartsTitleValueForAngular__CachedResult = null;
            this.getChartsTitleValueForAngular__update();
        }
        return this.getChartsTitleValueForAngular__CachedResult;
    }

    public getChartsTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getChartsTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getChartsTitleValueForAngular__update' + this.computeHash([]), () => this.getChartsTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartsTitleValueForAngular__update' + this.computeHash([]), () => this.getChartsTitleValueForAngular__update())
        )).then(__v => this.getChartsTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartsTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartsTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public computeOverheatingData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return null;
    }

    public getOverheatingChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = this.computeOverheatingData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOverheatingChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getOverheatingChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingChartDataForAngular__CachedResult === undefined) {
            this.getOverheatingChartDataForAngular__CachedResult = null;
            this.getOverheatingChartDataForAngular__update();
        }
        return this.getOverheatingChartDataForAngular__CachedResult;
    }

    public getOverheatingChartDataForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingChartDataForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingChartDataForAngular__update' + this.computeHash([]), () => this.getOverheatingChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingChartDataForAngular__update' + this.computeHash([]), () => this.getOverheatingChartDataForAngular__update())
        )).then(__v => this.getOverheatingChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.getOverheatingChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatingCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Overheating events per machine";
        return val_$;
    }

    private getOverheatingCardTitleForAngular__CachedResult: string = undefined;
    public getOverheatingCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingCardTitleForAngular__CachedResult === undefined) {
            this.getOverheatingCardTitleForAngular__CachedResult = null;
            this.getOverheatingCardTitleForAngular__update();
        }
        return this.getOverheatingCardTitleForAngular__CachedResult;
    }

    public getOverheatingCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingCardTitleForAngular__update' + this.computeHash([]), () => this.getOverheatingCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingCardTitleForAngular__update' + this.computeHash([]), () => this.getOverheatingCardTitleForAngular__update())
        )).then(__v => this.getOverheatingCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatingCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public computePackagesPerHourData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return null;
    }

    public getPackagesChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = this.computePackagesPerHourData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPackagesChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getPackagesChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesChartDataForAngular__CachedResult === undefined) {
            this.getPackagesChartDataForAngular__CachedResult = null;
            this.getPackagesChartDataForAngular__update();
        }
        return this.getPackagesChartDataForAngular__CachedResult;
    }

    public getPackagesChartDataForAngular__update(): void {
        
        Promise.resolve(this.getPackagesChartDataForAngular(
            this.createDomainObserverRegisterFunction('getPackagesChartDataForAngular__update' + this.computeHash([]), () => this.getPackagesChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesChartDataForAngular__update' + this.computeHash([]), () => this.getPackagesChartDataForAngular__update())
        )).then(__v => this.getPackagesChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackagesChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.getPackagesChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackagesCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages per simulated hour";
        return val_$;
    }

    private getPackagesCardTitleForAngular__CachedResult: string = undefined;
    public getPackagesCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesCardTitleForAngular__CachedResult === undefined) {
            this.getPackagesCardTitleForAngular__CachedResult = null;
            this.getPackagesCardTitleForAngular__update();
        }
        return this.getPackagesCardTitleForAngular__CachedResult;
    }

    public getPackagesCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getPackagesCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getPackagesCardTitleForAngular__update' + this.computeHash([]), () => this.getPackagesCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesCardTitleForAngular__update' + this.computeHash([]), () => this.getPackagesCardTitleForAngular__update())
        )).then(__v => this.getPackagesCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackagesCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackagesCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public computeThroughputData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return null;
    }

    public getThroughputChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = this.computeThroughputData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getThroughputChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputChartDataForAngular__CachedResult === undefined) {
            this.getThroughputChartDataForAngular__CachedResult = null;
            this.getThroughputChartDataForAngular__update();
        }
        return this.getThroughputChartDataForAngular__CachedResult;
    }

    public getThroughputChartDataForAngular__update(): void {
        
        Promise.resolve(this.getThroughputChartDataForAngular(
            this.createDomainObserverRegisterFunction('getThroughputChartDataForAngular__update' + this.computeHash([]), () => this.getThroughputChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputChartDataForAngular__update' + this.computeHash([]), () => this.getThroughputChartDataForAngular__update())
        )).then(__v => this.getThroughputChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.getThroughputChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Estimated against real throughput (packages/h)";
        return val_$;
    }

    private getThroughputCardTitleForAngular__CachedResult: string = undefined;
    public getThroughputCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputCardTitleForAngular__CachedResult === undefined) {
            this.getThroughputCardTitleForAngular__CachedResult = null;
            this.getThroughputCardTitleForAngular__update();
        }
        return this.getThroughputCardTitleForAngular__CachedResult;
    }

    public getThroughputCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getThroughputCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getThroughputCardTitleForAngular__update' + this.computeHash([]), () => this.getThroughputCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputCardTitleForAngular__update' + this.computeHash([]), () => this.getThroughputCardTitleForAngular__update())
        )).then(__v => this.getThroughputCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public computeTimePerPackageData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return null;
    }

    public getTimeChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = this.computeTimePerPackageData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimeChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getTimeChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeChartDataForAngular__CachedResult === undefined) {
            this.getTimeChartDataForAngular__CachedResult = null;
            this.getTimeChartDataForAngular__update();
        }
        return this.getTimeChartDataForAngular__CachedResult;
    }

    public getTimeChartDataForAngular__update(): void {
        
        Promise.resolve(this.getTimeChartDataForAngular(
            this.createDomainObserverRegisterFunction('getTimeChartDataForAngular__update' + this.computeHash([]), () => this.getTimeChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeChartDataForAngular__update' + this.computeHash([]), () => this.getTimeChartDataForAngular__update())
        )).then(__v => this.getTimeChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.getTimeChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Estimated against real time per package (min)";
        return val_$;
    }

    private getTimeCardTitleForAngular__CachedResult: string = undefined;
    public getTimeCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeCardTitleForAngular__CachedResult === undefined) {
            this.getTimeCardTitleForAngular__CachedResult = null;
            this.getTimeCardTitleForAngular__update();
        }
        return this.getTimeCardTitleForAngular__CachedResult;
    }

    public getTimeCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getTimeCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getTimeCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getTimeCardTitleForAngular__update())
        )).then(__v => this.getTimeCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public computeMachineEnergyData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return null;
    }

    public getMachineEnergyChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = this.computeMachineEnergyData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineEnergyChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getMachineEnergyChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEnergyChartDataForAngular__CachedResult === undefined) {
            this.getMachineEnergyChartDataForAngular__CachedResult = null;
            this.getMachineEnergyChartDataForAngular__update();
        }
        return this.getMachineEnergyChartDataForAngular__CachedResult;
    }

    public getMachineEnergyChartDataForAngular__update(): void {
        
        Promise.resolve(this.getMachineEnergyChartDataForAngular(
            this.createDomainObserverRegisterFunction('getMachineEnergyChartDataForAngular__update' + this.computeHash([]), () => this.getMachineEnergyChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEnergyChartDataForAngular__update' + this.computeHash([]), () => this.getMachineEnergyChartDataForAngular__update())
        )).then(__v => this.getMachineEnergyChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEnergyChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemBarChartData {
        return this.getMachineEnergyChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineEnergyCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy per machine (Wh)";
        return val_$;
    }

    private getMachineEnergyCardTitleForAngular__CachedResult: string = undefined;
    public getMachineEnergyCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEnergyCardTitleForAngular__CachedResult === undefined) {
            this.getMachineEnergyCardTitleForAngular__CachedResult = null;
            this.getMachineEnergyCardTitleForAngular__update();
        }
        return this.getMachineEnergyCardTitleForAngular__CachedResult;
    }

    public getMachineEnergyCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getMachineEnergyCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getMachineEnergyCardTitleForAngular__update' + this.computeHash([]), () => this.getMachineEnergyCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEnergyCardTitleForAngular__update' + this.computeHash([]), () => this.getMachineEnergyCardTitleForAngular__update())
        )).then(__v => this.getMachineEnergyCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEnergyCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEnergyCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyChartTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public computeEnergyData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemLineChartData {
        return null;
    }

    public getEnergyChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemLineChartData {
        if (false){
            return null;
        }
        const val_$: GemLineChartData = this.computeEnergyData(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyChartDataForAngular__CachedResult: GemLineChartData = undefined;
    public getEnergyChartDataForAngular__ChangeDetection(): GemLineChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyChartDataForAngular__CachedResult === undefined) {
            this.getEnergyChartDataForAngular__CachedResult = null;
            this.getEnergyChartDataForAngular__update();
        }
        return this.getEnergyChartDataForAngular__CachedResult;
    }

    public getEnergyChartDataForAngular__update(): void {
        
        Promise.resolve(this.getEnergyChartDataForAngular(
            this.createDomainObserverRegisterFunction('getEnergyChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyChartDataForAngular__update())
        )).then(__v => this.getEnergyChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GemLineChartData {
        return this.getEnergyChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEnergyChartTitle(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyCardTitleForAngular__CachedResult: string = undefined;
    public getEnergyCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyCardTitleForAngular__CachedResult === undefined) {
            this.getEnergyCardTitleForAngular__CachedResult = null;
            this.getEnergyCardTitleForAngular__update();
        }
        return this.getEnergyCardTitleForAngular__CachedResult;
    }

    public getEnergyCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getEnergyCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getEnergyCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyCardTitleForAngular__update())
        )).then(__v => this.getEnergyCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getChartRowWrapForAngular__CachedResult: string = undefined;
    public getChartRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartRowWrapForAngular__CachedResult === undefined) {
            this.getChartRowWrapForAngular__CachedResult = null;
            this.getChartRowWrapForAngular__update();
        }
        return this.getChartRowWrapForAngular__CachedResult;
    }

    public getChartRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getChartRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getChartRowWrapForAngular__update' + this.computeHash([]), () => this.getChartRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartRowWrapForAngular__update' + this.computeHash([]), () => this.getChartRowWrapForAngular__update())
        )).then(__v => this.getChartRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChartRowHeightForAngular__CachedResult: string = undefined;
    public getChartRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartRowHeightForAngular__CachedResult === undefined) {
            this.getChartRowHeightForAngular__CachedResult = null;
            this.getChartRowHeightForAngular__update();
        }
        return this.getChartRowHeightForAngular__CachedResult;
    }

    public getChartRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getChartRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getChartRowHeightForAngular__update' + this.computeHash([]), () => this.getChartRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartRowHeightForAngular__update' + this.computeHash([]), () => this.getChartRowHeightForAngular__update())
        )).then(__v => this.getChartRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTableTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy per machine";
        return val_$;
    }

    private getTableTitleValueForAngular__CachedResult: string = undefined;
    public getTableTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTableTitleValueForAngular__CachedResult === undefined) {
            this.getTableTitleValueForAngular__CachedResult = null;
            this.getTableTitleValueForAngular__update();
        }
        return this.getTableTitleValueForAngular__CachedResult;
    }

    public getTableTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTableTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTableTitleValueForAngular__update' + this.computeHash([]), () => this.getTableTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTableTitleValueForAngular__update' + this.computeHash([]), () => this.getTableTitleValueForAngular__update())
        )).then(__v => this.getTableTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTableTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTableTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getTableHeaderCells(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText10Value(head: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = head;
        return val_$;
    }

    private getGemText10ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText10ValueForAngular__ChangeDetection(head: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText10ValueForAngular__CachedResult.get([head]) === undefined) {
            this.getGemText10ValueForAngular__CachedResult.set([head], null);
            this.getGemText10ValueForAngular__update(head);
        }
        return this.getGemText10ValueForAngular__CachedResult.get([head]);
    }

    public getGemText10ValueForAngular__update(head: string): void {
        
        Promise.resolve(this.getGemText10ValueForAngular(head,
            this.createDomainObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([head]), () => this.getGemText10ValueForAngular__update(head)),
            this.createStateVarObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([head]), () => this.getGemText10ValueForAngular__update(head))
        )).then(__v => this.getGemText10ValueForAngular__CachedResult.set([head], __v === undefined ? null : __v));
    }

    /*private*/ getGemText10ValueForAngular(head: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText10Value(head, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt9Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTableHeaderCells(__regObsToDomainObj, __regObsToStateVar)));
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

    public getTableHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTableHeaderRowHeightForAngular__CachedResult: string = undefined;
    public getTableHeaderRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTableHeaderRowHeightForAngular__CachedResult === undefined) {
            this.getTableHeaderRowHeightForAngular__CachedResult = null;
            this.getTableHeaderRowHeightForAngular__update();
        }
        return this.getTableHeaderRowHeightForAngular__CachedResult;
    }

    public getTableHeaderRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getTableHeaderRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getTableHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getTableHeaderRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTableHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getTableHeaderRowHeightForAngular__update())
        )).then(__v => this.getTableHeaderRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTableHeaderRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTableHeaderRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTableMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return null;
    }

    public async getTableCell(val_$_$0: string, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCellMachineValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTableCell(machine, 0, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellMachineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellMachineValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellMachineValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCellMachineValueForAngular__CachedResult.set([machine], null);
            this.getCellMachineValueForAngular__update(machine);
        }
        return this.getCellMachineValueForAngular__CachedResult.get([machine]);
    }

    public getCellMachineValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCellMachineValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellMachineValueForAngular__update' + this.computeHash([machine]), () => this.getCellMachineValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellMachineValueForAngular__update' + this.computeHash([machine]), () => this.getCellMachineValueForAngular__update(machine))
        )).then(__v => this.getCellMachineValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCellMachineValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellMachineValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellEnergyValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTableCell(machine, 1, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellEnergyValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellEnergyValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellEnergyValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCellEnergyValueForAngular__CachedResult.set([machine], null);
            this.getCellEnergyValueForAngular__update(machine);
        }
        return this.getCellEnergyValueForAngular__CachedResult.get([machine]);
    }

    public getCellEnergyValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCellEnergyValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellEnergyValueForAngular__update' + this.computeHash([machine]), () => this.getCellEnergyValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellEnergyValueForAngular__update' + this.computeHash([machine]), () => this.getCellEnergyValueForAngular__update(machine))
        )).then(__v => this.getCellEnergyValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCellEnergyValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellEnergyValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellShareValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTableCell(machine, 2, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellShareValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellShareValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellShareValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCellShareValueForAngular__CachedResult.set([machine], null);
            this.getCellShareValueForAngular__update(machine);
        }
        return this.getCellShareValueForAngular__CachedResult.get([machine]);
    }

    public getCellShareValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCellShareValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellShareValueForAngular__update' + this.computeHash([machine]), () => this.getCellShareValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellShareValueForAngular__update' + this.computeHash([machine]), () => this.getCellShareValueForAngular__update(machine))
        )).then(__v => this.getCellShareValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCellShareValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellShareValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellPerPackageValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTableCell(machine, 3, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellPerPackageValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellPerPackageValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellPerPackageValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCellPerPackageValueForAngular__CachedResult.set([machine], null);
            this.getCellPerPackageValueForAngular__update(machine);
        }
        return this.getCellPerPackageValueForAngular__CachedResult.get([machine]);
    }

    public getCellPerPackageValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCellPerPackageValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellPerPackageValueForAngular__update' + this.computeHash([machine]), () => this.getCellPerPackageValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellPerPackageValueForAngular__update' + this.computeHash([machine]), () => this.getCellPerPackageValueForAngular__update(machine))
        )).then(__v => this.getCellPerPackageValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCellPerPackageValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellPerPackageValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellEventsValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getTableCell(machine, 4, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellEventsValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellEventsValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellEventsValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getCellEventsValueForAngular__CachedResult.set([machine], null);
            this.getCellEventsValueForAngular__update(machine);
        }
        return this.getCellEventsValueForAngular__CachedResult.get([machine]);
    }

    public getCellEventsValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getCellEventsValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellEventsValueForAngular__update' + this.computeHash([machine]), () => this.getCellEventsValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellEventsValueForAngular__update' + this.computeHash([machine]), () => this.getCellEventsValueForAngular__update(machine))
        )).then(__v => this.getCellEventsValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getCellEventsValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellEventsValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getTableRowHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTableRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getTableRowHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTableRowHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getTableRowHeightForAngular__CachedResult.set([machine], null);
            this.getTableRowHeightForAngular__update(machine);
        }
        return this.getTableRowHeightForAngular__CachedResult.get([machine]);
    }

    public getTableRowHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getTableRowHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getTableRowHeightForAngular__update' + this.computeHash([machine]), () => this.getTableRowHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getTableRowHeightForAngular__update' + this.computeHash([machine]), () => this.getTableRowHeightForAngular__update(machine))
        )).then(__v => this.getTableRowHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getTableRowHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTableRowHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt11Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getTableMachines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt11IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt11IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt11IterableForAngular__CachedResult === undefined) {
            this.getIt11IterableForAngular__CachedResult = null;
            this.getIt11IterableForAngular__update();
        }
        return this.getIt11IterableForAngular__CachedResult;
    }

    public getIt11IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt11IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt11IterableForAngular__update' + this.computeHash([]), () => this.getIt11IterableForAngular__update())
        )).then(__v => this.getIt11IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt11IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt11Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getTableColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTableColumnHeightForAngular__CachedResult: string = undefined;
    public getTableColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTableColumnHeightForAngular__CachedResult === undefined) {
            this.getTableColumnHeightForAngular__CachedResult = null;
            this.getTableColumnHeightForAngular__update();
        }
        return this.getTableColumnHeightForAngular__CachedResult;
    }

    public getTableColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getTableColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getTableColumnHeightForAngular__update' + this.computeHash([]), () => this.getTableColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTableColumnHeightForAngular__update' + this.computeHash([]), () => this.getTableColumnHeightForAngular__update())
        )).then(__v => this.getTableColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTableColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTableColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMostOverheatingText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMostTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getMostOverheatingText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMostTextValueForAngular__CachedResult: string = undefined;
    public getMostTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMostTextValueForAngular__CachedResult === undefined) {
            this.getMostTextValueForAngular__CachedResult = null;
            this.getMostTextValueForAngular__update();
        }
        return this.getMostTextValueForAngular__CachedResult;
    }

    public getMostTextValueForAngular__update(): void {
        
        Promise.resolve(this.getMostTextValueForAngular(
            this.createDomainObserverRegisterFunction('getMostTextValueForAngular__update' + this.computeHash([]), () => this.getMostTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMostTextValueForAngular__update' + this.computeHash([]), () => this.getMostTextValueForAngular__update())
        )).then(__v => this.getMostTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMostTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMostTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggest parameters";
        return val_$;
    }

    private getSuggestTitleValueForAngular__CachedResult: string = undefined;
    public getSuggestTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestTitleValueForAngular__CachedResult === undefined) {
            this.getSuggestTitleValueForAngular__CachedResult = null;
            this.getSuggestTitleValueForAngular__update();
        }
        return this.getSuggestTitleValueForAngular__CachedResult;
    }

    public getSuggestTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestTitleValueForAngular__update' + this.computeHash([]), () => this.getSuggestTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestTitleValueForAngular__update' + this.computeHash([]), () => this.getSuggestTitleValueForAngular__update())
        )).then(__v => this.getSuggestTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep g fixed";
        return val_$;
    }

    private getKeepGInputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepGInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGInputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepGInputLabelTextForAngular__CachedResult = null;
            this.getKeepGInputLabelTextForAngular__update();
        }
        return this.getKeepGInputLabelTextForAngular__CachedResult;
    }

    public getKeepGInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepGInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepGInputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepGInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGInputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepGInputLabelTextForAngular__update())
        )).then(__v => this.getKeepGInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGInputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepG(__regObsToDomainObj, __regObsToStateVar), "_keepG");
        return val_$;
    }

    private getKeepGInputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepGInputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGInputCheckedForAngular__CachedResult === undefined) {
            this.getKeepGInputCheckedForAngular__CachedResult = null;
            this.getKeepGInputCheckedForAngular__update();
        }
        return this.getKeepGInputCheckedForAngular__CachedResult;
    }

    public getKeepGInputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepGInputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepGInputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepGInputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGInputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepGInputCheckedForAngular__update())
        )).then(__v => this.getKeepGInputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGInputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepGInputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepGInputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepGInputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepGInputChecked(conv_val_$);
        this.setKeepG(val_$);
    }

    public getKeepSortingLine01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of SortingLine01 fixed";
        return val_$;
    }

    private getKeepSortingLine01InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01InputLabelTextForAngular__CachedResult = null;
            this.getKeepSortingLine01InputLabelTextForAngular__update();
        }
        return this.getKeepSortingLine01InputLabelTextForAngular__CachedResult;
    }

    public getKeepSortingLine01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01InputLabelTextForAngular__update())
        )).then(__v => this.getKeepSortingLine01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_keepSortingLine01");
        return val_$;
    }

    private getKeepSortingLine01InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepSortingLine01InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01InputCheckedForAngular__CachedResult = null;
            this.getKeepSortingLine01InputCheckedForAngular__update();
        }
        return this.getKeepSortingLine01InputCheckedForAngular__CachedResult;
    }

    public getKeepSortingLine01InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01InputCheckedForAngular__update())
        )).then(__v => this.getKeepSortingLine01InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepSortingLine01InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepSortingLine01InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepSortingLine01InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepSortingLine01InputChecked(conv_val_$);
        this.setKeepSortingLine01(val_$);
    }

    public getKeepVacuumGripper02InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper02 fixed";
        return val_$;
    }

    private getKeepVacuumGripper02InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02InputLabelTextForAngular__CachedResult = null;
            this.getKeepVacuumGripper02InputLabelTextForAngular__update();
        }
        return this.getKeepVacuumGripper02InputLabelTextForAngular__CachedResult;
    }

    public getKeepVacuumGripper02InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02InputLabelTextForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_keepVacuumGripper02");
        return val_$;
    }

    private getKeepVacuumGripper02InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepVacuumGripper02InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02InputCheckedForAngular__CachedResult = null;
            this.getKeepVacuumGripper02InputCheckedForAngular__update();
        }
        return this.getKeepVacuumGripper02InputCheckedForAngular__CachedResult;
    }

    public getKeepVacuumGripper02InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02InputCheckedForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepVacuumGripper02InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepVacuumGripper02InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepVacuumGripper02InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepVacuumGripper02InputChecked(conv_val_$);
        this.setKeepVacuumGripper02(val_$);
    }

    public getKeepConveyorBelt01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of ConveyorBelt01 fixed";
        return val_$;
    }

    private getKeepConveyorBelt01InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01InputLabelTextForAngular__CachedResult = null;
            this.getKeepConveyorBelt01InputLabelTextForAngular__update();
        }
        return this.getKeepConveyorBelt01InputLabelTextForAngular__CachedResult;
    }

    public getKeepConveyorBelt01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01InputLabelTextForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_keepConveyorBelt01");
        return val_$;
    }

    private getKeepConveyorBelt01InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepConveyorBelt01InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01InputCheckedForAngular__CachedResult = null;
            this.getKeepConveyorBelt01InputCheckedForAngular__update();
        }
        return this.getKeepConveyorBelt01InputCheckedForAngular__CachedResult;
    }

    public getKeepConveyorBelt01InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01InputCheckedForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepConveyorBelt01InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepConveyorBelt01InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepConveyorBelt01InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepConveyorBelt01InputChecked(conv_val_$);
        this.setKeepConveyorBelt01(val_$);
    }

    public getKeepVacuumGripper01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper01 fixed";
        return val_$;
    }

    private getKeepVacuumGripper01InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01InputLabelTextForAngular__CachedResult = null;
            this.getKeepVacuumGripper01InputLabelTextForAngular__update();
        }
        return this.getKeepVacuumGripper01InputLabelTextForAngular__CachedResult;
    }

    public getKeepVacuumGripper01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01InputLabelTextForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_keepVacuumGripper01");
        return val_$;
    }

    private getKeepVacuumGripper01InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepVacuumGripper01InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01InputCheckedForAngular__CachedResult = null;
            this.getKeepVacuumGripper01InputCheckedForAngular__update();
        }
        return this.getKeepVacuumGripper01InputCheckedForAngular__CachedResult;
    }

    public getKeepVacuumGripper01InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01InputCheckedForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepVacuumGripper01InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepVacuumGripper01InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepVacuumGripper01InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepVacuumGripper01InputChecked(conv_val_$);
        this.setKeepVacuumGripper01(val_$);
    }

    public getKeepMultiProcessing01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of MultiProcessing01 fixed";
        return val_$;
    }

    private getKeepMultiProcessing01InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01InputLabelTextForAngular__CachedResult = null;
            this.getKeepMultiProcessing01InputLabelTextForAngular__update();
        }
        return this.getKeepMultiProcessing01InputLabelTextForAngular__CachedResult;
    }

    public getKeepMultiProcessing01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01InputLabelTextForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_keepMultiProcessing01");
        return val_$;
    }

    private getKeepMultiProcessing01InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepMultiProcessing01InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01InputCheckedForAngular__CachedResult = null;
            this.getKeepMultiProcessing01InputCheckedForAngular__update();
        }
        return this.getKeepMultiProcessing01InputCheckedForAngular__CachedResult;
    }

    public getKeepMultiProcessing01InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01InputCheckedForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepMultiProcessing01InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepMultiProcessing01InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepMultiProcessing01InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepMultiProcessing01InputChecked(conv_val_$);
        this.setKeepMultiProcessing01(val_$);
    }

    public getKeepHighBay01InputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of HighBay01 fixed";
        return val_$;
    }

    private getKeepHighBay01InputLabelTextForAngular__CachedResult: string = undefined;
    public getKeepHighBay01InputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01InputLabelTextForAngular__CachedResult === undefined) {
            this.getKeepHighBay01InputLabelTextForAngular__CachedResult = null;
            this.getKeepHighBay01InputLabelTextForAngular__update();
        }
        return this.getKeepHighBay01InputLabelTextForAngular__CachedResult;
    }

    public getKeepHighBay01InputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01InputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01InputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01InputLabelTextForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01InputLabelTextForAngular__update())
        )).then(__v => this.getKeepHighBay01InputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01InputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01InputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01InputChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepHighBay01(__regObsToDomainObj, __regObsToStateVar), "_keepHighBay01");
        return val_$;
    }

    private getKeepHighBay01InputCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepHighBay01InputCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01InputCheckedForAngular__CachedResult === undefined) {
            this.getKeepHighBay01InputCheckedForAngular__CachedResult = null;
            this.getKeepHighBay01InputCheckedForAngular__update();
        }
        return this.getKeepHighBay01InputCheckedForAngular__CachedResult;
    }

    public getKeepHighBay01InputCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01InputCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01InputCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01InputCheckedForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01InputCheckedForAngular__update())
        )).then(__v => this.getKeepHighBay01InputCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01InputCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepHighBay01InputChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepHighBay01InputChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepHighBay01InputChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepHighBay01InputChecked(conv_val_$);
        this.setKeepHighBay01(val_$);
    }

    public getKeepColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepColumnHeightForAngular__CachedResult: string = undefined;
    public getKeepColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepColumnHeightForAngular__CachedResult === undefined) {
            this.getKeepColumnHeightForAngular__CachedResult = null;
            this.getKeepColumnHeightForAngular__update();
        }
        return this.getKeepColumnHeightForAngular__CachedResult;
    }

    public getKeepColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepColumnHeightForAngular__update' + this.computeHash([]), () => this.getKeepColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepColumnHeightForAngular__update' + this.computeHash([]), () => this.getKeepColumnHeightForAngular__update())
        )).then(__v => this.getKeepColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async requestSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getSuggestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggest parameters";
        return val_$;
    }

    private getSuggestButtonLabelForAngular__CachedResult: string = undefined;
    public getSuggestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestButtonLabelForAngular__CachedResult === undefined) {
            this.getSuggestButtonLabelForAngular__CachedResult = null;
            this.getSuggestButtonLabelForAngular__update();
        }
        return this.getSuggestButtonLabelForAngular__CachedResult;
    }

    public getSuggestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getSuggestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getSuggestButtonLabelForAngular__update' + this.computeHash([]), () => this.getSuggestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestButtonLabelForAngular__update' + this.computeHash([]), () => this.getSuggestButtonLabelForAngular__update())
        )).then(__v => this.getSuggestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async suggestButtonLeftClick(event_$: void) {
        if (await this.requestSuggestions() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.requestSuggestions()));
        }
    }

    public getSuggestStatusText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSuggestStatusTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSuggestStatusText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSuggestStatusTextValueForAngular__CachedResult: string = undefined;
    public getSuggestStatusTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestStatusTextValueForAngular__CachedResult === undefined) {
            this.getSuggestStatusTextValueForAngular__CachedResult = null;
            this.getSuggestStatusTextValueForAngular__update();
        }
        return this.getSuggestStatusTextValueForAngular__CachedResult;
    }

    public getSuggestStatusTextValueForAngular__update(): void {
        
        Promise.resolve(this.getSuggestStatusTextValueForAngular(
            this.createDomainObserverRegisterFunction('getSuggestStatusTextValueForAngular__update' + this.computeHash([]), () => this.getSuggestStatusTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestStatusTextValueForAngular__update' + this.computeHash([]), () => this.getSuggestStatusTextValueForAngular__update())
        )).then(__v => this.getSuggestStatusTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestStatusTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestStatusTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasSuggestions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async chooseGoal0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalButton0Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Most packages per hour";
        return val_$;
    }

    private getGoalButton0LabelForAngular__CachedResult: string = undefined;
    public getGoalButton0LabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalButton0LabelForAngular__CachedResult === undefined) {
            this.getGoalButton0LabelForAngular__CachedResult = null;
            this.getGoalButton0LabelForAngular__update();
        }
        return this.getGoalButton0LabelForAngular__CachedResult;
    }

    public getGoalButton0LabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalButton0LabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalButton0LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton0LabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalButton0LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton0LabelForAngular__update())
        )).then(__v => this.getGoalButton0LabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalButton0LabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalButton0Label(__regObsToDomainObj, __regObsToStateVar);
    }

    public async goalButton0LeftClick(event_$: void) {
        if (await this.chooseGoal0() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.chooseGoal0()));
        }
    }

    public async chooseGoal1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalButton1Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per hour";
        return val_$;
    }

    private getGoalButton1LabelForAngular__CachedResult: string = undefined;
    public getGoalButton1LabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalButton1LabelForAngular__CachedResult === undefined) {
            this.getGoalButton1LabelForAngular__CachedResult = null;
            this.getGoalButton1LabelForAngular__update();
        }
        return this.getGoalButton1LabelForAngular__CachedResult;
    }

    public getGoalButton1LabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalButton1LabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalButton1LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton1LabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalButton1LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton1LabelForAngular__update())
        )).then(__v => this.getGoalButton1LabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalButton1LabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalButton1Label(__regObsToDomainObj, __regObsToStateVar);
    }

    public async goalButton1LeftClick(event_$: void) {
        if (await this.chooseGoal1() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.chooseGoal1()));
        }
    }

    public async chooseGoal2(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalButton2Label(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per package";
        return val_$;
    }

    private getGoalButton2LabelForAngular__CachedResult: string = undefined;
    public getGoalButton2LabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalButton2LabelForAngular__CachedResult === undefined) {
            this.getGoalButton2LabelForAngular__CachedResult = null;
            this.getGoalButton2LabelForAngular__update();
        }
        return this.getGoalButton2LabelForAngular__CachedResult;
    }

    public getGoalButton2LabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalButton2LabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalButton2LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton2LabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalButton2LabelForAngular__update' + this.computeHash([]), () => this.getGoalButton2LabelForAngular__update())
        )).then(__v => this.getGoalButton2LabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalButton2LabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalButton2Label(__regObsToDomainObj, __regObsToStateVar);
    }

    public async goalButton2LeftClick(event_$: void) {
        if (await this.chooseGoal2() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.chooseGoal2()));
        }
    }

    public getGoalRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getGoalRowHeightForAngular__CachedResult: string = undefined;
    public getGoalRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalRowHeightForAngular__CachedResult === undefined) {
            this.getGoalRowHeightForAngular__CachedResult = null;
            this.getGoalRowHeightForAngular__update();
        }
        return this.getGoalRowHeightForAngular__CachedResult;
    }

    public getGoalRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getGoalRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getGoalRowHeightForAngular__update' + this.computeHash([]), () => this.getGoalRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalRowHeightForAngular__update' + this.computeHash([]), () => this.getGoalRowHeightForAngular__update())
        )).then(__v => this.getGoalRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoalRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getGoalRowWrapForAngular__CachedResult: string = undefined;
    public getGoalRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalRowWrapForAngular__CachedResult === undefined) {
            this.getGoalRowWrapForAngular__CachedResult = null;
            this.getGoalRowWrapForAngular__update();
        }
        return this.getGoalRowWrapForAngular__CachedResult;
    }

    public getGoalRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getGoalRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getGoalRowWrapForAngular__update' + this.computeHash([]), () => this.getGoalRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalRowWrapForAngular__update' + this.computeHash([]), () => this.getGoalRowWrapForAngular__update())
        )).then(__v => this.getGoalRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoalText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getGoalTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getGoalText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGoalTextValueForAngular__CachedResult: string = undefined;
    public getGoalTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalTextValueForAngular__CachedResult === undefined) {
            this.getGoalTextValueForAngular__CachedResult = null;
            this.getGoalTextValueForAngular__update();
        }
        return this.getGoalTextValueForAngular__CachedResult;
    }

    public getGoalTextValueForAngular__update(): void {
        
        Promise.resolve(this.getGoalTextValueForAngular(
            this.createDomainObserverRegisterFunction('getGoalTextValueForAngular__update' + this.computeHash([]), () => this.getGoalTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalTextValueForAngular__update' + this.computeHash([]), () => this.getGoalTextValueForAngular__update())
        )).then(__v => this.getGoalTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSuggestionHeadCells(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText14Value(head: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = head;
        return val_$;
    }

    private getGemText14ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText14ValueForAngular__ChangeDetection(head: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText14ValueForAngular__CachedResult.get([head]) === undefined) {
            this.getGemText14ValueForAngular__CachedResult.set([head], null);
            this.getGemText14ValueForAngular__update(head);
        }
        return this.getGemText14ValueForAngular__CachedResult.get([head]);
    }

    public getGemText14ValueForAngular__update(head: string): void {
        
        Promise.resolve(this.getGemText14ValueForAngular(head,
            this.createDomainObserverRegisterFunction('getGemText14ValueForAngular__update' + this.computeHash([head]), () => this.getGemText14ValueForAngular__update(head)),
            this.createStateVarObserverRegisterFunction('getGemText14ValueForAngular__update' + this.computeHash([head]), () => this.getGemText14ValueForAngular__update(head))
        )).then(__v => this.getGemText14ValueForAngular__CachedResult.set([head], __v === undefined ? null : __v));
    }

    /*private*/ getGemText14ValueForAngular(head: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText14Value(head, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt13Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSuggestionHeadCells(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt13IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt13IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt13IterableForAngular__CachedResult === undefined) {
            this.getIt13IterableForAngular__CachedResult = null;
            this.getIt13IterableForAngular__update();
        }
        return this.getIt13IterableForAngular__CachedResult;
    }

    public getIt13IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt13IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt13IterableForAngular__update' + this.computeHash([]), () => this.getIt13IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt13IterableForAngular__update' + this.computeHash([]), () => this.getIt13IterableForAngular__update())
        )).then(__v => this.getIt13IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt13IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt13Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSuggestHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestHeaderRowHeightForAngular__CachedResult: string = undefined;
    public getSuggestHeaderRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestHeaderRowHeightForAngular__CachedResult === undefined) {
            this.getSuggestHeaderRowHeightForAngular__CachedResult = null;
            this.getSuggestHeaderRowHeightForAngular__update();
        }
        return this.getSuggestHeaderRowHeightForAngular__CachedResult;
    }

    public getSuggestHeaderRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestHeaderRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getSuggestHeaderRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getSuggestHeaderRowHeightForAngular__update())
        )).then(__v => this.getSuggestHeaderRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestHeaderRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestHeaderRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSuggestionParameters(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public async getSuggestionCell(val_$_$0: string, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCellParameterValue(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSuggestionCell(parameter, 0, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellParameterValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellParameterValueForAngular__ChangeDetection(parameter: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellParameterValueForAngular__CachedResult.get([parameter]) === undefined) {
            this.getCellParameterValueForAngular__CachedResult.set([parameter], null);
            this.getCellParameterValueForAngular__update(parameter);
        }
        return this.getCellParameterValueForAngular__CachedResult.get([parameter]);
    }

    public getCellParameterValueForAngular__update(parameter: string): void {
        
        Promise.resolve(this.getCellParameterValueForAngular(parameter,
            this.createDomainObserverRegisterFunction('getCellParameterValueForAngular__update' + this.computeHash([parameter]), () => this.getCellParameterValueForAngular__update(parameter)),
            this.createStateVarObserverRegisterFunction('getCellParameterValueForAngular__update' + this.computeHash([parameter]), () => this.getCellParameterValueForAngular__update(parameter))
        )).then(__v => this.getCellParameterValueForAngular__CachedResult.set([parameter], __v === undefined ? null : __v));
    }

    /*private*/ async getCellParameterValueForAngular(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellParameterValue(parameter, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellCurrentValue(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSuggestionCell(parameter, 1, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellCurrentValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellCurrentValueForAngular__ChangeDetection(parameter: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellCurrentValueForAngular__CachedResult.get([parameter]) === undefined) {
            this.getCellCurrentValueForAngular__CachedResult.set([parameter], null);
            this.getCellCurrentValueForAngular__update(parameter);
        }
        return this.getCellCurrentValueForAngular__CachedResult.get([parameter]);
    }

    public getCellCurrentValueForAngular__update(parameter: string): void {
        
        Promise.resolve(this.getCellCurrentValueForAngular(parameter,
            this.createDomainObserverRegisterFunction('getCellCurrentValueForAngular__update' + this.computeHash([parameter]), () => this.getCellCurrentValueForAngular__update(parameter)),
            this.createStateVarObserverRegisterFunction('getCellCurrentValueForAngular__update' + this.computeHash([parameter]), () => this.getCellCurrentValueForAngular__update(parameter))
        )).then(__v => this.getCellCurrentValueForAngular__CachedResult.set([parameter], __v === undefined ? null : __v));
    }

    /*private*/ async getCellCurrentValueForAngular(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellCurrentValue(parameter, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getCellSuggestedValue(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSuggestionCell(parameter, 2, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellSuggestedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellSuggestedValueForAngular__ChangeDetection(parameter: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellSuggestedValueForAngular__CachedResult.get([parameter]) === undefined) {
            this.getCellSuggestedValueForAngular__CachedResult.set([parameter], null);
            this.getCellSuggestedValueForAngular__update(parameter);
        }
        return this.getCellSuggestedValueForAngular__CachedResult.get([parameter]);
    }

    public getCellSuggestedValueForAngular__update(parameter: string): void {
        
        Promise.resolve(this.getCellSuggestedValueForAngular(parameter,
            this.createDomainObserverRegisterFunction('getCellSuggestedValueForAngular__update' + this.computeHash([parameter]), () => this.getCellSuggestedValueForAngular__update(parameter)),
            this.createStateVarObserverRegisterFunction('getCellSuggestedValueForAngular__update' + this.computeHash([parameter]), () => this.getCellSuggestedValueForAngular__update(parameter))
        )).then(__v => this.getCellSuggestedValueForAngular__CachedResult.set([parameter], __v === undefined ? null : __v));
    }

    /*private*/ async getCellSuggestedValueForAngular(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellSuggestedValue(parameter, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestRowHeight(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSuggestRowHeightForAngular__ChangeDetection(parameter: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestRowHeightForAngular__CachedResult.get([parameter]) === undefined) {
            this.getSuggestRowHeightForAngular__CachedResult.set([parameter], null);
            this.getSuggestRowHeightForAngular__update(parameter);
        }
        return this.getSuggestRowHeightForAngular__CachedResult.get([parameter]);
    }

    public getSuggestRowHeightForAngular__update(parameter: string): void {
        
        Promise.resolve(this.getSuggestRowHeightForAngular(parameter,
            this.createDomainObserverRegisterFunction('getSuggestRowHeightForAngular__update' + this.computeHash([parameter]), () => this.getSuggestRowHeightForAngular__update(parameter)),
            this.createStateVarObserverRegisterFunction('getSuggestRowHeightForAngular__update' + this.computeHash([parameter]), () => this.getSuggestRowHeightForAngular__update(parameter))
        )).then(__v => this.getSuggestRowHeightForAngular__CachedResult.set([parameter], __v === undefined ? null : __v));
    }

    /*private*/ getSuggestRowHeightForAngular(parameter: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestRowHeight(parameter, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt15Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSuggestionParameters(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt15IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt15IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt15IterableForAngular__CachedResult === undefined) {
            this.getIt15IterableForAngular__CachedResult = null;
            this.getIt15IterableForAngular__update();
        }
        return this.getIt15IterableForAngular__CachedResult;
    }

    public getIt15IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt15IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt15IterableForAngular__update' + this.computeHash([]), () => this.getIt15IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt15IterableForAngular__update' + this.computeHash([]), () => this.getIt15IterableForAngular__update())
        )).then(__v => this.getIt15IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt15IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt15Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSuggestColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestColumnHeightForAngular__CachedResult: string = undefined;
    public getSuggestColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestColumnHeightForAngular__CachedResult === undefined) {
            this.getSuggestColumnHeightForAngular__CachedResult = null;
            this.getSuggestColumnHeightForAngular__update();
        }
        return this.getSuggestColumnHeightForAngular__CachedResult;
    }

    public getSuggestColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestColumnHeightForAngular__update' + this.computeHash([]), () => this.getSuggestColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestColumnHeightForAngular__update' + this.computeHash([]), () => this.getSuggestColumnHeightForAngular__update())
        )).then(__v => this.getSuggestColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async useValues(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getUseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Use these values";
        return val_$;
    }

    private getUseButtonLabelForAngular__CachedResult: string = undefined;
    public getUseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUseButtonLabelForAngular__CachedResult === undefined) {
            this.getUseButtonLabelForAngular__CachedResult = null;
            this.getUseButtonLabelForAngular__update();
        }
        return this.getUseButtonLabelForAngular__CachedResult;
    }

    public getUseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getUseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getUseButtonLabelForAngular__update' + this.computeHash([]), () => this.getUseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUseButtonLabelForAngular__update' + this.computeHash([]), () => this.getUseButtonLabelForAngular__update())
        )).then(__v => this.getUseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async useButtonLeftClick(event_$: void) {
        if (await this.useValues() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.useValues()));
        }
    }

    public getGuard12Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasSuggestions(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard12ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard12ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard12ConditionForAngular__CachedResult === undefined) {
            this.getGuard12ConditionForAngular__CachedResult = null;
            this.getGuard12ConditionForAngular__update();
        }
        return this.getGuard12ConditionForAngular__CachedResult;
    }

    public getGuard12ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard12ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard12ConditionForAngular__update' + this.computeHash([]), () => this.getGuard12ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard12ConditionForAngular__update' + this.computeHash([]), () => this.getGuard12ConditionForAngular__update())
        )).then(__v => this.getGuard12ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard12ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard12Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestAreaHeightForAngular__CachedResult: string = undefined;
    public getSuggestAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestAreaHeightForAngular__CachedResult === undefined) {
            this.getSuggestAreaHeightForAngular__CachedResult = null;
            this.getSuggestAreaHeightForAngular__update();
        }
        return this.getSuggestAreaHeightForAngular__CachedResult;
    }

    public getSuggestAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestAreaHeightForAngular__update' + this.computeHash([]), () => this.getSuggestAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestAreaHeightForAngular__update' + this.computeHash([]), () => this.getSuggestAreaHeightForAngular__update())
        )).then(__v => this.getSuggestAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFoundAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFoundAreaHeightForAngular__CachedResult: string = undefined;
    public getFoundAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFoundAreaHeightForAngular__CachedResult === undefined) {
            this.getFoundAreaHeightForAngular__CachedResult = null;
            this.getFoundAreaHeightForAngular__update();
        }
        return this.getFoundAreaHeightForAngular__CachedResult;
    }

    public getFoundAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getFoundAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getFoundAreaHeightForAngular__update' + this.computeHash([]), () => this.getFoundAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFoundAreaHeightForAngular__update' + this.computeHash([]), () => this.getFoundAreaHeightForAngular__update())
        )).then(__v => this.getFoundAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFoundAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFoundAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNotFoundTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run not found";
        return val_$;
    }

    private getNotFoundTextValueForAngular__CachedResult: string = undefined;
    public getNotFoundTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNotFoundTextValueForAngular__CachedResult === undefined) {
            this.getNotFoundTextValueForAngular__CachedResult = null;
            this.getNotFoundTextValueForAngular__update();
        }
        return this.getNotFoundTextValueForAngular__CachedResult;
    }

    public getNotFoundTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNotFoundTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNotFoundTextValueForAngular__update' + this.computeHash([]), () => this.getNotFoundTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNotFoundTextValueForAngular__update' + this.computeHash([]), () => this.getNotFoundTextValueForAngular__update())
        )).then(__v => this.getNotFoundTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNotFoundTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNotFoundTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunFound(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getViewColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getViewColumnHeightForAngular__CachedResult: string = undefined;
    public getViewColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewColumnHeightForAngular__CachedResult === undefined) {
            this.getViewColumnHeightForAngular__CachedResult = null;
            this.getViewColumnHeightForAngular__update();
        }
        return this.getViewColumnHeightForAngular__CachedResult;
    }

    public getViewColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getViewColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getViewColumnHeightForAngular__update' + this.computeHash([]), () => this.getViewColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewColumnHeightForAngular__update' + this.computeHash([]), () => this.getViewColumnHeightForAngular__update())
        )).then(__v => this.getViewColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getParameterLines()));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getResultLines()));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachineLines()));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt9Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTableHeaderCells()));
            for(let index = 0; index < array.length; index++) {
                let head = array[index];
                {
                }
            }
        }
    }

    async initIt11Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getTableMachines()));
            for(let index = 0; index < array.length; index++) {
                let machine = array[index];
                {
                }
            }
        }
    }

    async initIt13Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSuggestionHeadCells()));
            for(let index = 0; index < array.length; index++) {
                let head = array[index];
                {
                }
            }
        }
    }

    async initIt15Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSuggestionParameters()));
            for(let index = 0; index < array.length; index++) {
                let parameter = array[index];
                {
                }
            }
        }
    }

    async initSuggestionState() {
        if (!this._suggestionStateSetExternally){
            this.setSuggestionState("");
        }
        await this.initIt3Iterable();
        await this.initIt5Iterable();
        await this.initIt7Iterable();
        await this.initIt9Iterable();
        await this.initIt11Iterable();
        await this.initIt13Iterable();
        await this.initIt15Iterable();
    }

    async initKeepHighBay01() {
        if (!this._keepHighBay01SetExternally){
            this.setKeepHighBay01(false);
        }
        await this.initSuggestionState();
    }

    async initKeepMultiProcessing01() {
        if (!this._keepMultiProcessing01SetExternally){
            this.setKeepMultiProcessing01(false);
        }
        await this.initKeepHighBay01();
    }

    async initKeepVacuumGripper01() {
        if (!this._keepVacuumGripper01SetExternally){
            this.setKeepVacuumGripper01(false);
        }
        await this.initKeepMultiProcessing01();
    }

    async initKeepConveyorBelt01() {
        if (!this._keepConveyorBelt01SetExternally){
            this.setKeepConveyorBelt01(false);
        }
        await this.initKeepVacuumGripper01();
    }

    async initKeepVacuumGripper02() {
        if (!this._keepVacuumGripper02SetExternally){
            this.setKeepVacuumGripper02(false);
        }
        await this.initKeepConveyorBelt01();
    }

    async initKeepSortingLine01() {
        if (!this._keepSortingLine01SetExternally){
            this.setKeepSortingLine01(false);
        }
        await this.initKeepVacuumGripper02();
    }

    async initKeepG() {
        if (!this._keepGSetExternally){
            this.setKeepG(false);
        }
        await this.initKeepSortingLine01();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_RunView_run_RoutingId != null){
                this.setRunInternal((await FtdtManager.getSimulationRunSure(this.gui_RunView_run_RoutingId)));
            } else {
                this.setRunInternal((await FtdtManager.simulationRunBuilder()));
            }
        }
        await this.initKeepG();
    }

    async initOptimizationService() {
        if (!this._optimizationServiceSetExternally){
            this.setOptimizationServiceInternal((await FtdtManager.getOptimizationService()));
        }
        await this.initRun();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initOptimizationService();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public async destroy() {
    }
}
RunViewTOP["__class"] = "gui.RunViewTOP";



