/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { OptimizationRequest } from 'ftdt/OptimizationRequest';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { OptimizationRequest_subscribeManagerEvents } from 'ftdt/commands/OptimizationRequest_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { GemBarChartData } from '@umlp/charts';
import { GemLineChartData } from '@umlp/charts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunViewTOP extends EmptyFtdtObserver {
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

    /*private*/ _run: SimulationRun;

    _runSetExternally: boolean;

    public gui_RunView_run_RoutingId: number;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _optimizationRequests: Array<OptimizationRequest>;

    _optimizationRequestsSetExternally: boolean;

    /*private*/ _keepG: boolean;

    _keepGSetExternally: boolean;

    /*private*/ _keepMSortingLine01: boolean;

    _keepMSortingLine01SetExternally: boolean;

    /*private*/ _keepMVacuumGripper02: boolean;

    _keepMVacuumGripper02SetExternally: boolean;

    /*private*/ _keepMConveyorBelt01: boolean;

    _keepMConveyorBelt01SetExternally: boolean;

    /*private*/ _keepMVacuumGripper01: boolean;

    _keepMVacuumGripper01SetExternally: boolean;

    /*private*/ _keepMMultiProcessing01: boolean;

    _keepMMultiProcessing01SetExternally: boolean;

    /*private*/ _keepMHighBay01: boolean;

    _keepMHighBay01SetExternally: boolean;

    /*private*/ _selectedGoal: string;

    _selectedGoalSetExternally: boolean;

    gemTableHeader7Cols_0: Array<string>;

    gemTableHeader16Cols_1: Array<string>;

    public constructor() {
        super();
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_RunView_run_RoutingId === undefined) { this.gui_RunView_run_RoutingId = null; }
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._optimizationRequests === undefined) { this._optimizationRequests = null; }
        this._optimizationRequestsSetExternally = false;
        if (this._keepG === undefined) { this._keepG = null; }
        this._keepGSetExternally = false;
        if (this._keepMSortingLine01 === undefined) { this._keepMSortingLine01 = null; }
        this._keepMSortingLine01SetExternally = false;
        if (this._keepMVacuumGripper02 === undefined) { this._keepMVacuumGripper02 = null; }
        this._keepMVacuumGripper02SetExternally = false;
        if (this._keepMConveyorBelt01 === undefined) { this._keepMConveyorBelt01 = null; }
        this._keepMConveyorBelt01SetExternally = false;
        if (this._keepMVacuumGripper01 === undefined) { this._keepMVacuumGripper01 = null; }
        this._keepMVacuumGripper01SetExternally = false;
        if (this._keepMMultiProcessing01 === undefined) { this._keepMMultiProcessing01 = null; }
        this._keepMMultiProcessing01SetExternally = false;
        if (this._keepMHighBay01 === undefined) { this._keepMHighBay01 = null; }
        this._keepMHighBay01SetExternally = false;
        if (this._selectedGoal === undefined) { this._selectedGoal = null; }
        this._selectedGoalSetExternally = false;
        if (this.gemTableHeader7Cols_0 === undefined) { this.gemTableHeader7Cols_0 = null; }
        if (this.gemTableHeader16Cols_1 === undefined) { this.gemTableHeader16Cols_1 = null; }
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

    public getOptimizationRequests(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<OptimizationRequest> {
        return this._optimizationRequests;
    }

    private getOptimizationRequestsForAngular__CachedResult: Array<OptimizationRequest> = undefined;
    public getOptimizationRequestsForAngular__ChangeDetection(): Array<OptimizationRequest> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOptimizationRequestsForAngular__CachedResult === undefined) {
            this.getOptimizationRequestsForAngular__CachedResult = null;
            this.getOptimizationRequestsForAngular__update();
        }
        return this.getOptimizationRequestsForAngular__CachedResult;
    }

    public getOptimizationRequestsForAngular__update(): void {
        
        Promise.resolve(this.getOptimizationRequestsForAngular(
            this.createDomainObserverRegisterFunction('getOptimizationRequestsForAngular__update' + this.computeHash([]), () => this.getOptimizationRequestsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOptimizationRequestsForAngular__update' + this.computeHash([]), () => this.getOptimizationRequestsForAngular__update())
        )).then(__v => this.getOptimizationRequestsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOptimizationRequestsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<OptimizationRequest>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getOptimizationRequests(__regObsToDomainObj, __regObsToStateVar)), "_optimizationRequests"))));
    }

    public notifyOptimizationRequestsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_optimizationRequests", "gui.RunView" + this.uniqueIdentifier);
        this.getOptimizationRequestsForAngular__update();
    }

    public setOptimizationRequests(val: Array<OptimizationRequest>) {
        this._optimizationRequestsSetExternally = true;
        this._optimizationRequests = val;
        this.notifyOptimizationRequestsObservers();
    }

    setOptimizationRequestsInternal(val: Array<OptimizationRequest>) {
        this._optimizationRequests = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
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

    public isKeepMSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMSortingLine01;
    }

    private isKeepMSortingLine01ForAngular__CachedResult: boolean = undefined;
    public isKeepMSortingLine01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMSortingLine01ForAngular__CachedResult === undefined) {
            this.isKeepMSortingLine01ForAngular__CachedResult = null;
            this.isKeepMSortingLine01ForAngular__update();
        }
        return this.isKeepMSortingLine01ForAngular__CachedResult;
    }

    public isKeepMSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMSortingLine01ForAngular__update' + this.computeHash([]), () => this.isKeepMSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMSortingLine01ForAngular__update' + this.computeHash([]), () => this.isKeepMSortingLine01ForAngular__update())
        )).then(__v => this.isKeepMSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_keepMSortingLine01");
    }

    public notifyKeepMSortingLine01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMSortingLine01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMSortingLine01ForAngular__update();
    }

    public setKeepMSortingLine01(val: boolean) {
        this._keepMSortingLine01SetExternally = true;
        this._keepMSortingLine01 = val;
        this.notifyKeepMSortingLine01Observers();
    }

    setKeepMSortingLine01Internal(val: boolean) {
        this._keepMSortingLine01 = val;
    }

    public isKeepMVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMVacuumGripper02;
    }

    private isKeepMVacuumGripper02ForAngular__CachedResult: boolean = undefined;
    public isKeepMVacuumGripper02ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMVacuumGripper02ForAngular__CachedResult === undefined) {
            this.isKeepMVacuumGripper02ForAngular__CachedResult = null;
            this.isKeepMVacuumGripper02ForAngular__update();
        }
        return this.isKeepMVacuumGripper02ForAngular__CachedResult;
    }

    public isKeepMVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isKeepMVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isKeepMVacuumGripper02ForAngular__update())
        )).then(__v => this.isKeepMVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_keepMVacuumGripper02");
    }

    public notifyKeepMVacuumGripper02Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMVacuumGripper02", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMVacuumGripper02ForAngular__update();
    }

    public setKeepMVacuumGripper02(val: boolean) {
        this._keepMVacuumGripper02SetExternally = true;
        this._keepMVacuumGripper02 = val;
        this.notifyKeepMVacuumGripper02Observers();
    }

    setKeepMVacuumGripper02Internal(val: boolean) {
        this._keepMVacuumGripper02 = val;
    }

    public isKeepMConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMConveyorBelt01;
    }

    private isKeepMConveyorBelt01ForAngular__CachedResult: boolean = undefined;
    public isKeepMConveyorBelt01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMConveyorBelt01ForAngular__CachedResult === undefined) {
            this.isKeepMConveyorBelt01ForAngular__CachedResult = null;
            this.isKeepMConveyorBelt01ForAngular__update();
        }
        return this.isKeepMConveyorBelt01ForAngular__CachedResult;
    }

    public isKeepMConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isKeepMConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isKeepMConveyorBelt01ForAngular__update())
        )).then(__v => this.isKeepMConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_keepMConveyorBelt01");
    }

    public notifyKeepMConveyorBelt01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMConveyorBelt01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMConveyorBelt01ForAngular__update();
    }

    public setKeepMConveyorBelt01(val: boolean) {
        this._keepMConveyorBelt01SetExternally = true;
        this._keepMConveyorBelt01 = val;
        this.notifyKeepMConveyorBelt01Observers();
    }

    setKeepMConveyorBelt01Internal(val: boolean) {
        this._keepMConveyorBelt01 = val;
    }

    public isKeepMVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMVacuumGripper01;
    }

    private isKeepMVacuumGripper01ForAngular__CachedResult: boolean = undefined;
    public isKeepMVacuumGripper01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMVacuumGripper01ForAngular__CachedResult === undefined) {
            this.isKeepMVacuumGripper01ForAngular__CachedResult = null;
            this.isKeepMVacuumGripper01ForAngular__update();
        }
        return this.isKeepMVacuumGripper01ForAngular__CachedResult;
    }

    public isKeepMVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isKeepMVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isKeepMVacuumGripper01ForAngular__update())
        )).then(__v => this.isKeepMVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_keepMVacuumGripper01");
    }

    public notifyKeepMVacuumGripper01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMVacuumGripper01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMVacuumGripper01ForAngular__update();
    }

    public setKeepMVacuumGripper01(val: boolean) {
        this._keepMVacuumGripper01SetExternally = true;
        this._keepMVacuumGripper01 = val;
        this.notifyKeepMVacuumGripper01Observers();
    }

    setKeepMVacuumGripper01Internal(val: boolean) {
        this._keepMVacuumGripper01 = val;
    }

    public isKeepMMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMMultiProcessing01;
    }

    private isKeepMMultiProcessing01ForAngular__CachedResult: boolean = undefined;
    public isKeepMMultiProcessing01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMMultiProcessing01ForAngular__CachedResult === undefined) {
            this.isKeepMMultiProcessing01ForAngular__CachedResult = null;
            this.isKeepMMultiProcessing01ForAngular__update();
        }
        return this.isKeepMMultiProcessing01ForAngular__CachedResult;
    }

    public isKeepMMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isKeepMMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isKeepMMultiProcessing01ForAngular__update())
        )).then(__v => this.isKeepMMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_keepMMultiProcessing01");
    }

    public notifyKeepMMultiProcessing01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMMultiProcessing01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMMultiProcessing01ForAngular__update();
    }

    public setKeepMMultiProcessing01(val: boolean) {
        this._keepMMultiProcessing01SetExternally = true;
        this._keepMMultiProcessing01 = val;
        this.notifyKeepMMultiProcessing01Observers();
    }

    setKeepMMultiProcessing01Internal(val: boolean) {
        this._keepMMultiProcessing01 = val;
    }

    public isKeepMHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._keepMHighBay01;
    }

    private isKeepMHighBay01ForAngular__CachedResult: boolean = undefined;
    public isKeepMHighBay01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isKeepMHighBay01ForAngular__CachedResult === undefined) {
            this.isKeepMHighBay01ForAngular__CachedResult = null;
            this.isKeepMHighBay01ForAngular__update();
        }
        return this.isKeepMHighBay01ForAngular__CachedResult;
    }

    public isKeepMHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.isKeepMHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('isKeepMHighBay01ForAngular__update' + this.computeHash([]), () => this.isKeepMHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isKeepMHighBay01ForAngular__update' + this.computeHash([]), () => this.isKeepMHighBay01ForAngular__update())
        )).then(__v => this.isKeepMHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isKeepMHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isKeepMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_keepMHighBay01");
    }

    public notifyKeepMHighBay01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_keepMHighBay01", "gui.RunView" + this.uniqueIdentifier);
        this.isKeepMHighBay01ForAngular__update();
    }

    public setKeepMHighBay01(val: boolean) {
        this._keepMHighBay01SetExternally = true;
        this._keepMHighBay01 = val;
        this.notifyKeepMHighBay01Observers();
    }

    setKeepMHighBay01Internal(val: boolean) {
        this._keepMHighBay01 = val;
    }

    public getSelectedGoal(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedGoal;
    }

    private getSelectedGoalForAngular__CachedResult: string = undefined;
    public getSelectedGoalForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedGoalForAngular__CachedResult === undefined) {
            this.getSelectedGoalForAngular__CachedResult = null;
            this.getSelectedGoalForAngular__update();
        }
        return this.getSelectedGoalForAngular__CachedResult;
    }

    public getSelectedGoalForAngular__update(): void {
        
        Promise.resolve(this.getSelectedGoalForAngular(
            this.createDomainObserverRegisterFunction('getSelectedGoalForAngular__update' + this.computeHash([]), () => this.getSelectedGoalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedGoalForAngular__update' + this.computeHash([]), () => this.getSelectedGoalForAngular__update())
        )).then(__v => this.getSelectedGoalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedGoalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedGoal(__regObsToDomainObj, __regObsToStateVar), "_selectedGoal");
    }

    public notifySelectedGoalObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedGoal", "gui.RunView" + this.uniqueIdentifier);
        this.getSelectedGoalForAngular__update();
    }

    public setSelectedGoal(val: string) {
        this._selectedGoalSetExternally = true;
        this._selectedGoal = val;
        this.notifySelectedGoalObservers();
    }

    setSelectedGoalInternal(val: string) {
        this._selectedGoal = val;
    }

    public viewTitleInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getViewTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.viewTitleInfo(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getViewTitleValueForAngular__CachedResult: string = undefined;
    public getViewTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewTitleValueForAngular__CachedResult === undefined) {
            this.getViewTitleValueForAngular__CachedResult = null;
            this.getViewTitleValueForAngular__update();
        }
        return this.getViewTitleValueForAngular__CachedResult;
    }

    public getViewTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getViewTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getViewTitleValueForAngular__update' + this.computeHash([]), () => this.getViewTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewTitleValueForAngular__update' + this.computeHash([]), () => this.getViewTitleValueForAngular__update())
        )).then(__v => this.getViewTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunMissing(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getNotFoundValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Run not found";
        return val_$;
    }

    private getNotFoundValueForAngular__CachedResult: string = undefined;
    public getNotFoundValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNotFoundValueForAngular__CachedResult === undefined) {
            this.getNotFoundValueForAngular__CachedResult = null;
            this.getNotFoundValueForAngular__update();
        }
        return this.getNotFoundValueForAngular__CachedResult;
    }

    public getNotFoundValueForAngular__update(): void {
        
        Promise.resolve(this.getNotFoundValueForAngular(
            this.createDomainObserverRegisterFunction('getNotFoundValueForAngular__update' + this.computeHash([]), () => this.getNotFoundValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNotFoundValueForAngular__update' + this.computeHash([]), () => this.getNotFoundValueForAngular__update())
        )).then(__v => this.getNotFoundValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNotFoundValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNotFoundValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunMissing(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    public getNotFoundColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNotFoundColumnHeightForAngular__CachedResult: string = undefined;
    public getNotFoundColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNotFoundColumnHeightForAngular__CachedResult === undefined) {
            this.getNotFoundColumnHeightForAngular__CachedResult = null;
            this.getNotFoundColumnHeightForAngular__update();
        }
        return this.getNotFoundColumnHeightForAngular__CachedResult;
    }

    public getNotFoundColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getNotFoundColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getNotFoundColumnHeightForAngular__update' + this.computeHash([]), () => this.getNotFoundColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNotFoundColumnHeightForAngular__update' + this.computeHash([]), () => this.getNotFoundColumnHeightForAngular__update())
        )).then(__v => this.getNotFoundColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNotFoundColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNotFoundColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunPresent(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public runningInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunningNoteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.runningInfo(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunningNoteValueForAngular__CachedResult: string = undefined;
    public getRunningNoteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNoteValueForAngular__CachedResult === undefined) {
            this.getRunningNoteValueForAngular__CachedResult = null;
            this.getRunningNoteValueForAngular__update();
        }
        return this.getRunningNoteValueForAngular__CachedResult;
    }

    public getRunningNoteValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningNoteValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningNoteValueForAngular__update' + this.computeHash([]), () => this.getRunningNoteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNoteValueForAngular__update' + this.computeHash([]), () => this.getRunningNoteValueForAngular__update())
        )).then(__v => this.getRunningNoteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNoteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNoteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getParameterTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Parameters";
        return val_$;
    }

    private getParameterTitleValueForAngular__CachedResult: string = undefined;
    public getParameterTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterTitleValueForAngular__CachedResult === undefined) {
            this.getParameterTitleValueForAngular__CachedResult = null;
            this.getParameterTitleValueForAngular__update();
        }
        return this.getParameterTitleValueForAngular__CachedResult;
    }

    public getParameterTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getParameterTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getParameterTitleValueForAngular__update' + this.computeHash([]), () => this.getParameterTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterTitleValueForAngular__update' + this.computeHash([]), () => this.getParameterTitleValueForAngular__update())
        )).then(__v => this.getParameterTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async parameterRows(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getParameterLineValue(parameterRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = parameterRow;
        return val_$;
    }

    private getParameterLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getParameterLineValueForAngular__ChangeDetection(parameterRow: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterLineValueForAngular__CachedResult.get([parameterRow]) === undefined) {
            this.getParameterLineValueForAngular__CachedResult.set([parameterRow], null);
            this.getParameterLineValueForAngular__update(parameterRow);
        }
        return this.getParameterLineValueForAngular__CachedResult.get([parameterRow]);
    }

    public getParameterLineValueForAngular__update(parameterRow: string): void {
        
        Promise.resolve(this.getParameterLineValueForAngular(parameterRow,
            this.createDomainObserverRegisterFunction('getParameterLineValueForAngular__update' + this.computeHash([parameterRow]), () => this.getParameterLineValueForAngular__update(parameterRow)),
            this.createStateVarObserverRegisterFunction('getParameterLineValueForAngular__update' + this.computeHash([parameterRow]), () => this.getParameterLineValueForAngular__update(parameterRow))
        )).then(__v => this.getParameterLineValueForAngular__CachedResult.set([parameterRow], __v === undefined ? null : __v));
    }

    /*private*/ getParameterLineValueForAngular(parameterRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterLineValue(parameterRow, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.parameterRows(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getParameterListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getParameterListHeightForAngular__CachedResult: string = undefined;
    public getParameterListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterListHeightForAngular__CachedResult === undefined) {
            this.getParameterListHeightForAngular__CachedResult = null;
            this.getParameterListHeightForAngular__update();
        }
        return this.getParameterListHeightForAngular__CachedResult;
    }

    public getParameterListHeightForAngular__update(): void {
        
        Promise.resolve(this.getParameterListHeightForAngular(
            this.createDomainObserverRegisterFunction('getParameterListHeightForAngular__update' + this.computeHash([]), () => this.getParameterListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterListHeightForAngular__update' + this.computeHash([]), () => this.getParameterListHeightForAngular__update())
        )).then(__v => this.getParameterListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Results";
        return val_$;
    }

    private getResultTitleValueForAngular__CachedResult: string = undefined;
    public getResultTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultTitleValueForAngular__CachedResult === undefined) {
            this.getResultTitleValueForAngular__CachedResult = null;
            this.getResultTitleValueForAngular__update();
        }
        return this.getResultTitleValueForAngular__CachedResult;
    }

    public getResultTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getResultTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getResultTitleValueForAngular__update' + this.computeHash([]), () => this.getResultTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultTitleValueForAngular__update' + this.computeHash([]), () => this.getResultTitleValueForAngular__update())
        )).then(__v => this.getResultTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async resultRows(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getResultLineValue(resultRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = resultRow;
        return val_$;
    }

    private getResultLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getResultLineValueForAngular__ChangeDetection(resultRow: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultLineValueForAngular__CachedResult.get([resultRow]) === undefined) {
            this.getResultLineValueForAngular__CachedResult.set([resultRow], null);
            this.getResultLineValueForAngular__update(resultRow);
        }
        return this.getResultLineValueForAngular__CachedResult.get([resultRow]);
    }

    public getResultLineValueForAngular__update(resultRow: string): void {
        
        Promise.resolve(this.getResultLineValueForAngular(resultRow,
            this.createDomainObserverRegisterFunction('getResultLineValueForAngular__update' + this.computeHash([resultRow]), () => this.getResultLineValueForAngular__update(resultRow)),
            this.createStateVarObserverRegisterFunction('getResultLineValueForAngular__update' + this.computeHash([resultRow]), () => this.getResultLineValueForAngular__update(resultRow))
        )).then(__v => this.getResultLineValueForAngular__CachedResult.set([resultRow], __v === undefined ? null : __v));
    }

    /*private*/ getResultLineValueForAngular(resultRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultLineValue(resultRow, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.resultRows(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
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

    public getResultListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getResultListHeightForAngular__CachedResult: string = undefined;
    public getResultListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultListHeightForAngular__CachedResult === undefined) {
            this.getResultListHeightForAngular__CachedResult = null;
            this.getResultListHeightForAngular__update();
        }
        return this.getResultListHeightForAngular__CachedResult;
    }

    public getResultListHeightForAngular__update(): void {
        
        Promise.resolve(this.getResultListHeightForAngular(
            this.createDomainObserverRegisterFunction('getResultListHeightForAngular__update' + this.computeHash([]), () => this.getResultListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultListHeightForAngular__update' + this.computeHash([]), () => this.getResultListHeightForAngular__update())
        )).then(__v => this.getResultListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Results per machine";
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

    public async machineRows(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getMachineLineValue(machineRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machineRow;
        return val_$;
    }

    private getMachineLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineLineValueForAngular__ChangeDetection(machineRow: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineLineValueForAngular__CachedResult.get([machineRow]) === undefined) {
            this.getMachineLineValueForAngular__CachedResult.set([machineRow], null);
            this.getMachineLineValueForAngular__update(machineRow);
        }
        return this.getMachineLineValueForAngular__CachedResult.get([machineRow]);
    }

    public getMachineLineValueForAngular__update(machineRow: string): void {
        
        Promise.resolve(this.getMachineLineValueForAngular(machineRow,
            this.createDomainObserverRegisterFunction('getMachineLineValueForAngular__update' + this.computeHash([machineRow]), () => this.getMachineLineValueForAngular__update(machineRow)),
            this.createStateVarObserverRegisterFunction('getMachineLineValueForAngular__update' + this.computeHash([machineRow]), () => this.getMachineLineValueForAngular__update(machineRow))
        )).then(__v => this.getMachineLineValueForAngular__CachedResult.set([machineRow], __v === undefined ? null : __v));
    }

    /*private*/ getMachineLineValueForAngular(machineRow: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineLineValue(machineRow, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.machineRows(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt6IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt6IterableForAngular__ChangeDetection(): Array<string> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt6Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineListHeightForAngular__CachedResult: string = undefined;
    public getMachineListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineListHeightForAngular__CachedResult === undefined) {
            this.getMachineListHeightForAngular__CachedResult = null;
            this.getMachineListHeightForAngular__update();
        }
        return this.getMachineListHeightForAngular__CachedResult;
    }

    public getMachineListHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineListHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineListHeightForAngular__update' + this.computeHash([]), () => this.getMachineListHeightForAngular__update())
        )).then(__v => this.getMachineListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTableTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy and overheating per machine";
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

    public getGemTableHeader7Cols_0(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.gemTableHeader7Cols_0;
    }

    private getGemTableHeader7Cols_0ForAngular__CachedResult: Array<string> = undefined;
    public getGemTableHeader7Cols_0ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemTableHeader7Cols_0ForAngular__CachedResult === undefined) {
            this.getGemTableHeader7Cols_0ForAngular__CachedResult = null;
            this.getGemTableHeader7Cols_0ForAngular__update();
        }
        return this.getGemTableHeader7Cols_0ForAngular__CachedResult;
    }

    public getGemTableHeader7Cols_0ForAngular__update(): void {
        
        Promise.resolve(this.getGemTableHeader7Cols_0ForAngular(
            this.createDomainObserverRegisterFunction('getGemTableHeader7Cols_0ForAngular__update' + this.computeHash([]), () => this.getGemTableHeader7Cols_0ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemTableHeader7Cols_0ForAngular__update' + this.computeHash([]), () => this.getGemTableHeader7Cols_0ForAngular__update())
        )).then(__v => this.getGemTableHeader7Cols_0ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemTableHeader7Cols_0ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemTableHeader7Cols_0(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemTableHeader7Cols(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getGemTableHeader7Cols_0(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemTableHeader7ColsForAngular__CachedResult: Array<string> = undefined;
    public getGemTableHeader7ColsForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemTableHeader7ColsForAngular__CachedResult === undefined) {
            this.getGemTableHeader7ColsForAngular__CachedResult = null;
            this.getGemTableHeader7ColsForAngular__update();
        }
        return this.getGemTableHeader7ColsForAngular__CachedResult;
    }

    public getGemTableHeader7ColsForAngular__update(): void {
        
        Promise.resolve(this.getGemTableHeader7ColsForAngular(
            this.createDomainObserverRegisterFunction('getGemTableHeader7ColsForAngular__update' + this.computeHash([]), () => this.getGemTableHeader7ColsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemTableHeader7ColsForAngular__update' + this.computeHash([]), () => this.getGemTableHeader7ColsForAngular__update())
        )).then(__v => this.getGemTableHeader7ColsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemTableHeader7ColsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemTableHeader7Cols(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async machineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getGemText10Value(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = tableMachine;
        return val_$;
    }

    private getGemText10ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText10ValueForAngular__ChangeDetection(tableMachine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText10ValueForAngular__CachedResult.get([tableMachine]) === undefined) {
            this.getGemText10ValueForAngular__CachedResult.set([tableMachine], null);
            this.getGemText10ValueForAngular__update(tableMachine);
        }
        return this.getGemText10ValueForAngular__CachedResult.get([tableMachine]);
    }

    public getGemText10ValueForAngular__update(tableMachine: string): void {
        
        Promise.resolve(this.getGemText10ValueForAngular(tableMachine,
            this.createDomainObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText10ValueForAngular__update(tableMachine)),
            this.createStateVarObserverRegisterFunction('getGemText10ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText10ValueForAngular__update(tableMachine))
        )).then(__v => this.getGemText10ValueForAngular__CachedResult.set([tableMachine], __v === undefined ? null : __v));
    }

    /*private*/ getGemText10ValueForAngular(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText10Value(tableMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async tableEnergy(val_$_$0: string, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public async getGemText11Value(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.tableEnergy(tableMachine, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText11ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText11ValueForAngular__ChangeDetection(tableMachine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText11ValueForAngular__CachedResult.get([tableMachine]) === undefined) {
            this.getGemText11ValueForAngular__CachedResult.set([tableMachine], null);
            this.getGemText11ValueForAngular__update(tableMachine);
        }
        return this.getGemText11ValueForAngular__CachedResult.get([tableMachine]);
    }

    public getGemText11ValueForAngular__update(tableMachine: string): void {
        
        Promise.resolve(this.getGemText11ValueForAngular(tableMachine,
            this.createDomainObserverRegisterFunction('getGemText11ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText11ValueForAngular__update(tableMachine)),
            this.createStateVarObserverRegisterFunction('getGemText11ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText11ValueForAngular__update(tableMachine))
        )).then(__v => this.getGemText11ValueForAngular__CachedResult.set([tableMachine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText11ValueForAngular(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText11Value(tableMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async tableShare(val_$_$0: string, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public async getGemText12Value(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.tableShare(tableMachine, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText12ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText12ValueForAngular__ChangeDetection(tableMachine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText12ValueForAngular__CachedResult.get([tableMachine]) === undefined) {
            this.getGemText12ValueForAngular__CachedResult.set([tableMachine], null);
            this.getGemText12ValueForAngular__update(tableMachine);
        }
        return this.getGemText12ValueForAngular__CachedResult.get([tableMachine]);
    }

    public getGemText12ValueForAngular__update(tableMachine: string): void {
        
        Promise.resolve(this.getGemText12ValueForAngular(tableMachine,
            this.createDomainObserverRegisterFunction('getGemText12ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText12ValueForAngular__update(tableMachine)),
            this.createStateVarObserverRegisterFunction('getGemText12ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText12ValueForAngular__update(tableMachine))
        )).then(__v => this.getGemText12ValueForAngular__CachedResult.set([tableMachine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText12ValueForAngular(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText12Value(tableMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async tablePerPackage(val_$_$0: string, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public async getGemText13Value(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.tablePerPackage(tableMachine, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText13ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText13ValueForAngular__ChangeDetection(tableMachine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText13ValueForAngular__CachedResult.get([tableMachine]) === undefined) {
            this.getGemText13ValueForAngular__CachedResult.set([tableMachine], null);
            this.getGemText13ValueForAngular__update(tableMachine);
        }
        return this.getGemText13ValueForAngular__CachedResult.get([tableMachine]);
    }

    public getGemText13ValueForAngular__update(tableMachine: string): void {
        
        Promise.resolve(this.getGemText13ValueForAngular(tableMachine,
            this.createDomainObserverRegisterFunction('getGemText13ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText13ValueForAngular__update(tableMachine)),
            this.createStateVarObserverRegisterFunction('getGemText13ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText13ValueForAngular__update(tableMachine))
        )).then(__v => this.getGemText13ValueForAngular__CachedResult.set([tableMachine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText13ValueForAngular(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText13Value(tableMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async tableEvents(val_$_$0: string, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public async getGemText14Value(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.tableEvents(tableMachine, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText14ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText14ValueForAngular__ChangeDetection(tableMachine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText14ValueForAngular__CachedResult.get([tableMachine]) === undefined) {
            this.getGemText14ValueForAngular__CachedResult.set([tableMachine], null);
            this.getGemText14ValueForAngular__update(tableMachine);
        }
        return this.getGemText14ValueForAngular__CachedResult.get([tableMachine]);
    }

    public getGemText14ValueForAngular__update(tableMachine: string): void {
        
        Promise.resolve(this.getGemText14ValueForAngular(tableMachine,
            this.createDomainObserverRegisterFunction('getGemText14ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText14ValueForAngular__update(tableMachine)),
            this.createStateVarObserverRegisterFunction('getGemText14ValueForAngular__update' + this.computeHash([tableMachine]), () => this.getGemText14ValueForAngular__update(tableMachine))
        )).then(__v => this.getGemText14ValueForAngular__CachedResult.set([tableMachine], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText14ValueForAngular(tableMachine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText14Value(tableMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt8Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.machineNames(__regObsToDomainObj, __regObsToStateVar)));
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

    public getMachineTableLayout(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fixed";
        return val_$;
    }

    private getMachineTableLayoutForAngular__CachedResult: string = undefined;
    public getMachineTableLayoutForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineTableLayoutForAngular__CachedResult === undefined) {
            this.getMachineTableLayoutForAngular__CachedResult = null;
            this.getMachineTableLayoutForAngular__update();
        }
        return this.getMachineTableLayoutForAngular__CachedResult;
    }

    public getMachineTableLayoutForAngular__update(): void {
        
        Promise.resolve(this.getMachineTableLayoutForAngular(
            this.createDomainObserverRegisterFunction('getMachineTableLayoutForAngular__update' + this.computeHash([]), () => this.getMachineTableLayoutForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineTableLayoutForAngular__update' + this.computeHash([]), () => this.getMachineTableLayoutForAngular__update())
        )).then(__v => this.getMachineTableLayoutForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineTableLayoutForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineTableLayout(__regObsToDomainObj, __regObsToStateVar);
    }

    public async mostOverheatingInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMostOverheatingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.mostOverheatingInfo(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMostOverheatingValueForAngular__CachedResult: string = undefined;
    public getMostOverheatingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMostOverheatingValueForAngular__CachedResult === undefined) {
            this.getMostOverheatingValueForAngular__CachedResult = null;
            this.getMostOverheatingValueForAngular__update();
        }
        return this.getMostOverheatingValueForAngular__CachedResult;
    }

    public getMostOverheatingValueForAngular__update(): void {
        
        Promise.resolve(this.getMostOverheatingValueForAngular(
            this.createDomainObserverRegisterFunction('getMostOverheatingValueForAngular__update' + this.computeHash([]), () => this.getMostOverheatingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMostOverheatingValueForAngular__update' + this.computeHash([]), () => this.getMostOverheatingValueForAngular__update())
        )).then(__v => this.getMostOverheatingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMostOverheatingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMostOverheatingValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getOverheatTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Overheating events per machine";
        return val_$;
    }

    private getOverheatTitleValueForAngular__CachedResult: string = undefined;
    public getOverheatTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatTitleValueForAngular__CachedResult === undefined) {
            this.getOverheatTitleValueForAngular__CachedResult = null;
            this.getOverheatTitleValueForAngular__update();
        }
        return this.getOverheatTitleValueForAngular__CachedResult;
    }

    public getOverheatTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getOverheatTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getOverheatTitleValueForAngular__update' + this.computeHash([]), () => this.getOverheatTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatTitleValueForAngular__update' + this.computeHash([]), () => this.getOverheatTitleValueForAngular__update())
        )).then(__v => this.getOverheatTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async overheatingChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getOverheatChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.overheatingChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOverheatChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getOverheatChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatChartDataForAngular__CachedResult === undefined) {
            this.getOverheatChartDataForAngular__CachedResult = null;
            this.getOverheatChartDataForAngular__update();
        }
        return this.getOverheatChartDataForAngular__CachedResult;
    }

    public getOverheatChartDataForAngular__update(): void {
        
        Promise.resolve(this.getOverheatChartDataForAngular(
            this.createDomainObserverRegisterFunction('getOverheatChartDataForAngular__update' + this.computeHash([]), () => this.getOverheatChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatChartDataForAngular__update' + this.computeHash([]), () => this.getOverheatChartDataForAngular__update())
        )).then(__v => this.getOverheatChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getOverheatChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getOverheatChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40rem";
        return val_$;
    }

    private getOverheatColumnWidthForAngular__CachedResult: string = undefined;
    public getOverheatColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatColumnWidthForAngular__CachedResult === undefined) {
            this.getOverheatColumnWidthForAngular__CachedResult = null;
            this.getOverheatColumnWidthForAngular__update();
        }
        return this.getOverheatColumnWidthForAngular__CachedResult;
    }

    public getOverheatColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getOverheatColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getOverheatColumnWidthForAngular__update' + this.computeHash([]), () => this.getOverheatColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatColumnWidthForAngular__update' + this.computeHash([]), () => this.getOverheatColumnWidthForAngular__update())
        )).then(__v => this.getOverheatColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getOverheatColumnHeightForAngular__CachedResult: string = undefined;
    public getOverheatColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatColumnHeightForAngular__CachedResult === undefined) {
            this.getOverheatColumnHeightForAngular__CachedResult = null;
            this.getOverheatColumnHeightForAngular__update();
        }
        return this.getOverheatColumnHeightForAngular__CachedResult;
    }

    public getOverheatColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getOverheatColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getOverheatColumnHeightForAngular__update' + this.computeHash([]), () => this.getOverheatColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatColumnHeightForAngular__update' + this.computeHash([]), () => this.getOverheatColumnHeightForAngular__update())
        )).then(__v => this.getOverheatColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHourlyTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages per simulated hour";
        return val_$;
    }

    private getHourlyTitleValueForAngular__CachedResult: string = undefined;
    public getHourlyTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHourlyTitleValueForAngular__CachedResult === undefined) {
            this.getHourlyTitleValueForAngular__CachedResult = null;
            this.getHourlyTitleValueForAngular__update();
        }
        return this.getHourlyTitleValueForAngular__CachedResult;
    }

    public getHourlyTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getHourlyTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getHourlyTitleValueForAngular__update' + this.computeHash([]), () => this.getHourlyTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHourlyTitleValueForAngular__update' + this.computeHash([]), () => this.getHourlyTitleValueForAngular__update())
        )).then(__v => this.getHourlyTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHourlyTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHourlyTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async hourlyChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getHourlyChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.hourlyChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHourlyChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getHourlyChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHourlyChartDataForAngular__CachedResult === undefined) {
            this.getHourlyChartDataForAngular__CachedResult = null;
            this.getHourlyChartDataForAngular__update();
        }
        return this.getHourlyChartDataForAngular__CachedResult;
    }

    public getHourlyChartDataForAngular__update(): void {
        
        Promise.resolve(this.getHourlyChartDataForAngular(
            this.createDomainObserverRegisterFunction('getHourlyChartDataForAngular__update' + this.computeHash([]), () => this.getHourlyChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHourlyChartDataForAngular__update' + this.computeHash([]), () => this.getHourlyChartDataForAngular__update())
        )).then(__v => this.getHourlyChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHourlyChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getHourlyChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHourlyColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40rem";
        return val_$;
    }

    private getHourlyColumnWidthForAngular__CachedResult: string = undefined;
    public getHourlyColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHourlyColumnWidthForAngular__CachedResult === undefined) {
            this.getHourlyColumnWidthForAngular__CachedResult = null;
            this.getHourlyColumnWidthForAngular__update();
        }
        return this.getHourlyColumnWidthForAngular__CachedResult;
    }

    public getHourlyColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getHourlyColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getHourlyColumnWidthForAngular__update' + this.computeHash([]), () => this.getHourlyColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHourlyColumnWidthForAngular__update' + this.computeHash([]), () => this.getHourlyColumnWidthForAngular__update())
        )).then(__v => this.getHourlyColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHourlyColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHourlyColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHourlyColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHourlyColumnHeightForAngular__CachedResult: string = undefined;
    public getHourlyColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHourlyColumnHeightForAngular__CachedResult === undefined) {
            this.getHourlyColumnHeightForAngular__CachedResult = null;
            this.getHourlyColumnHeightForAngular__update();
        }
        return this.getHourlyColumnHeightForAngular__CachedResult;
    }

    public getHourlyColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getHourlyColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getHourlyColumnHeightForAngular__update' + this.computeHash([]), () => this.getHourlyColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHourlyColumnHeightForAngular__update' + this.computeHash([]), () => this.getHourlyColumnHeightForAngular__update())
        )).then(__v => this.getHourlyColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHourlyColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHourlyColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Estimated against real throughput (packages per hour)";
        return val_$;
    }

    private getThroughputTitleValueForAngular__CachedResult: string = undefined;
    public getThroughputTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputTitleValueForAngular__CachedResult === undefined) {
            this.getThroughputTitleValueForAngular__CachedResult = null;
            this.getThroughputTitleValueForAngular__update();
        }
        return this.getThroughputTitleValueForAngular__CachedResult;
    }

    public getThroughputTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputTitleValueForAngular__update' + this.computeHash([]), () => this.getThroughputTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputTitleValueForAngular__update' + this.computeHash([]), () => this.getThroughputTitleValueForAngular__update())
        )).then(__v => this.getThroughputTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async throughputChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getThroughputChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.throughputChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getThroughputChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getThroughputChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24rem";
        return val_$;
    }

    private getThroughputColumnWidthForAngular__CachedResult: string = undefined;
    public getThroughputColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputColumnWidthForAngular__CachedResult === undefined) {
            this.getThroughputColumnWidthForAngular__CachedResult = null;
            this.getThroughputColumnWidthForAngular__update();
        }
        return this.getThroughputColumnWidthForAngular__CachedResult;
    }

    public getThroughputColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getThroughputColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getThroughputColumnWidthForAngular__update' + this.computeHash([]), () => this.getThroughputColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputColumnWidthForAngular__update' + this.computeHash([]), () => this.getThroughputColumnWidthForAngular__update())
        )).then(__v => this.getThroughputColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getThroughputColumnHeightForAngular__CachedResult: string = undefined;
    public getThroughputColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputColumnHeightForAngular__CachedResult === undefined) {
            this.getThroughputColumnHeightForAngular__CachedResult = null;
            this.getThroughputColumnHeightForAngular__update();
        }
        return this.getThroughputColumnHeightForAngular__CachedResult;
    }

    public getThroughputColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getThroughputColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getThroughputColumnHeightForAngular__update' + this.computeHash([]), () => this.getThroughputColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputColumnHeightForAngular__update' + this.computeHash([]), () => this.getThroughputColumnHeightForAngular__update())
        )).then(__v => this.getThroughputColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Estimated against real time per package (seconds)";
        return val_$;
    }

    private getTimeTitleValueForAngular__CachedResult: string = undefined;
    public getTimeTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeTitleValueForAngular__CachedResult === undefined) {
            this.getTimeTitleValueForAngular__CachedResult = null;
            this.getTimeTitleValueForAngular__update();
        }
        return this.getTimeTitleValueForAngular__CachedResult;
    }

    public getTimeTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTimeTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTimeTitleValueForAngular__update' + this.computeHash([]), () => this.getTimeTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeTitleValueForAngular__update' + this.computeHash([]), () => this.getTimeTitleValueForAngular__update())
        )).then(__v => this.getTimeTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async timeChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getTimeChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.timeChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getTimeChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getTimeChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "24rem";
        return val_$;
    }

    private getTimeColumnWidthForAngular__CachedResult: string = undefined;
    public getTimeColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeColumnWidthForAngular__CachedResult === undefined) {
            this.getTimeColumnWidthForAngular__CachedResult = null;
            this.getTimeColumnWidthForAngular__update();
        }
        return this.getTimeColumnWidthForAngular__CachedResult;
    }

    public getTimeColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getTimeColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getTimeColumnWidthForAngular__update' + this.computeHash([]), () => this.getTimeColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeColumnWidthForAngular__update' + this.computeHash([]), () => this.getTimeColumnWidthForAngular__update())
        )).then(__v => this.getTimeColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimeColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTimeColumnHeightForAngular__CachedResult: string = undefined;
    public getTimeColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeColumnHeightForAngular__CachedResult === undefined) {
            this.getTimeColumnHeightForAngular__CachedResult = null;
            this.getTimeColumnHeightForAngular__update();
        }
        return this.getTimeColumnHeightForAngular__CachedResult;
    }

    public getTimeColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getTimeColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getTimeColumnHeightForAngular__update' + this.computeHash([]), () => this.getTimeColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeColumnHeightForAngular__update' + this.computeHash([]), () => this.getTimeColumnHeightForAngular__update())
        )).then(__v => this.getTimeColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async energyTitleInfo(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getEnergyTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.energyTitleInfo(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyTitleValueForAngular__CachedResult: string = undefined;
    public getEnergyTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTitleValueForAngular__CachedResult === undefined) {
            this.getEnergyTitleValueForAngular__CachedResult = null;
            this.getEnergyTitleValueForAngular__update();
        }
        return this.getEnergyTitleValueForAngular__CachedResult;
    }

    public getEnergyTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getEnergyTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getEnergyTitleValueForAngular__update())
        )).then(__v => this.getEnergyTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEnergyTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getEnergyTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async energyChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getEnergyChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        if (false){
            return null;
        }
        const val_$: GemLineChartData = await this.energyChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getEnergyChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return await this.getEnergyChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40rem";
        return val_$;
    }

    private getEnergyColumnWidthForAngular__CachedResult: string = undefined;
    public getEnergyColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyColumnWidthForAngular__CachedResult === undefined) {
            this.getEnergyColumnWidthForAngular__CachedResult = null;
            this.getEnergyColumnWidthForAngular__update();
        }
        return this.getEnergyColumnWidthForAngular__CachedResult;
    }

    public getEnergyColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getEnergyColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getEnergyColumnWidthForAngular__update' + this.computeHash([]), () => this.getEnergyColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyColumnWidthForAngular__update' + this.computeHash([]), () => this.getEnergyColumnWidthForAngular__update())
        )).then(__v => this.getEnergyColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEnergyColumnHeightForAngular__CachedResult: string = undefined;
    public getEnergyColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyColumnHeightForAngular__CachedResult === undefined) {
            this.getEnergyColumnHeightForAngular__CachedResult = null;
            this.getEnergyColumnHeightForAngular__update();
        }
        return this.getEnergyColumnHeightForAngular__CachedResult;
    }

    public getEnergyColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getEnergyColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getEnergyColumnHeightForAngular__update' + this.computeHash([]), () => this.getEnergyColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyColumnHeightForAngular__update' + this.computeHash([]), () => this.getEnergyColumnHeightForAngular__update())
        )).then(__v => this.getEnergyColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineEnergyTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy per machine (mWh)";
        return val_$;
    }

    private getMachineEnergyTitleValueForAngular__CachedResult: string = undefined;
    public getMachineEnergyTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEnergyTitleValueForAngular__CachedResult === undefined) {
            this.getMachineEnergyTitleValueForAngular__CachedResult = null;
            this.getMachineEnergyTitleValueForAngular__update();
        }
        return this.getMachineEnergyTitleValueForAngular__CachedResult;
    }

    public getMachineEnergyTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineEnergyTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getMachineEnergyTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getMachineEnergyTitleValueForAngular__update())
        )).then(__v => this.getMachineEnergyTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEnergyTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEnergyTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async machineEnergyChartData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineEnergyChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.machineEnergyChartData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getMachineEnergyChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getMachineEnergyChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineEnergyColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40rem";
        return val_$;
    }

    private getMachineEnergyColumnWidthForAngular__CachedResult: string = undefined;
    public getMachineEnergyColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEnergyColumnWidthForAngular__CachedResult === undefined) {
            this.getMachineEnergyColumnWidthForAngular__CachedResult = null;
            this.getMachineEnergyColumnWidthForAngular__update();
        }
        return this.getMachineEnergyColumnWidthForAngular__CachedResult;
    }

    public getMachineEnergyColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getMachineEnergyColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getMachineEnergyColumnWidthForAngular__update' + this.computeHash([]), () => this.getMachineEnergyColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEnergyColumnWidthForAngular__update' + this.computeHash([]), () => this.getMachineEnergyColumnWidthForAngular__update())
        )).then(__v => this.getMachineEnergyColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEnergyColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEnergyColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineEnergyColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineEnergyColumnHeightForAngular__CachedResult: string = undefined;
    public getMachineEnergyColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineEnergyColumnHeightForAngular__CachedResult === undefined) {
            this.getMachineEnergyColumnHeightForAngular__CachedResult = null;
            this.getMachineEnergyColumnHeightForAngular__update();
        }
        return this.getMachineEnergyColumnHeightForAngular__CachedResult;
    }

    public getMachineEnergyColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineEnergyColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineEnergyColumnHeightForAngular__update' + this.computeHash([]), () => this.getMachineEnergyColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineEnergyColumnHeightForAngular__update' + this.computeHash([]), () => this.getMachineEnergyColumnHeightForAngular__update())
        )).then(__v => this.getMachineEnergyColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineEnergyColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineEnergyColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getKeepGBoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepG(__regObsToDomainObj, __regObsToStateVar), "_keepG");
        return val_$;
    }

    private getKeepGBoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepGBoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGBoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepGBoxCheckedForAngular__CachedResult = null;
            this.getKeepGBoxCheckedForAngular__update();
        }
        return this.getKeepGBoxCheckedForAngular__CachedResult;
    }

    public getKeepGBoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepGBoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepGBoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepGBoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGBoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepGBoxCheckedForAngular__update())
        )).then(__v => this.getKeepGBoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGBoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepGBoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepGBoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepGBoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepGBoxChecked(conv_val_$);
        this.setKeepG(val_$);
    }

    public getKeepGTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep g fixed";
        return val_$;
    }

    private getKeepGTextValueForAngular__CachedResult: string = undefined;
    public getKeepGTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGTextValueForAngular__CachedResult === undefined) {
            this.getKeepGTextValueForAngular__CachedResult = null;
            this.getKeepGTextValueForAngular__update();
        }
        return this.getKeepGTextValueForAngular__CachedResult;
    }

    public getKeepGTextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepGTextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepGTextValueForAngular__update' + this.computeHash([]), () => this.getKeepGTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGTextValueForAngular__update' + this.computeHash([]), () => this.getKeepGTextValueForAngular__update())
        )).then(__v => this.getKeepGTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepGRowHeightForAngular__CachedResult: string = undefined;
    public getKeepGRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGRowHeightForAngular__CachedResult === undefined) {
            this.getKeepGRowHeightForAngular__CachedResult = null;
            this.getKeepGRowHeightForAngular__update();
        }
        return this.getKeepGRowHeightForAngular__CachedResult;
    }

    public getKeepGRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepGRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepGRowHeightForAngular__update' + this.computeHash([]), () => this.getKeepGRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGRowHeightForAngular__update' + this.computeHash([]), () => this.getKeepGRowHeightForAngular__update())
        )).then(__v => this.getKeepGRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_keepMSortingLine01");
        return val_$;
    }

    private getKeepSortingLine01BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepSortingLine01BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01BoxCheckedForAngular__CachedResult = null;
            this.getKeepSortingLine01BoxCheckedForAngular__update();
        }
        return this.getKeepSortingLine01BoxCheckedForAngular__CachedResult;
    }

    public getKeepSortingLine01BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01BoxCheckedForAngular__update())
        )).then(__v => this.getKeepSortingLine01BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepSortingLine01BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepSortingLine01BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepSortingLine01BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepSortingLine01BoxChecked(conv_val_$);
        this.setKeepMSortingLine01(val_$);
    }

    public getKeepSortingLine01TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of SortingLine01 fixed";
        return val_$;
    }

    private getKeepSortingLine01TextValueForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01TextValueForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01TextValueForAngular__CachedResult = null;
            this.getKeepSortingLine01TextValueForAngular__update();
        }
        return this.getKeepSortingLine01TextValueForAngular__CachedResult;
    }

    public getKeepSortingLine01TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01TextValueForAngular__update())
        )).then(__v => this.getKeepSortingLine01TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepSortingLine01RowHeightForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01RowHeightForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01RowHeightForAngular__CachedResult = null;
            this.getKeepSortingLine01RowHeightForAngular__update();
        }
        return this.getKeepSortingLine01RowHeightForAngular__CachedResult;
    }

    public getKeepSortingLine01RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01RowHeightForAngular__update())
        )).then(__v => this.getKeepSortingLine01RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_keepMVacuumGripper02");
        return val_$;
    }

    private getKeepVacuumGripper02BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepVacuumGripper02BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02BoxCheckedForAngular__CachedResult = null;
            this.getKeepVacuumGripper02BoxCheckedForAngular__update();
        }
        return this.getKeepVacuumGripper02BoxCheckedForAngular__CachedResult;
    }

    public getKeepVacuumGripper02BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02BoxCheckedForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepVacuumGripper02BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepVacuumGripper02BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepVacuumGripper02BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepVacuumGripper02BoxChecked(conv_val_$);
        this.setKeepMVacuumGripper02(val_$);
    }

    public getKeepVacuumGripper02TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper02 fixed";
        return val_$;
    }

    private getKeepVacuumGripper02TextValueForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02TextValueForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02TextValueForAngular__CachedResult = null;
            this.getKeepVacuumGripper02TextValueForAngular__update();
        }
        return this.getKeepVacuumGripper02TextValueForAngular__CachedResult;
    }

    public getKeepVacuumGripper02TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02TextValueForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02TextValueForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02TextValueForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepVacuumGripper02RowHeightForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02RowHeightForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02RowHeightForAngular__CachedResult = null;
            this.getKeepVacuumGripper02RowHeightForAngular__update();
        }
        return this.getKeepVacuumGripper02RowHeightForAngular__CachedResult;
    }

    public getKeepVacuumGripper02RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02RowHeightForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_keepMConveyorBelt01");
        return val_$;
    }

    private getKeepConveyorBelt01BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepConveyorBelt01BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01BoxCheckedForAngular__CachedResult = null;
            this.getKeepConveyorBelt01BoxCheckedForAngular__update();
        }
        return this.getKeepConveyorBelt01BoxCheckedForAngular__CachedResult;
    }

    public getKeepConveyorBelt01BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01BoxCheckedForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepConveyorBelt01BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepConveyorBelt01BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepConveyorBelt01BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepConveyorBelt01BoxChecked(conv_val_$);
        this.setKeepMConveyorBelt01(val_$);
    }

    public getKeepConveyorBelt01TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of ConveyorBelt01 fixed";
        return val_$;
    }

    private getKeepConveyorBelt01TextValueForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01TextValueForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01TextValueForAngular__CachedResult = null;
            this.getKeepConveyorBelt01TextValueForAngular__update();
        }
        return this.getKeepConveyorBelt01TextValueForAngular__CachedResult;
    }

    public getKeepConveyorBelt01TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01TextValueForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepConveyorBelt01RowHeightForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01RowHeightForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01RowHeightForAngular__CachedResult = null;
            this.getKeepConveyorBelt01RowHeightForAngular__update();
        }
        return this.getKeepConveyorBelt01RowHeightForAngular__CachedResult;
    }

    public getKeepConveyorBelt01RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01RowHeightForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_keepMVacuumGripper01");
        return val_$;
    }

    private getKeepVacuumGripper01BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepVacuumGripper01BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01BoxCheckedForAngular__CachedResult = null;
            this.getKeepVacuumGripper01BoxCheckedForAngular__update();
        }
        return this.getKeepVacuumGripper01BoxCheckedForAngular__CachedResult;
    }

    public getKeepVacuumGripper01BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01BoxCheckedForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepVacuumGripper01BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepVacuumGripper01BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepVacuumGripper01BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepVacuumGripper01BoxChecked(conv_val_$);
        this.setKeepMVacuumGripper01(val_$);
    }

    public getKeepVacuumGripper01TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper01 fixed";
        return val_$;
    }

    private getKeepVacuumGripper01TextValueForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01TextValueForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01TextValueForAngular__CachedResult = null;
            this.getKeepVacuumGripper01TextValueForAngular__update();
        }
        return this.getKeepVacuumGripper01TextValueForAngular__CachedResult;
    }

    public getKeepVacuumGripper01TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01TextValueForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepVacuumGripper01RowHeightForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01RowHeightForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01RowHeightForAngular__CachedResult = null;
            this.getKeepVacuumGripper01RowHeightForAngular__update();
        }
        return this.getKeepVacuumGripper01RowHeightForAngular__CachedResult;
    }

    public getKeepVacuumGripper01RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01RowHeightForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_keepMMultiProcessing01");
        return val_$;
    }

    private getKeepMultiProcessing01BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepMultiProcessing01BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01BoxCheckedForAngular__CachedResult = null;
            this.getKeepMultiProcessing01BoxCheckedForAngular__update();
        }
        return this.getKeepMultiProcessing01BoxCheckedForAngular__CachedResult;
    }

    public getKeepMultiProcessing01BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01BoxCheckedForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepMultiProcessing01BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepMultiProcessing01BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepMultiProcessing01BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepMultiProcessing01BoxChecked(conv_val_$);
        this.setKeepMMultiProcessing01(val_$);
    }

    public getKeepMultiProcessing01TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of MultiProcessing01 fixed";
        return val_$;
    }

    private getKeepMultiProcessing01TextValueForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01TextValueForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01TextValueForAngular__CachedResult = null;
            this.getKeepMultiProcessing01TextValueForAngular__update();
        }
        return this.getKeepMultiProcessing01TextValueForAngular__CachedResult;
    }

    public getKeepMultiProcessing01TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01TextValueForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepMultiProcessing01RowHeightForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01RowHeightForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01RowHeightForAngular__CachedResult = null;
            this.getKeepMultiProcessing01RowHeightForAngular__update();
        }
        return this.getKeepMultiProcessing01RowHeightForAngular__CachedResult;
    }

    public getKeepMultiProcessing01RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01RowHeightForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01BoxChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isKeepMHighBay01(__regObsToDomainObj, __regObsToStateVar), "_keepMHighBay01");
        return val_$;
    }

    private getKeepHighBay01BoxCheckedForAngular__CachedResult: boolean = undefined;
    public getKeepHighBay01BoxCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01BoxCheckedForAngular__CachedResult === undefined) {
            this.getKeepHighBay01BoxCheckedForAngular__CachedResult = null;
            this.getKeepHighBay01BoxCheckedForAngular__update();
        }
        return this.getKeepHighBay01BoxCheckedForAngular__CachedResult;
    }

    public getKeepHighBay01BoxCheckedForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01BoxCheckedForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01BoxCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01BoxCheckedForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01BoxCheckedForAngular__update())
        )).then(__v => this.getKeepHighBay01BoxCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01BoxCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getKeepHighBay01BoxChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertKeepHighBay01BoxChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setKeepHighBay01BoxChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertKeepHighBay01BoxChecked(conv_val_$);
        this.setKeepMHighBay01(val_$);
    }

    public getKeepHighBay01TextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of HighBay01 fixed";
        return val_$;
    }

    private getKeepHighBay01TextValueForAngular__CachedResult: string = undefined;
    public getKeepHighBay01TextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01TextValueForAngular__CachedResult === undefined) {
            this.getKeepHighBay01TextValueForAngular__CachedResult = null;
            this.getKeepHighBay01TextValueForAngular__update();
        }
        return this.getKeepHighBay01TextValueForAngular__CachedResult;
    }

    public getKeepHighBay01TextValueForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01TextValueForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01TextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01TextValueForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01TextValueForAngular__update())
        )).then(__v => this.getKeepHighBay01TextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01TextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01TextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01RowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getKeepHighBay01RowHeightForAngular__CachedResult: string = undefined;
    public getKeepHighBay01RowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01RowHeightForAngular__CachedResult === undefined) {
            this.getKeepHighBay01RowHeightForAngular__CachedResult = null;
            this.getKeepHighBay01RowHeightForAngular__update();
        }
        return this.getKeepHighBay01RowHeightForAngular__CachedResult;
    }

    public getKeepHighBay01RowHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01RowHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01RowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01RowHeightForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01RowHeightForAngular__update())
        )).then(__v => this.getKeepHighBay01RowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01RowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01RowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async requestSuggestions(val_$_$0: SimulationRun, val_$_$1: boolean, val_$_$2: boolean, val_$_$3: boolean, val_$_$4: boolean, val_$_$5: boolean, val_$_$6: boolean, val_$_$7: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRequestButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Suggest parameters";
        return val_$;
    }

    private getRequestButtonLabelForAngular__CachedResult: string = undefined;
    public getRequestButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRequestButtonLabelForAngular__CachedResult === undefined) {
            this.getRequestButtonLabelForAngular__CachedResult = null;
            this.getRequestButtonLabelForAngular__update();
        }
        return this.getRequestButtonLabelForAngular__CachedResult;
    }

    public getRequestButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getRequestButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getRequestButtonLabelForAngular__update' + this.computeHash([]), () => this.getRequestButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRequestButtonLabelForAngular__update' + this.computeHash([]), () => this.getRequestButtonLabelForAngular__update())
        )).then(__v => this.getRequestButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRequestButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRequestButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async requestButtonLeftClick(event_$: void) {
        if (await this.requestSuggestions(this.getRun(), this.isKeepG(), this.isKeepMSortingLine01(), this.isKeepMVacuumGripper02(), this.isKeepMConveyorBelt01(), this.isKeepMVacuumGripper01(), this.isKeepMMultiProcessing01(), this.isKeepMHighBay01()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.requestSuggestions(this.getRun(), this.isKeepG(), this.isKeepMSortingLine01(), this.isKeepMVacuumGripper02(), this.isKeepMConveyorBelt01(), this.isKeepMVacuumGripper01(), this.isKeepMMultiProcessing01(), this.isKeepMHighBay01())));
        }
    }

    public async hasSuggestions(val_$_$0: Array<OptimizationRequest>, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public selectMostPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalPackagesLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Most packages per hour";
        return val_$;
    }

    private getGoalPackagesLabelForAngular__CachedResult: string = undefined;
    public getGoalPackagesLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalPackagesLabelForAngular__CachedResult === undefined) {
            this.getGoalPackagesLabelForAngular__CachedResult = null;
            this.getGoalPackagesLabelForAngular__update();
        }
        return this.getGoalPackagesLabelForAngular__CachedResult;
    }

    public getGoalPackagesLabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalPackagesLabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalPackagesLabelForAngular__update' + this.computeHash([]), () => this.getGoalPackagesLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalPackagesLabelForAngular__update' + this.computeHash([]), () => this.getGoalPackagesLabelForAngular__update())
        )).then(__v => this.getGoalPackagesLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalPackagesLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalPackagesLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public goalPackagesLeftClick(event_$: void) {
        if (this.selectMostPackages() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectMostPackages());
        }
    }

    public selectLeastEnergyHour(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalEnergyHourLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per hour";
        return val_$;
    }

    private getGoalEnergyHourLabelForAngular__CachedResult: string = undefined;
    public getGoalEnergyHourLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalEnergyHourLabelForAngular__CachedResult === undefined) {
            this.getGoalEnergyHourLabelForAngular__CachedResult = null;
            this.getGoalEnergyHourLabelForAngular__update();
        }
        return this.getGoalEnergyHourLabelForAngular__CachedResult;
    }

    public getGoalEnergyHourLabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalEnergyHourLabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalEnergyHourLabelForAngular__update' + this.computeHash([]), () => this.getGoalEnergyHourLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalEnergyHourLabelForAngular__update' + this.computeHash([]), () => this.getGoalEnergyHourLabelForAngular__update())
        )).then(__v => this.getGoalEnergyHourLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalEnergyHourLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalEnergyHourLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public goalEnergyHourLeftClick(event_$: void) {
        if (this.selectLeastEnergyHour() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectLeastEnergyHour());
        }
    }

    public selectLeastEnergyPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getGoalEnergyPackageLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per package";
        return val_$;
    }

    private getGoalEnergyPackageLabelForAngular__CachedResult: string = undefined;
    public getGoalEnergyPackageLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalEnergyPackageLabelForAngular__CachedResult === undefined) {
            this.getGoalEnergyPackageLabelForAngular__CachedResult = null;
            this.getGoalEnergyPackageLabelForAngular__update();
        }
        return this.getGoalEnergyPackageLabelForAngular__CachedResult;
    }

    public getGoalEnergyPackageLabelForAngular__update(): void {
        
        Promise.resolve(this.getGoalEnergyPackageLabelForAngular(
            this.createDomainObserverRegisterFunction('getGoalEnergyPackageLabelForAngular__update' + this.computeHash([]), () => this.getGoalEnergyPackageLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalEnergyPackageLabelForAngular__update' + this.computeHash([]), () => this.getGoalEnergyPackageLabelForAngular__update())
        )).then(__v => this.getGoalEnergyPackageLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalEnergyPackageLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalEnergyPackageLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public goalEnergyPackageLeftClick(event_$: void) {
        if (this.selectLeastEnergyPackage() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.selectLeastEnergyPackage());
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

    public goalInfoText(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getGoalInfoValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.goalInfoText(__regObsToStateVar(this.getSelectedGoal(__regObsToDomainObj, __regObsToStateVar), "_selectedGoal"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGoalInfoValueForAngular__CachedResult: string = undefined;
    public getGoalInfoValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalInfoValueForAngular__CachedResult === undefined) {
            this.getGoalInfoValueForAngular__CachedResult = null;
            this.getGoalInfoValueForAngular__update();
        }
        return this.getGoalInfoValueForAngular__CachedResult;
    }

    public getGoalInfoValueForAngular__update(): void {
        
        Promise.resolve(this.getGoalInfoValueForAngular(
            this.createDomainObserverRegisterFunction('getGoalInfoValueForAngular__update' + this.computeHash([]), () => this.getGoalInfoValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalInfoValueForAngular__update' + this.computeHash([]), () => this.getGoalInfoValueForAngular__update())
        )).then(__v => this.getGoalInfoValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalInfoValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalInfoValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemTableHeader16Cols_1(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return this.gemTableHeader16Cols_1;
    }

    private getGemTableHeader16Cols_1ForAngular__CachedResult: Array<string> = undefined;
    public getGemTableHeader16Cols_1ForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemTableHeader16Cols_1ForAngular__CachedResult === undefined) {
            this.getGemTableHeader16Cols_1ForAngular__CachedResult = null;
            this.getGemTableHeader16Cols_1ForAngular__update();
        }
        return this.getGemTableHeader16Cols_1ForAngular__CachedResult;
    }

    public getGemTableHeader16Cols_1ForAngular__update(): void {
        
        Promise.resolve(this.getGemTableHeader16Cols_1ForAngular(
            this.createDomainObserverRegisterFunction('getGemTableHeader16Cols_1ForAngular__update' + this.computeHash([]), () => this.getGemTableHeader16Cols_1ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemTableHeader16Cols_1ForAngular__update' + this.computeHash([]), () => this.getGemTableHeader16Cols_1ForAngular__update())
        )).then(__v => this.getGemTableHeader16Cols_1ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemTableHeader16Cols_1ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemTableHeader16Cols_1(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getGemTableHeader16Cols(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        const val_$: Array<string> = (await GemListUtil.toArraySync(await this.getGemTableHeader16Cols_1(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getGemTableHeader16ColsForAngular__CachedResult: Array<string> = undefined;
    public getGemTableHeader16ColsForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemTableHeader16ColsForAngular__CachedResult === undefined) {
            this.getGemTableHeader16ColsForAngular__CachedResult = null;
            this.getGemTableHeader16ColsForAngular__update();
        }
        return this.getGemTableHeader16ColsForAngular__CachedResult;
    }

    public getGemTableHeader16ColsForAngular__update(): void {
        
        Promise.resolve(this.getGemTableHeader16ColsForAngular(
            this.createDomainObserverRegisterFunction('getGemTableHeader16ColsForAngular__update' + this.computeHash([]), () => this.getGemTableHeader16ColsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemTableHeader16ColsForAngular__update' + this.computeHash([]), () => this.getGemTableHeader16ColsForAngular__update())
        )).then(__v => this.getGemTableHeader16ColsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGemTableHeader16ColsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getGemTableHeader16Cols(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async suggestionParameters(val_$_$0: Array<OptimizationRequest>, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public getGemText19Value(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = suggestedName;
        return val_$;
    }

    private getGemText19ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText19ValueForAngular__ChangeDetection(suggestedName: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText19ValueForAngular__CachedResult.get([suggestedName]) === undefined) {
            this.getGemText19ValueForAngular__CachedResult.set([suggestedName], null);
            this.getGemText19ValueForAngular__update(suggestedName);
        }
        return this.getGemText19ValueForAngular__CachedResult.get([suggestedName]);
    }

    public getGemText19ValueForAngular__update(suggestedName: string): void {
        
        Promise.resolve(this.getGemText19ValueForAngular(suggestedName,
            this.createDomainObserverRegisterFunction('getGemText19ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText19ValueForAngular__update(suggestedName)),
            this.createStateVarObserverRegisterFunction('getGemText19ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText19ValueForAngular__update(suggestedName))
        )).then(__v => this.getGemText19ValueForAngular__CachedResult.set([suggestedName], __v === undefined ? null : __v));
    }

    /*private*/ getGemText19ValueForAngular(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText19Value(suggestedName, __regObsToDomainObj, __regObsToStateVar);
    }

    public currentValueOf(val_$_$0: string, val_$_$1: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public getGemText20Value(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.currentValueOf(suggestedName, __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText20ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText20ValueForAngular__ChangeDetection(suggestedName: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText20ValueForAngular__CachedResult.get([suggestedName]) === undefined) {
            this.getGemText20ValueForAngular__CachedResult.set([suggestedName], null);
            this.getGemText20ValueForAngular__update(suggestedName);
        }
        return this.getGemText20ValueForAngular__CachedResult.get([suggestedName]);
    }

    public getGemText20ValueForAngular__update(suggestedName: string): void {
        
        Promise.resolve(this.getGemText20ValueForAngular(suggestedName,
            this.createDomainObserverRegisterFunction('getGemText20ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText20ValueForAngular__update(suggestedName)),
            this.createStateVarObserverRegisterFunction('getGemText20ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText20ValueForAngular__update(suggestedName))
        )).then(__v => this.getGemText20ValueForAngular__CachedResult.set([suggestedName], __v === undefined ? null : __v));
    }

    /*private*/ getGemText20ValueForAngular(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText20Value(suggestedName, __regObsToDomainObj, __regObsToStateVar);
    }

    public async suggestedValueOf(val_$_$0: string, val_$_$1: Array<OptimizationRequest>, val_$_$2: SimulationRun, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$2);
        return null;
    }

    public async getGemText21Value(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.suggestedValueOf(suggestedName, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getOptimizationRequests(__regObsToDomainObj, __regObsToStateVar)), "_optimizationRequests"))), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToStateVar(this.getSelectedGoal(__regObsToDomainObj, __regObsToStateVar), "_selectedGoal"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText21ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText21ValueForAngular__ChangeDetection(suggestedName: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText21ValueForAngular__CachedResult.get([suggestedName]) === undefined) {
            this.getGemText21ValueForAngular__CachedResult.set([suggestedName], null);
            this.getGemText21ValueForAngular__update(suggestedName);
        }
        return this.getGemText21ValueForAngular__CachedResult.get([suggestedName]);
    }

    public getGemText21ValueForAngular__update(suggestedName: string): void {
        
        Promise.resolve(this.getGemText21ValueForAngular(suggestedName,
            this.createDomainObserverRegisterFunction('getGemText21ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText21ValueForAngular__update(suggestedName)),
            this.createStateVarObserverRegisterFunction('getGemText21ValueForAngular__update' + this.computeHash([suggestedName]), () => this.getGemText21ValueForAngular__update(suggestedName))
        )).then(__v => this.getGemText21ValueForAngular__CachedResult.set([suggestedName], __v === undefined ? null : __v));
    }

    /*private*/ async getGemText21ValueForAngular(suggestedName: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getGemText21Value(suggestedName, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt17Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.suggestionParameters((await GemListUtil.toArraySync(__regObsToStateVar((await this.getOptimizationRequests(__regObsToDomainObj, __regObsToStateVar)), "_optimizationRequests"))), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt17IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt17IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt17IterableForAngular__CachedResult === undefined) {
            this.getIt17IterableForAngular__CachedResult = null;
            this.getIt17IterableForAngular__update();
        }
        return this.getIt17IterableForAngular__CachedResult;
    }

    public getIt17IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt17IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt17IterableForAngular__update' + this.computeHash([]), () => this.getIt17IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt17IterableForAngular__update' + this.computeHash([]), () => this.getIt17IterableForAngular__update())
        )).then(__v => this.getIt17IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt17IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt17Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSuggestionTableLayout(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fixed";
        return val_$;
    }

    private getSuggestionTableLayoutForAngular__CachedResult: string = undefined;
    public getSuggestionTableLayoutForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionTableLayoutForAngular__CachedResult === undefined) {
            this.getSuggestionTableLayoutForAngular__CachedResult = null;
            this.getSuggestionTableLayoutForAngular__update();
        }
        return this.getSuggestionTableLayoutForAngular__CachedResult;
    }

    public getSuggestionTableLayoutForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionTableLayoutForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionTableLayoutForAngular__update' + this.computeHash([]), () => this.getSuggestionTableLayoutForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionTableLayoutForAngular__update' + this.computeHash([]), () => this.getSuggestionTableLayoutForAngular__update())
        )).then(__v => this.getSuggestionTableLayoutForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionTableLayoutForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionTableLayout(__regObsToDomainObj, __regObsToStateVar);
    }

    public async useValues(val_$_$0: Array<OptimizationRequest>, val_$_$1: SimulationRun, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$1);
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
        if (await this.useValues((await GemListUtil.toArraySync((await this.getOptimizationRequests()))), this.getRun(), this.getSelectedGoal()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.useValues((await GemListUtil.toArraySync((await this.getOptimizationRequests()))), this.getRun(), this.getSelectedGoal())));
        }
    }

    public async getGuard15Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasSuggestions((await GemListUtil.toArraySync(__regObsToStateVar((await this.getOptimizationRequests(__regObsToDomainObj, __regObsToStateVar)), "_optimizationRequests"))), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard15ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard15ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard15ConditionForAngular__CachedResult === undefined) {
            this.getGuard15ConditionForAngular__CachedResult = null;
            this.getGuard15ConditionForAngular__update();
        }
        return this.getGuard15ConditionForAngular__CachedResult;
    }

    public getGuard15ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard15ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard15ConditionForAngular__update' + this.computeHash([]), () => this.getGuard15ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard15ConditionForAngular__update' + this.computeHash([]), () => this.getGuard15ConditionForAngular__update())
        )).then(__v => this.getGuard15ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getGuard15ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard15Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSuggestionColumnHeightForAngular__CachedResult: string = undefined;
    public getSuggestionColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionColumnHeightForAngular__CachedResult === undefined) {
            this.getSuggestionColumnHeightForAngular__CachedResult = null;
            this.getSuggestionColumnHeightForAngular__update();
        }
        return this.getSuggestionColumnHeightForAngular__CachedResult;
    }

    public getSuggestionColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionColumnHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionColumnHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionColumnHeightForAngular__update())
        )).then(__v => this.getSuggestionColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunPresent(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard3ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult === undefined) {
            this.getGuard3ConditionForAngular__CachedResult = null;
            this.getGuard3ConditionForAngular__update();
        }
        return this.getGuard3ConditionForAngular__CachedResult;
    }

    public getGuard3ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([]), () => this.getGuard3ConditionForAngular__update())
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFoundColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFoundColumnHeightForAngular__CachedResult: string = undefined;
    public getFoundColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFoundColumnHeightForAngular__CachedResult === undefined) {
            this.getFoundColumnHeightForAngular__CachedResult = null;
            this.getFoundColumnHeightForAngular__update();
        }
        return this.getFoundColumnHeightForAngular__CachedResult;
    }

    public getFoundColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getFoundColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getFoundColumnHeightForAngular__update' + this.computeHash([]), () => this.getFoundColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFoundColumnHeightForAngular__update' + this.computeHash([]), () => this.getFoundColumnHeightForAngular__update())
        )).then(__v => this.getFoundColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFoundColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFoundColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.parameterRows(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let parameterRow = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.resultRows(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let resultRow = array[index];
                {
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.machineRows(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let machineRow = array[index];
                {
                }
            }
        }
    }

    async initIt8Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.machineNames()));
            for(let index = 0; index < array.length; index++) {
                let tableMachine = array[index];
                {
                }
            }
        }
    }

    async initIt17Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.suggestionParameters((await GemListUtil.toArraySync((await this.getOptimizationRequests()))), this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let suggestedName = array[index];
                {
                }
            }
        }
    }

    async initGemTableHeader16Cols_1() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("Parameter")>0);
        /* add */(tmp_$.push("Current value")>0);
        /* add */(tmp_$.push("Suggested value")>0);
        this.gemTableHeader16Cols_1 = tmp_$;
        await this.initIt17Iterable();
    }

    async initGemTableHeader7Cols_0() {
        const tmp_$: Array<string> = <any>([]);
        /* add */(tmp_$.push("Machine")>0);
        /* add */(tmp_$.push("Energy (Wh)")>0);
        /* add */(tmp_$.push("Share of total energy (%)")>0);
        /* add */(tmp_$.push("Energy per generated package (Wh)")>0);
        /* add */(tmp_$.push("Overheating events")>0);
        this.gemTableHeader7Cols_0 = tmp_$;
        await this.initIt8Iterable();
        await this.initGemTableHeader16Cols_1();
    }

    async initSelectedGoal() {
        if (!this._selectedGoalSetExternally){
            this.setSelectedGoal("MAX_PACKAGES_PER_HOUR");
        }
        await this.initIt4Iterable();
        await this.initIt5Iterable();
        await this.initIt6Iterable();
        await this.initGemTableHeader7Cols_0();
    }

    async initKeepMHighBay01() {
        if (!this._keepMHighBay01SetExternally){
            this.setKeepMHighBay01(false);
        }
        await this.initSelectedGoal();
    }

    async initKeepMMultiProcessing01() {
        if (!this._keepMMultiProcessing01SetExternally){
            this.setKeepMMultiProcessing01(false);
        }
        await this.initKeepMHighBay01();
    }

    async initKeepMVacuumGripper01() {
        if (!this._keepMVacuumGripper01SetExternally){
            this.setKeepMVacuumGripper01(false);
        }
        await this.initKeepMMultiProcessing01();
    }

    async initKeepMConveyorBelt01() {
        if (!this._keepMConveyorBelt01SetExternally){
            this.setKeepMConveyorBelt01(false);
        }
        await this.initKeepMVacuumGripper01();
    }

    async initKeepMVacuumGripper02() {
        if (!this._keepMVacuumGripper02SetExternally){
            this.setKeepMVacuumGripper02(false);
        }
        await this.initKeepMConveyorBelt01();
    }

    async initKeepMSortingLine01() {
        if (!this._keepMSortingLine01SetExternally){
            this.setKeepMSortingLine01(false);
        }
        await this.initKeepMVacuumGripper02();
    }

    async initKeepG() {
        if (!this._keepGSetExternally){
            this.setKeepG(false);
        }
        await this.initKeepMSortingLine01();
    }

    async initOptimizationRequests() {
        if (!this._optimizationRequestsSetExternally){
            this.setOptimizationRequestsInternal((await GemListUtil.toArraySync((await FtdtManager.getOptimizationRequestList()))));
        }
        await this.initKeepG();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initOptimizationRequests();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_RunView_run_RoutingId != null){
                this.setRunInternal((await FtdtManager.getSimulationRunSure(this.gui_RunView_run_RoutingId)));
            } else {
                this.setRunInternal((await FtdtManager.simulationRunBuilder()));
            }
        }
        await this.initSimulationService();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new OptimizationRequest_subscribeManagerEvents());
        await this.initRun();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifyOptimizationRequestDeleted(gemId_$: number) {
        this.notifyOptimizationRequestsObservers();
    }

    public async notifyOptimizationRequestAdded(val_$: OptimizationRequest) {
        this.notifyOptimizationRequestsObservers();
    }
}
RunViewTOP["__class"] = "gui.RunViewTOP";
RunViewTOP["__interfaces"] = ["ftdt.FtdtObserver"];




