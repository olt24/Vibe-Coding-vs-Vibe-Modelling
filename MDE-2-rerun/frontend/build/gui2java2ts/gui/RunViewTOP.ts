/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { MachineResult } from 'ftdt/MachineResult';
import { SimulationRun } from 'ftdt/SimulationRun';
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

    /*private*/ _run: SimulationRun;

    _runSetExternally: boolean;

    public gui_RunView_run_RoutingId: number;

    /*private*/ _searched: boolean;

    _searchedSetExternally: boolean;

    /*private*/ _fixG: boolean;

    _fixGSetExternally: boolean;

    /*private*/ _fixSortingLine01: boolean;

    _fixSortingLine01SetExternally: boolean;

    /*private*/ _fixVacuumGripper02: boolean;

    _fixVacuumGripper02SetExternally: boolean;

    /*private*/ _fixConveyorBelt01: boolean;

    _fixConveyorBelt01SetExternally: boolean;

    /*private*/ _fixVacuumGripper01: boolean;

    _fixVacuumGripper01SetExternally: boolean;

    /*private*/ _fixMultiProcessing01: boolean;

    _fixMultiProcessing01SetExternally: boolean;

    /*private*/ _fixHighBay01: boolean;

    _fixHighBay01SetExternally: boolean;

    /*private*/ _shownGoal: number;

    _shownGoalSetExternally: boolean;

    /*private*/ _suggestionLoads: number;

    _suggestionLoadsSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_RunView_run_RoutingId === undefined) { this.gui_RunView_run_RoutingId = null; }
        if (this._searched === undefined) { this._searched = null; }
        this._searchedSetExternally = false;
        if (this._fixG === undefined) { this._fixG = null; }
        this._fixGSetExternally = false;
        if (this._fixSortingLine01 === undefined) { this._fixSortingLine01 = null; }
        this._fixSortingLine01SetExternally = false;
        if (this._fixVacuumGripper02 === undefined) { this._fixVacuumGripper02 = null; }
        this._fixVacuumGripper02SetExternally = false;
        if (this._fixConveyorBelt01 === undefined) { this._fixConveyorBelt01 = null; }
        this._fixConveyorBelt01SetExternally = false;
        if (this._fixVacuumGripper01 === undefined) { this._fixVacuumGripper01 = null; }
        this._fixVacuumGripper01SetExternally = false;
        if (this._fixMultiProcessing01 === undefined) { this._fixMultiProcessing01 = null; }
        this._fixMultiProcessing01SetExternally = false;
        if (this._fixHighBay01 === undefined) { this._fixHighBay01 = null; }
        this._fixHighBay01SetExternally = false;
        if (this._shownGoal === undefined) { this._shownGoal = null; }
        this._shownGoalSetExternally = false;
        if (this._suggestionLoads === undefined) { this._suggestionLoads = null; }
        this._suggestionLoadsSetExternally = false;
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

    public isSearched(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._searched;
    }

    private isSearchedForAngular__CachedResult: boolean = undefined;
    public isSearchedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isSearchedForAngular__CachedResult === undefined) {
            this.isSearchedForAngular__CachedResult = null;
            this.isSearchedForAngular__update();
        }
        return this.isSearchedForAngular__CachedResult;
    }

    public isSearchedForAngular__update(): void {
        
        Promise.resolve(this.isSearchedForAngular(
            this.createDomainObserverRegisterFunction('isSearchedForAngular__update' + this.computeHash([]), () => this.isSearchedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isSearchedForAngular__update' + this.computeHash([]), () => this.isSearchedForAngular__update())
        )).then(__v => this.isSearchedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isSearchedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isSearched(__regObsToDomainObj, __regObsToStateVar), "_searched");
    }

    public notifySearchedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_searched", "gui.RunView" + this.uniqueIdentifier);
        this.isSearchedForAngular__update();
    }

    public setSearched(val: boolean) {
        this._searchedSetExternally = true;
        this._searched = val;
        this.notifySearchedObservers();
    }

    setSearchedInternal(val: boolean) {
        this._searched = val;
    }

    public isFixG(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixG;
    }

    private isFixGForAngular__CachedResult: boolean = undefined;
    public isFixGForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixGForAngular__CachedResult === undefined) {
            this.isFixGForAngular__CachedResult = null;
            this.isFixGForAngular__update();
        }
        return this.isFixGForAngular__CachedResult;
    }

    public isFixGForAngular__update(): void {
        
        Promise.resolve(this.isFixGForAngular(
            this.createDomainObserverRegisterFunction('isFixGForAngular__update' + this.computeHash([]), () => this.isFixGForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixGForAngular__update' + this.computeHash([]), () => this.isFixGForAngular__update())
        )).then(__v => this.isFixGForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixGForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixG(__regObsToDomainObj, __regObsToStateVar), "_fixG");
    }

    public notifyFixGObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixG", "gui.RunView" + this.uniqueIdentifier);
        this.isFixGForAngular__update();
    }

    public setFixG(val: boolean) {
        this._fixGSetExternally = true;
        this._fixG = val;
        this.notifyFixGObservers();
    }

    setFixGInternal(val: boolean) {
        this._fixG = val;
    }

    public isFixSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixSortingLine01;
    }

    private isFixSortingLine01ForAngular__CachedResult: boolean = undefined;
    public isFixSortingLine01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixSortingLine01ForAngular__CachedResult === undefined) {
            this.isFixSortingLine01ForAngular__CachedResult = null;
            this.isFixSortingLine01ForAngular__update();
        }
        return this.isFixSortingLine01ForAngular__CachedResult;
    }

    public isFixSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.isFixSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('isFixSortingLine01ForAngular__update' + this.computeHash([]), () => this.isFixSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixSortingLine01ForAngular__update' + this.computeHash([]), () => this.isFixSortingLine01ForAngular__update())
        )).then(__v => this.isFixSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_fixSortingLine01");
    }

    public notifyFixSortingLine01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixSortingLine01", "gui.RunView" + this.uniqueIdentifier);
        this.isFixSortingLine01ForAngular__update();
    }

    public setFixSortingLine01(val: boolean) {
        this._fixSortingLine01SetExternally = true;
        this._fixSortingLine01 = val;
        this.notifyFixSortingLine01Observers();
    }

    setFixSortingLine01Internal(val: boolean) {
        this._fixSortingLine01 = val;
    }

    public isFixVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixVacuumGripper02;
    }

    private isFixVacuumGripper02ForAngular__CachedResult: boolean = undefined;
    public isFixVacuumGripper02ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixVacuumGripper02ForAngular__CachedResult === undefined) {
            this.isFixVacuumGripper02ForAngular__CachedResult = null;
            this.isFixVacuumGripper02ForAngular__update();
        }
        return this.isFixVacuumGripper02ForAngular__CachedResult;
    }

    public isFixVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.isFixVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('isFixVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isFixVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.isFixVacuumGripper02ForAngular__update())
        )).then(__v => this.isFixVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper02");
    }

    public notifyFixVacuumGripper02Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixVacuumGripper02", "gui.RunView" + this.uniqueIdentifier);
        this.isFixVacuumGripper02ForAngular__update();
    }

    public setFixVacuumGripper02(val: boolean) {
        this._fixVacuumGripper02SetExternally = true;
        this._fixVacuumGripper02 = val;
        this.notifyFixVacuumGripper02Observers();
    }

    setFixVacuumGripper02Internal(val: boolean) {
        this._fixVacuumGripper02 = val;
    }

    public isFixConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixConveyorBelt01;
    }

    private isFixConveyorBelt01ForAngular__CachedResult: boolean = undefined;
    public isFixConveyorBelt01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixConveyorBelt01ForAngular__CachedResult === undefined) {
            this.isFixConveyorBelt01ForAngular__CachedResult = null;
            this.isFixConveyorBelt01ForAngular__update();
        }
        return this.isFixConveyorBelt01ForAngular__CachedResult;
    }

    public isFixConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.isFixConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('isFixConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isFixConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.isFixConveyorBelt01ForAngular__update())
        )).then(__v => this.isFixConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_fixConveyorBelt01");
    }

    public notifyFixConveyorBelt01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixConveyorBelt01", "gui.RunView" + this.uniqueIdentifier);
        this.isFixConveyorBelt01ForAngular__update();
    }

    public setFixConveyorBelt01(val: boolean) {
        this._fixConveyorBelt01SetExternally = true;
        this._fixConveyorBelt01 = val;
        this.notifyFixConveyorBelt01Observers();
    }

    setFixConveyorBelt01Internal(val: boolean) {
        this._fixConveyorBelt01 = val;
    }

    public isFixVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixVacuumGripper01;
    }

    private isFixVacuumGripper01ForAngular__CachedResult: boolean = undefined;
    public isFixVacuumGripper01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixVacuumGripper01ForAngular__CachedResult === undefined) {
            this.isFixVacuumGripper01ForAngular__CachedResult = null;
            this.isFixVacuumGripper01ForAngular__update();
        }
        return this.isFixVacuumGripper01ForAngular__CachedResult;
    }

    public isFixVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.isFixVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('isFixVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isFixVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.isFixVacuumGripper01ForAngular__update())
        )).then(__v => this.isFixVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper01");
    }

    public notifyFixVacuumGripper01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixVacuumGripper01", "gui.RunView" + this.uniqueIdentifier);
        this.isFixVacuumGripper01ForAngular__update();
    }

    public setFixVacuumGripper01(val: boolean) {
        this._fixVacuumGripper01SetExternally = true;
        this._fixVacuumGripper01 = val;
        this.notifyFixVacuumGripper01Observers();
    }

    setFixVacuumGripper01Internal(val: boolean) {
        this._fixVacuumGripper01 = val;
    }

    public isFixMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixMultiProcessing01;
    }

    private isFixMultiProcessing01ForAngular__CachedResult: boolean = undefined;
    public isFixMultiProcessing01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixMultiProcessing01ForAngular__CachedResult === undefined) {
            this.isFixMultiProcessing01ForAngular__CachedResult = null;
            this.isFixMultiProcessing01ForAngular__update();
        }
        return this.isFixMultiProcessing01ForAngular__CachedResult;
    }

    public isFixMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.isFixMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('isFixMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isFixMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.isFixMultiProcessing01ForAngular__update())
        )).then(__v => this.isFixMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_fixMultiProcessing01");
    }

    public notifyFixMultiProcessing01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixMultiProcessing01", "gui.RunView" + this.uniqueIdentifier);
        this.isFixMultiProcessing01ForAngular__update();
    }

    public setFixMultiProcessing01(val: boolean) {
        this._fixMultiProcessing01SetExternally = true;
        this._fixMultiProcessing01 = val;
        this.notifyFixMultiProcessing01Observers();
    }

    setFixMultiProcessing01Internal(val: boolean) {
        this._fixMultiProcessing01 = val;
    }

    public isFixHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._fixHighBay01;
    }

    private isFixHighBay01ForAngular__CachedResult: boolean = undefined;
    public isFixHighBay01ForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isFixHighBay01ForAngular__CachedResult === undefined) {
            this.isFixHighBay01ForAngular__CachedResult = null;
            this.isFixHighBay01ForAngular__update();
        }
        return this.isFixHighBay01ForAngular__CachedResult;
    }

    public isFixHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.isFixHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('isFixHighBay01ForAngular__update' + this.computeHash([]), () => this.isFixHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('isFixHighBay01ForAngular__update' + this.computeHash([]), () => this.isFixHighBay01ForAngular__update())
        )).then(__v => this.isFixHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isFixHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isFixHighBay01(__regObsToDomainObj, __regObsToStateVar), "_fixHighBay01");
    }

    public notifyFixHighBay01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_fixHighBay01", "gui.RunView" + this.uniqueIdentifier);
        this.isFixHighBay01ForAngular__update();
    }

    public setFixHighBay01(val: boolean) {
        this._fixHighBay01SetExternally = true;
        this._fixHighBay01 = val;
        this.notifyFixHighBay01Observers();
    }

    setFixHighBay01Internal(val: boolean) {
        this._fixHighBay01 = val;
    }

    public getShownGoal(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._shownGoal;
    }

    private getShownGoalForAngular__CachedResult: number = undefined;
    public getShownGoalForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownGoalForAngular__CachedResult === undefined) {
            this.getShownGoalForAngular__CachedResult = null;
            this.getShownGoalForAngular__update();
        }
        return this.getShownGoalForAngular__CachedResult;
    }

    public getShownGoalForAngular__update(): void {
        
        Promise.resolve(this.getShownGoalForAngular(
            this.createDomainObserverRegisterFunction('getShownGoalForAngular__update' + this.computeHash([]), () => this.getShownGoalForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownGoalForAngular__update' + this.computeHash([]), () => this.getShownGoalForAngular__update())
        )).then(__v => this.getShownGoalForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getShownGoalForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getShownGoal(__regObsToDomainObj, __regObsToStateVar), "_shownGoal");
    }

    public notifyShownGoalObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_shownGoal", "gui.RunView" + this.uniqueIdentifier);
        this.getShownGoalForAngular__update();
    }

    public setShownGoal(val: number) {
        this._shownGoalSetExternally = true;
        this._shownGoal = val;
        this.notifyShownGoalObservers();
    }

    setShownGoalInternal(val: number) {
        this._shownGoal = val;
    }

    public getSuggestionLoads(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._suggestionLoads;
    }

    private getSuggestionLoadsForAngular__CachedResult: number = undefined;
    public getSuggestionLoadsForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionLoadsForAngular__CachedResult === undefined) {
            this.getSuggestionLoadsForAngular__CachedResult = null;
            this.getSuggestionLoadsForAngular__update();
        }
        return this.getSuggestionLoadsForAngular__CachedResult;
    }

    public getSuggestionLoadsForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionLoadsForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionLoadsForAngular__update' + this.computeHash([]), () => this.getSuggestionLoadsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionLoadsForAngular__update' + this.computeHash([]), () => this.getSuggestionLoadsForAngular__update())
        )).then(__v => this.getSuggestionLoadsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionLoadsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads");
    }

    public notifySuggestionLoadsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_suggestionLoads", "gui.RunView" + this.uniqueIdentifier);
        this.getSuggestionLoadsForAngular__update();
    }

    public setSuggestionLoads(val: number) {
        this._suggestionLoadsSetExternally = true;
        this._suggestionLoads = val;
        this.notifySuggestionLoadsObservers();
    }

    setSuggestionLoadsInternal(val: number) {
        this._suggestionLoads = val;
    }

    public isMissing(val_$_$0: SimulationRun, val_$_$1: boolean, 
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

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isMissing(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToStateVar(this.isSearched(__regObsToDomainObj, __regObsToStateVar), "_searched"), __regObsToDomainObj, __regObsToStateVar);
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

    public isFound(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getTitle(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitle(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    public isStillRunning(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunningNoticeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "This run is still running.";
        return val_$;
    }

    private getRunningNoticeValueForAngular__CachedResult: string = undefined;
    public getRunningNoticeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNoticeValueForAngular__CachedResult === undefined) {
            this.getRunningNoticeValueForAngular__CachedResult = null;
            this.getRunningNoticeValueForAngular__update();
        }
        return this.getRunningNoticeValueForAngular__CachedResult;
    }

    public getRunningNoticeValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningNoticeValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningNoticeValueForAngular__update' + this.computeHash([]), () => this.getRunningNoticeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNoticeValueForAngular__update' + this.computeHash([]), () => this.getRunningNoticeValueForAngular__update())
        )).then(__v => this.getRunningNoticeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNoticeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNoticeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isStillRunning(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    public getParameterTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getParameterTitleSizeForAngular__CachedResult: string = undefined;
    public getParameterTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterTitleSizeForAngular__CachedResult === undefined) {
            this.getParameterTitleSizeForAngular__CachedResult = null;
            this.getParameterTitleSizeForAngular__update();
        }
        return this.getParameterTitleSizeForAngular__CachedResult;
    }

    public getParameterTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getParameterTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getParameterTitleSizeForAngular__update' + this.computeHash([]), () => this.getParameterTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getParameterTitleSizeForAngular__update' + this.computeHash([]), () => this.getParameterTitleSizeForAngular__update())
        )).then(__v => this.getParameterTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getParameterTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getParameterLines(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getParameterValue(parameterLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = parameterLine;
        return val_$;
    }

    private getParameterValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getParameterValueForAngular__ChangeDetection(parameterLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getParameterValueForAngular__CachedResult.get([parameterLine]) === undefined) {
            this.getParameterValueForAngular__CachedResult.set([parameterLine], null);
            this.getParameterValueForAngular__update(parameterLine);
        }
        return this.getParameterValueForAngular__CachedResult.get([parameterLine]);
    }

    public getParameterValueForAngular__update(parameterLine: string): void {
        
        Promise.resolve(this.getParameterValueForAngular(parameterLine,
            this.createDomainObserverRegisterFunction('getParameterValueForAngular__update' + this.computeHash([parameterLine]), () => this.getParameterValueForAngular__update(parameterLine)),
            this.createStateVarObserverRegisterFunction('getParameterValueForAngular__update' + this.computeHash([parameterLine]), () => this.getParameterValueForAngular__update(parameterLine))
        )).then(__v => this.getParameterValueForAngular__CachedResult.set([parameterLine], __v === undefined ? null : __v));
    }

    /*private*/ getParameterValueForAngular(parameterLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getParameterValue(parameterLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getParameterLines(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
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
        const val_$: string = "auto";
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

    public getSuggestTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getSuggestTitleSizeForAngular__CachedResult: string = undefined;
    public getSuggestTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestTitleSizeForAngular__CachedResult === undefined) {
            this.getSuggestTitleSizeForAngular__CachedResult = null;
            this.getSuggestTitleSizeForAngular__update();
        }
        return this.getSuggestTitleSizeForAngular__CachedResult;
    }

    public getSuggestTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getSuggestTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getSuggestTitleSizeForAngular__update' + this.computeHash([]), () => this.getSuggestTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestTitleSizeForAngular__update' + this.computeHash([]), () => this.getSuggestTitleSizeForAngular__update())
        )).then(__v => this.getSuggestTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckGChecked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixG(__regObsToDomainObj, __regObsToStateVar), "_fixG");
        return val_$;
    }

    private getCheckGCheckedForAngular__CachedResult: boolean = undefined;
    public getCheckGCheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckGCheckedForAngular__CachedResult === undefined) {
            this.getCheckGCheckedForAngular__CachedResult = null;
            this.getCheckGCheckedForAngular__update();
        }
        return this.getCheckGCheckedForAngular__CachedResult;
    }

    public getCheckGCheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckGCheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckGCheckedForAngular__update' + this.computeHash([]), () => this.getCheckGCheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckGCheckedForAngular__update' + this.computeHash([]), () => this.getCheckGCheckedForAngular__update())
        )).then(__v => this.getCheckGCheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckGCheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckGChecked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckGChecked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckGChecked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckGChecked(conv_val_$);
        this.setFixG(val_$);
    }

    public getLabelGValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep g fixed";
        return val_$;
    }

    private getLabelGValueForAngular__CachedResult: string = undefined;
    public getLabelGValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelGValueForAngular__CachedResult === undefined) {
            this.getLabelGValueForAngular__CachedResult = null;
            this.getLabelGValueForAngular__update();
        }
        return this.getLabelGValueForAngular__CachedResult;
    }

    public getLabelGValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelGValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelGValueForAngular__update' + this.computeHash([]), () => this.getLabelGValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelGValueForAngular__update' + this.computeHash([]), () => this.getLabelGValueForAngular__update())
        )).then(__v => this.getLabelGValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelGValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelGValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelGWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelGWidthForAngular__CachedResult: string = undefined;
    public getLabelGWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelGWidthForAngular__CachedResult === undefined) {
            this.getLabelGWidthForAngular__CachedResult = null;
            this.getLabelGWidthForAngular__update();
        }
        return this.getLabelGWidthForAngular__CachedResult;
    }

    public getLabelGWidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelGWidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelGWidthForAngular__update' + this.computeHash([]), () => this.getLabelGWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelGWidthForAngular__update' + this.computeHash([]), () => this.getLabelGWidthForAngular__update())
        )).then(__v => this.getLabelGWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelGWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelGWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepGWidthForAngular__CachedResult: string = undefined;
    public getKeepGWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGWidthForAngular__CachedResult === undefined) {
            this.getKeepGWidthForAngular__CachedResult = null;
            this.getKeepGWidthForAngular__update();
        }
        return this.getKeepGWidthForAngular__CachedResult;
    }

    public getKeepGWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepGWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepGWidthForAngular__update' + this.computeHash([]), () => this.getKeepGWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGWidthForAngular__update' + this.computeHash([]), () => this.getKeepGWidthForAngular__update())
        )).then(__v => this.getKeepGWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepGVAlignForAngular__CachedResult: string = undefined;
    public getKeepGVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGVAlignForAngular__CachedResult === undefined) {
            this.getKeepGVAlignForAngular__CachedResult = null;
            this.getKeepGVAlignForAngular__update();
        }
        return this.getKeepGVAlignForAngular__CachedResult;
    }

    public getKeepGVAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepGVAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepGVAlignForAngular__update' + this.computeHash([]), () => this.getKeepGVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGVAlignForAngular__update' + this.computeHash([]), () => this.getKeepGVAlignForAngular__update())
        )).then(__v => this.getKeepGVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepGColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepGColGapForAngular__CachedResult: string = undefined;
    public getKeepGColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepGColGapForAngular__CachedResult === undefined) {
            this.getKeepGColGapForAngular__CachedResult = null;
            this.getKeepGColGapForAngular__update();
        }
        return this.getKeepGColGapForAngular__CachedResult;
    }

    public getKeepGColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepGColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepGColGapForAngular__update' + this.computeHash([]), () => this.getKeepGColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepGColGapForAngular__update' + this.computeHash([]), () => this.getKeepGColGapForAngular__update())
        )).then(__v => this.getKeepGColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepGColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepGColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckSortingLine01Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_fixSortingLine01");
        return val_$;
    }

    private getCheckSortingLine01CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckSortingLine01CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckSortingLine01CheckedForAngular__CachedResult === undefined) {
            this.getCheckSortingLine01CheckedForAngular__CachedResult = null;
            this.getCheckSortingLine01CheckedForAngular__update();
        }
        return this.getCheckSortingLine01CheckedForAngular__CachedResult;
    }

    public getCheckSortingLine01CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckSortingLine01CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckSortingLine01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckSortingLine01CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckSortingLine01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckSortingLine01CheckedForAngular__update())
        )).then(__v => this.getCheckSortingLine01CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckSortingLine01CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckSortingLine01Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckSortingLine01Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckSortingLine01Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckSortingLine01Checked(conv_val_$);
        this.setFixSortingLine01(val_$);
    }

    public getLabelSortingLine01Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of SortingLine01 fixed";
        return val_$;
    }

    private getLabelSortingLine01ValueForAngular__CachedResult: string = undefined;
    public getLabelSortingLine01ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelSortingLine01ValueForAngular__CachedResult === undefined) {
            this.getLabelSortingLine01ValueForAngular__CachedResult = null;
            this.getLabelSortingLine01ValueForAngular__update();
        }
        return this.getLabelSortingLine01ValueForAngular__CachedResult;
    }

    public getLabelSortingLine01ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelSortingLine01ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelSortingLine01ValueForAngular__update' + this.computeHash([]), () => this.getLabelSortingLine01ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelSortingLine01ValueForAngular__update' + this.computeHash([]), () => this.getLabelSortingLine01ValueForAngular__update())
        )).then(__v => this.getLabelSortingLine01ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelSortingLine01ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelSortingLine01Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelSortingLine01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelSortingLine01WidthForAngular__CachedResult: string = undefined;
    public getLabelSortingLine01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelSortingLine01WidthForAngular__CachedResult === undefined) {
            this.getLabelSortingLine01WidthForAngular__CachedResult = null;
            this.getLabelSortingLine01WidthForAngular__update();
        }
        return this.getLabelSortingLine01WidthForAngular__CachedResult;
    }

    public getLabelSortingLine01WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelSortingLine01WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelSortingLine01WidthForAngular__update' + this.computeHash([]), () => this.getLabelSortingLine01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelSortingLine01WidthForAngular__update' + this.computeHash([]), () => this.getLabelSortingLine01WidthForAngular__update())
        )).then(__v => this.getLabelSortingLine01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelSortingLine01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelSortingLine01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepSortingLine01WidthForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01WidthForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01WidthForAngular__CachedResult = null;
            this.getKeepSortingLine01WidthForAngular__update();
        }
        return this.getKeepSortingLine01WidthForAngular__CachedResult;
    }

    public getKeepSortingLine01WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01WidthForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01WidthForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01WidthForAngular__update())
        )).then(__v => this.getKeepSortingLine01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepSortingLine01VAlignForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01VAlignForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01VAlignForAngular__CachedResult = null;
            this.getKeepSortingLine01VAlignForAngular__update();
        }
        return this.getKeepSortingLine01VAlignForAngular__CachedResult;
    }

    public getKeepSortingLine01VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01VAlignForAngular__update())
        )).then(__v => this.getKeepSortingLine01VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepSortingLine01ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepSortingLine01ColGapForAngular__CachedResult: string = undefined;
    public getKeepSortingLine01ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepSortingLine01ColGapForAngular__CachedResult === undefined) {
            this.getKeepSortingLine01ColGapForAngular__CachedResult = null;
            this.getKeepSortingLine01ColGapForAngular__update();
        }
        return this.getKeepSortingLine01ColGapForAngular__CachedResult;
    }

    public getKeepSortingLine01ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepSortingLine01ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepSortingLine01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepSortingLine01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepSortingLine01ColGapForAngular__update())
        )).then(__v => this.getKeepSortingLine01ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepSortingLine01ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepSortingLine01ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckVacuumGripper02Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper02");
        return val_$;
    }

    private getCheckVacuumGripper02CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckVacuumGripper02CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckVacuumGripper02CheckedForAngular__CachedResult === undefined) {
            this.getCheckVacuumGripper02CheckedForAngular__CachedResult = null;
            this.getCheckVacuumGripper02CheckedForAngular__update();
        }
        return this.getCheckVacuumGripper02CheckedForAngular__CachedResult;
    }

    public getCheckVacuumGripper02CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckVacuumGripper02CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckVacuumGripper02CheckedForAngular__update' + this.computeHash([]), () => this.getCheckVacuumGripper02CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckVacuumGripper02CheckedForAngular__update' + this.computeHash([]), () => this.getCheckVacuumGripper02CheckedForAngular__update())
        )).then(__v => this.getCheckVacuumGripper02CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckVacuumGripper02CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckVacuumGripper02Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckVacuumGripper02Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckVacuumGripper02Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckVacuumGripper02Checked(conv_val_$);
        this.setFixVacuumGripper02(val_$);
    }

    public getLabelVacuumGripper02Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper02 fixed";
        return val_$;
    }

    private getLabelVacuumGripper02ValueForAngular__CachedResult: string = undefined;
    public getLabelVacuumGripper02ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelVacuumGripper02ValueForAngular__CachedResult === undefined) {
            this.getLabelVacuumGripper02ValueForAngular__CachedResult = null;
            this.getLabelVacuumGripper02ValueForAngular__update();
        }
        return this.getLabelVacuumGripper02ValueForAngular__CachedResult;
    }

    public getLabelVacuumGripper02ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelVacuumGripper02ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelVacuumGripper02ValueForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper02ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelVacuumGripper02ValueForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper02ValueForAngular__update())
        )).then(__v => this.getLabelVacuumGripper02ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelVacuumGripper02ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelVacuumGripper02Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelVacuumGripper02Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelVacuumGripper02WidthForAngular__CachedResult: string = undefined;
    public getLabelVacuumGripper02WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelVacuumGripper02WidthForAngular__CachedResult === undefined) {
            this.getLabelVacuumGripper02WidthForAngular__CachedResult = null;
            this.getLabelVacuumGripper02WidthForAngular__update();
        }
        return this.getLabelVacuumGripper02WidthForAngular__CachedResult;
    }

    public getLabelVacuumGripper02WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelVacuumGripper02WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelVacuumGripper02WidthForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper02WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelVacuumGripper02WidthForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper02WidthForAngular__update())
        )).then(__v => this.getLabelVacuumGripper02WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelVacuumGripper02WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelVacuumGripper02Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepVacuumGripper02WidthForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02WidthForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02WidthForAngular__CachedResult = null;
            this.getKeepVacuumGripper02WidthForAngular__update();
        }
        return this.getKeepVacuumGripper02WidthForAngular__CachedResult;
    }

    public getKeepVacuumGripper02WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02WidthForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02WidthForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02WidthForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepVacuumGripper02VAlignForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02VAlignForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02VAlignForAngular__CachedResult = null;
            this.getKeepVacuumGripper02VAlignForAngular__update();
        }
        return this.getKeepVacuumGripper02VAlignForAngular__CachedResult;
    }

    public getKeepVacuumGripper02VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02VAlignForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02VAlignForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02VAlignForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper02ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepVacuumGripper02ColGapForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper02ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper02ColGapForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper02ColGapForAngular__CachedResult = null;
            this.getKeepVacuumGripper02ColGapForAngular__update();
        }
        return this.getKeepVacuumGripper02ColGapForAngular__CachedResult;
    }

    public getKeepVacuumGripper02ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper02ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper02ColGapForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper02ColGapForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper02ColGapForAngular__update())
        )).then(__v => this.getKeepVacuumGripper02ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper02ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper02ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckConveyorBelt01Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_fixConveyorBelt01");
        return val_$;
    }

    private getCheckConveyorBelt01CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckConveyorBelt01CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckConveyorBelt01CheckedForAngular__CachedResult === undefined) {
            this.getCheckConveyorBelt01CheckedForAngular__CachedResult = null;
            this.getCheckConveyorBelt01CheckedForAngular__update();
        }
        return this.getCheckConveyorBelt01CheckedForAngular__CachedResult;
    }

    public getCheckConveyorBelt01CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckConveyorBelt01CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckConveyorBelt01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckConveyorBelt01CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckConveyorBelt01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckConveyorBelt01CheckedForAngular__update())
        )).then(__v => this.getCheckConveyorBelt01CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckConveyorBelt01CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckConveyorBelt01Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckConveyorBelt01Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckConveyorBelt01Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckConveyorBelt01Checked(conv_val_$);
        this.setFixConveyorBelt01(val_$);
    }

    public getLabelConveyorBelt01Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of ConveyorBelt01 fixed";
        return val_$;
    }

    private getLabelConveyorBelt01ValueForAngular__CachedResult: string = undefined;
    public getLabelConveyorBelt01ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelConveyorBelt01ValueForAngular__CachedResult === undefined) {
            this.getLabelConveyorBelt01ValueForAngular__CachedResult = null;
            this.getLabelConveyorBelt01ValueForAngular__update();
        }
        return this.getLabelConveyorBelt01ValueForAngular__CachedResult;
    }

    public getLabelConveyorBelt01ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelConveyorBelt01ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelConveyorBelt01ValueForAngular__update' + this.computeHash([]), () => this.getLabelConveyorBelt01ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelConveyorBelt01ValueForAngular__update' + this.computeHash([]), () => this.getLabelConveyorBelt01ValueForAngular__update())
        )).then(__v => this.getLabelConveyorBelt01ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelConveyorBelt01ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelConveyorBelt01Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelConveyorBelt01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelConveyorBelt01WidthForAngular__CachedResult: string = undefined;
    public getLabelConveyorBelt01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelConveyorBelt01WidthForAngular__CachedResult === undefined) {
            this.getLabelConveyorBelt01WidthForAngular__CachedResult = null;
            this.getLabelConveyorBelt01WidthForAngular__update();
        }
        return this.getLabelConveyorBelt01WidthForAngular__CachedResult;
    }

    public getLabelConveyorBelt01WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelConveyorBelt01WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelConveyorBelt01WidthForAngular__update' + this.computeHash([]), () => this.getLabelConveyorBelt01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelConveyorBelt01WidthForAngular__update' + this.computeHash([]), () => this.getLabelConveyorBelt01WidthForAngular__update())
        )).then(__v => this.getLabelConveyorBelt01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelConveyorBelt01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelConveyorBelt01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepConveyorBelt01WidthForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01WidthForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01WidthForAngular__CachedResult = null;
            this.getKeepConveyorBelt01WidthForAngular__update();
        }
        return this.getKeepConveyorBelt01WidthForAngular__CachedResult;
    }

    public getKeepConveyorBelt01WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01WidthForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01WidthForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01WidthForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepConveyorBelt01VAlignForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01VAlignForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01VAlignForAngular__CachedResult = null;
            this.getKeepConveyorBelt01VAlignForAngular__update();
        }
        return this.getKeepConveyorBelt01VAlignForAngular__CachedResult;
    }

    public getKeepConveyorBelt01VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01VAlignForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepConveyorBelt01ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepConveyorBelt01ColGapForAngular__CachedResult: string = undefined;
    public getKeepConveyorBelt01ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepConveyorBelt01ColGapForAngular__CachedResult === undefined) {
            this.getKeepConveyorBelt01ColGapForAngular__CachedResult = null;
            this.getKeepConveyorBelt01ColGapForAngular__update();
        }
        return this.getKeepConveyorBelt01ColGapForAngular__CachedResult;
    }

    public getKeepConveyorBelt01ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepConveyorBelt01ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepConveyorBelt01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepConveyorBelt01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepConveyorBelt01ColGapForAngular__update())
        )).then(__v => this.getKeepConveyorBelt01ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepConveyorBelt01ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepConveyorBelt01ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckVacuumGripper01Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_fixVacuumGripper01");
        return val_$;
    }

    private getCheckVacuumGripper01CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckVacuumGripper01CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckVacuumGripper01CheckedForAngular__CachedResult === undefined) {
            this.getCheckVacuumGripper01CheckedForAngular__CachedResult = null;
            this.getCheckVacuumGripper01CheckedForAngular__update();
        }
        return this.getCheckVacuumGripper01CheckedForAngular__CachedResult;
    }

    public getCheckVacuumGripper01CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckVacuumGripper01CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckVacuumGripper01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckVacuumGripper01CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckVacuumGripper01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckVacuumGripper01CheckedForAngular__update())
        )).then(__v => this.getCheckVacuumGripper01CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckVacuumGripper01CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckVacuumGripper01Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckVacuumGripper01Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckVacuumGripper01Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckVacuumGripper01Checked(conv_val_$);
        this.setFixVacuumGripper01(val_$);
    }

    public getLabelVacuumGripper01Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of VacuumGripper01 fixed";
        return val_$;
    }

    private getLabelVacuumGripper01ValueForAngular__CachedResult: string = undefined;
    public getLabelVacuumGripper01ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelVacuumGripper01ValueForAngular__CachedResult === undefined) {
            this.getLabelVacuumGripper01ValueForAngular__CachedResult = null;
            this.getLabelVacuumGripper01ValueForAngular__update();
        }
        return this.getLabelVacuumGripper01ValueForAngular__CachedResult;
    }

    public getLabelVacuumGripper01ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelVacuumGripper01ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelVacuumGripper01ValueForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper01ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelVacuumGripper01ValueForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper01ValueForAngular__update())
        )).then(__v => this.getLabelVacuumGripper01ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelVacuumGripper01ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelVacuumGripper01Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelVacuumGripper01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelVacuumGripper01WidthForAngular__CachedResult: string = undefined;
    public getLabelVacuumGripper01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelVacuumGripper01WidthForAngular__CachedResult === undefined) {
            this.getLabelVacuumGripper01WidthForAngular__CachedResult = null;
            this.getLabelVacuumGripper01WidthForAngular__update();
        }
        return this.getLabelVacuumGripper01WidthForAngular__CachedResult;
    }

    public getLabelVacuumGripper01WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelVacuumGripper01WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelVacuumGripper01WidthForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelVacuumGripper01WidthForAngular__update' + this.computeHash([]), () => this.getLabelVacuumGripper01WidthForAngular__update())
        )).then(__v => this.getLabelVacuumGripper01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelVacuumGripper01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelVacuumGripper01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepVacuumGripper01WidthForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01WidthForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01WidthForAngular__CachedResult = null;
            this.getKeepVacuumGripper01WidthForAngular__update();
        }
        return this.getKeepVacuumGripper01WidthForAngular__CachedResult;
    }

    public getKeepVacuumGripper01WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01WidthForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01WidthForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01WidthForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepVacuumGripper01VAlignForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01VAlignForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01VAlignForAngular__CachedResult = null;
            this.getKeepVacuumGripper01VAlignForAngular__update();
        }
        return this.getKeepVacuumGripper01VAlignForAngular__CachedResult;
    }

    public getKeepVacuumGripper01VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01VAlignForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepVacuumGripper01ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepVacuumGripper01ColGapForAngular__CachedResult: string = undefined;
    public getKeepVacuumGripper01ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepVacuumGripper01ColGapForAngular__CachedResult === undefined) {
            this.getKeepVacuumGripper01ColGapForAngular__CachedResult = null;
            this.getKeepVacuumGripper01ColGapForAngular__update();
        }
        return this.getKeepVacuumGripper01ColGapForAngular__CachedResult;
    }

    public getKeepVacuumGripper01ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepVacuumGripper01ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepVacuumGripper01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepVacuumGripper01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepVacuumGripper01ColGapForAngular__update())
        )).then(__v => this.getKeepVacuumGripper01ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepVacuumGripper01ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepVacuumGripper01ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckMultiProcessing01Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_fixMultiProcessing01");
        return val_$;
    }

    private getCheckMultiProcessing01CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckMultiProcessing01CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckMultiProcessing01CheckedForAngular__CachedResult === undefined) {
            this.getCheckMultiProcessing01CheckedForAngular__CachedResult = null;
            this.getCheckMultiProcessing01CheckedForAngular__update();
        }
        return this.getCheckMultiProcessing01CheckedForAngular__CachedResult;
    }

    public getCheckMultiProcessing01CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckMultiProcessing01CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckMultiProcessing01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckMultiProcessing01CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckMultiProcessing01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckMultiProcessing01CheckedForAngular__update())
        )).then(__v => this.getCheckMultiProcessing01CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckMultiProcessing01CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckMultiProcessing01Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckMultiProcessing01Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckMultiProcessing01Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckMultiProcessing01Checked(conv_val_$);
        this.setFixMultiProcessing01(val_$);
    }

    public getLabelMultiProcessing01Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of MultiProcessing01 fixed";
        return val_$;
    }

    private getLabelMultiProcessing01ValueForAngular__CachedResult: string = undefined;
    public getLabelMultiProcessing01ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelMultiProcessing01ValueForAngular__CachedResult === undefined) {
            this.getLabelMultiProcessing01ValueForAngular__CachedResult = null;
            this.getLabelMultiProcessing01ValueForAngular__update();
        }
        return this.getLabelMultiProcessing01ValueForAngular__CachedResult;
    }

    public getLabelMultiProcessing01ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelMultiProcessing01ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelMultiProcessing01ValueForAngular__update' + this.computeHash([]), () => this.getLabelMultiProcessing01ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelMultiProcessing01ValueForAngular__update' + this.computeHash([]), () => this.getLabelMultiProcessing01ValueForAngular__update())
        )).then(__v => this.getLabelMultiProcessing01ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelMultiProcessing01ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelMultiProcessing01Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelMultiProcessing01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelMultiProcessing01WidthForAngular__CachedResult: string = undefined;
    public getLabelMultiProcessing01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelMultiProcessing01WidthForAngular__CachedResult === undefined) {
            this.getLabelMultiProcessing01WidthForAngular__CachedResult = null;
            this.getLabelMultiProcessing01WidthForAngular__update();
        }
        return this.getLabelMultiProcessing01WidthForAngular__CachedResult;
    }

    public getLabelMultiProcessing01WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelMultiProcessing01WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelMultiProcessing01WidthForAngular__update' + this.computeHash([]), () => this.getLabelMultiProcessing01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelMultiProcessing01WidthForAngular__update' + this.computeHash([]), () => this.getLabelMultiProcessing01WidthForAngular__update())
        )).then(__v => this.getLabelMultiProcessing01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelMultiProcessing01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelMultiProcessing01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepMultiProcessing01WidthForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01WidthForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01WidthForAngular__CachedResult = null;
            this.getKeepMultiProcessing01WidthForAngular__update();
        }
        return this.getKeepMultiProcessing01WidthForAngular__CachedResult;
    }

    public getKeepMultiProcessing01WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01WidthForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01WidthForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01WidthForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepMultiProcessing01VAlignForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01VAlignForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01VAlignForAngular__CachedResult = null;
            this.getKeepMultiProcessing01VAlignForAngular__update();
        }
        return this.getKeepMultiProcessing01VAlignForAngular__CachedResult;
    }

    public getKeepMultiProcessing01VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01VAlignForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepMultiProcessing01ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepMultiProcessing01ColGapForAngular__CachedResult: string = undefined;
    public getKeepMultiProcessing01ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepMultiProcessing01ColGapForAngular__CachedResult === undefined) {
            this.getKeepMultiProcessing01ColGapForAngular__CachedResult = null;
            this.getKeepMultiProcessing01ColGapForAngular__update();
        }
        return this.getKeepMultiProcessing01ColGapForAngular__CachedResult;
    }

    public getKeepMultiProcessing01ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepMultiProcessing01ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepMultiProcessing01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepMultiProcessing01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepMultiProcessing01ColGapForAngular__update())
        )).then(__v => this.getKeepMultiProcessing01ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepMultiProcessing01ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepMultiProcessing01ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCheckHighBay01Checked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isFixHighBay01(__regObsToDomainObj, __regObsToStateVar), "_fixHighBay01");
        return val_$;
    }

    private getCheckHighBay01CheckedForAngular__CachedResult: boolean = undefined;
    public getCheckHighBay01CheckedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCheckHighBay01CheckedForAngular__CachedResult === undefined) {
            this.getCheckHighBay01CheckedForAngular__CachedResult = null;
            this.getCheckHighBay01CheckedForAngular__update();
        }
        return this.getCheckHighBay01CheckedForAngular__CachedResult;
    }

    public getCheckHighBay01CheckedForAngular__update(): void {
        
        Promise.resolve(this.getCheckHighBay01CheckedForAngular(
            this.createDomainObserverRegisterFunction('getCheckHighBay01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckHighBay01CheckedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCheckHighBay01CheckedForAngular__update' + this.computeHash([]), () => this.getCheckHighBay01CheckedForAngular__update())
        )).then(__v => this.getCheckHighBay01CheckedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCheckHighBay01CheckedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getCheckHighBay01Checked(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertCheckHighBay01Checked(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setCheckHighBay01Checked(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertCheckHighBay01Checked(conv_val_$);
        this.setFixHighBay01(val_$);
    }

    public getLabelHighBay01Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "keep m of HighBay01 fixed";
        return val_$;
    }

    private getLabelHighBay01ValueForAngular__CachedResult: string = undefined;
    public getLabelHighBay01ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelHighBay01ValueForAngular__CachedResult === undefined) {
            this.getLabelHighBay01ValueForAngular__CachedResult = null;
            this.getLabelHighBay01ValueForAngular__update();
        }
        return this.getLabelHighBay01ValueForAngular__CachedResult;
    }

    public getLabelHighBay01ValueForAngular__update(): void {
        
        Promise.resolve(this.getLabelHighBay01ValueForAngular(
            this.createDomainObserverRegisterFunction('getLabelHighBay01ValueForAngular__update' + this.computeHash([]), () => this.getLabelHighBay01ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelHighBay01ValueForAngular__update' + this.computeHash([]), () => this.getLabelHighBay01ValueForAngular__update())
        )).then(__v => this.getLabelHighBay01ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelHighBay01ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelHighBay01Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelHighBay01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLabelHighBay01WidthForAngular__CachedResult: string = undefined;
    public getLabelHighBay01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelHighBay01WidthForAngular__CachedResult === undefined) {
            this.getLabelHighBay01WidthForAngular__CachedResult = null;
            this.getLabelHighBay01WidthForAngular__update();
        }
        return this.getLabelHighBay01WidthForAngular__CachedResult;
    }

    public getLabelHighBay01WidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelHighBay01WidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelHighBay01WidthForAngular__update' + this.computeHash([]), () => this.getLabelHighBay01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelHighBay01WidthForAngular__update' + this.computeHash([]), () => this.getLabelHighBay01WidthForAngular__update())
        )).then(__v => this.getLabelHighBay01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelHighBay01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelHighBay01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeepHighBay01WidthForAngular__CachedResult: string = undefined;
    public getKeepHighBay01WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01WidthForAngular__CachedResult === undefined) {
            this.getKeepHighBay01WidthForAngular__CachedResult = null;
            this.getKeepHighBay01WidthForAngular__update();
        }
        return this.getKeepHighBay01WidthForAngular__CachedResult;
    }

    public getKeepHighBay01WidthForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01WidthForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01WidthForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01WidthForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01WidthForAngular__update())
        )).then(__v => this.getKeepHighBay01WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01VAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getKeepHighBay01VAlignForAngular__CachedResult: string = undefined;
    public getKeepHighBay01VAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01VAlignForAngular__CachedResult === undefined) {
            this.getKeepHighBay01VAlignForAngular__CachedResult = null;
            this.getKeepHighBay01VAlignForAngular__update();
        }
        return this.getKeepHighBay01VAlignForAngular__CachedResult;
    }

    public getKeepHighBay01VAlignForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01VAlignForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01VAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01VAlignForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01VAlignForAngular__update())
        )).then(__v => this.getKeepHighBay01VAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01VAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01VAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeepHighBay01ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getKeepHighBay01ColGapForAngular__CachedResult: string = undefined;
    public getKeepHighBay01ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeepHighBay01ColGapForAngular__CachedResult === undefined) {
            this.getKeepHighBay01ColGapForAngular__CachedResult = null;
            this.getKeepHighBay01ColGapForAngular__update();
        }
        return this.getKeepHighBay01ColGapForAngular__CachedResult;
    }

    public getKeepHighBay01ColGapForAngular__update(): void {
        
        Promise.resolve(this.getKeepHighBay01ColGapForAngular(
            this.createDomainObserverRegisterFunction('getKeepHighBay01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeepHighBay01ColGapForAngular__update' + this.computeHash([]), () => this.getKeepHighBay01ColGapForAngular__update())
        )).then(__v => this.getKeepHighBay01ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeepHighBay01ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeepHighBay01ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFixRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getFixRowHeightForAngular__CachedResult: string = undefined;
    public getFixRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFixRowHeightForAngular__CachedResult === undefined) {
            this.getFixRowHeightForAngular__CachedResult = null;
            this.getFixRowHeightForAngular__update();
        }
        return this.getFixRowHeightForAngular__CachedResult;
    }

    public getFixRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getFixRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getFixRowHeightForAngular__update' + this.computeHash([]), () => this.getFixRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFixRowHeightForAngular__update' + this.computeHash([]), () => this.getFixRowHeightForAngular__update())
        )).then(__v => this.getFixRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFixRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFixRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFixRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getFixRowWrapForAngular__CachedResult: string = undefined;
    public getFixRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFixRowWrapForAngular__CachedResult === undefined) {
            this.getFixRowWrapForAngular__CachedResult = null;
            this.getFixRowWrapForAngular__update();
        }
        return this.getFixRowWrapForAngular__CachedResult;
    }

    public getFixRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getFixRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getFixRowWrapForAngular__update' + this.computeHash([]), () => this.getFixRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFixRowWrapForAngular__update' + this.computeHash([]), () => this.getFixRowWrapForAngular__update())
        )).then(__v => this.getFixRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFixRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFixRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFixRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.5rem";
        return val_$;
    }

    private getFixRowColGapForAngular__CachedResult: string = undefined;
    public getFixRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFixRowColGapForAngular__CachedResult === undefined) {
            this.getFixRowColGapForAngular__CachedResult = null;
            this.getFixRowColGapForAngular__update();
        }
        return this.getFixRowColGapForAngular__CachedResult;
    }

    public getFixRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getFixRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getFixRowColGapForAngular__update' + this.computeHash([]), () => this.getFixRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFixRowColGapForAngular__update' + this.computeHash([]), () => this.getFixRowColGapForAngular__update())
        )).then(__v => this.getFixRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFixRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFixRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFixRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getFixRowRowGapForAngular__CachedResult: string = undefined;
    public getFixRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFixRowRowGapForAngular__CachedResult === undefined) {
            this.getFixRowRowGapForAngular__CachedResult = null;
            this.getFixRowRowGapForAngular__update();
        }
        return this.getFixRowRowGapForAngular__CachedResult;
    }

    public getFixRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFixRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFixRowRowGapForAngular__update' + this.computeHash([]), () => this.getFixRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFixRowRowGapForAngular__update' + this.computeHash([]), () => this.getFixRowRowGapForAngular__update())
        )).then(__v => this.getFixRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFixRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFixRowRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getSuggestButtonWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getSuggestButtonWidthForAngular__CachedResult: string = undefined;
    public getSuggestButtonWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestButtonWidthForAngular__CachedResult === undefined) {
            this.getSuggestButtonWidthForAngular__CachedResult = null;
            this.getSuggestButtonWidthForAngular__update();
        }
        return this.getSuggestButtonWidthForAngular__CachedResult;
    }

    public getSuggestButtonWidthForAngular__update(): void {
        
        Promise.resolve(this.getSuggestButtonWidthForAngular(
            this.createDomainObserverRegisterFunction('getSuggestButtonWidthForAngular__update' + this.computeHash([]), () => this.getSuggestButtonWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestButtonWidthForAngular__update' + this.computeHash([]), () => this.getSuggestButtonWidthForAngular__update())
        )).then(__v => this.getSuggestButtonWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestButtonWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestButtonWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async suggestButtonLeftClick(event_$: void) {
        if (await this.requestSuggestions() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.requestSuggestions()));
        }
    }

    public hasSuggestions(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public showMostPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getPackagesButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Most packages per hour";
        return val_$;
    }

    private getPackagesButtonLabelForAngular__CachedResult: string = undefined;
    public getPackagesButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesButtonLabelForAngular__CachedResult === undefined) {
            this.getPackagesButtonLabelForAngular__CachedResult = null;
            this.getPackagesButtonLabelForAngular__update();
        }
        return this.getPackagesButtonLabelForAngular__CachedResult;
    }

    public getPackagesButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getPackagesButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getPackagesButtonLabelForAngular__update' + this.computeHash([]), () => this.getPackagesButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesButtonLabelForAngular__update' + this.computeHash([]), () => this.getPackagesButtonLabelForAngular__update())
        )).then(__v => this.getPackagesButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackagesButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackagesButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public packagesButtonLeftClick(event_$: void) {
        if (this.showMostPackages() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showMostPackages());
        }
    }

    public showLeastEnergy(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getEnergyButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per hour";
        return val_$;
    }

    private getEnergyButtonLabelForAngular__CachedResult: string = undefined;
    public getEnergyButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyButtonLabelForAngular__CachedResult === undefined) {
            this.getEnergyButtonLabelForAngular__CachedResult = null;
            this.getEnergyButtonLabelForAngular__update();
        }
        return this.getEnergyButtonLabelForAngular__CachedResult;
    }

    public getEnergyButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getEnergyButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getEnergyButtonLabelForAngular__update' + this.computeHash([]), () => this.getEnergyButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyButtonLabelForAngular__update' + this.computeHash([]), () => this.getEnergyButtonLabelForAngular__update())
        )).then(__v => this.getEnergyButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public energyButtonLeftClick(event_$: void) {
        if (this.showLeastEnergy() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showLeastEnergy());
        }
    }

    public showLeastEnergyPerPackage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getPerPackageButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Least energy per package";
        return val_$;
    }

    private getPerPackageButtonLabelForAngular__CachedResult: string = undefined;
    public getPerPackageButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerPackageButtonLabelForAngular__CachedResult === undefined) {
            this.getPerPackageButtonLabelForAngular__CachedResult = null;
            this.getPerPackageButtonLabelForAngular__update();
        }
        return this.getPerPackageButtonLabelForAngular__CachedResult;
    }

    public getPerPackageButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getPerPackageButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getPerPackageButtonLabelForAngular__update' + this.computeHash([]), () => this.getPerPackageButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerPackageButtonLabelForAngular__update' + this.computeHash([]), () => this.getPerPackageButtonLabelForAngular__update())
        )).then(__v => this.getPerPackageButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPerPackageButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPerPackageButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public perPackageButtonLeftClick(event_$: void) {
        if (this.showLeastEnergyPerPackage() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showLeastEnergyPerPackage());
        }
    }

    public getGoalRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getGoalRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getGoalRowColGapForAngular__CachedResult: string = undefined;
    public getGoalRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoalRowColGapForAngular__CachedResult === undefined) {
            this.getGoalRowColGapForAngular__CachedResult = null;
            this.getGoalRowColGapForAngular__update();
        }
        return this.getGoalRowColGapForAngular__CachedResult;
    }

    public getGoalRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getGoalRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getGoalRowColGapForAngular__update' + this.computeHash([]), () => this.getGoalRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoalRowColGapForAngular__update' + this.computeHash([]), () => this.getGoalRowColGapForAngular__update())
        )).then(__v => this.getGoalRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoalRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoalRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoalText(val_$_$0: number, 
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
        const val_$: string = this.getGoalText(__regObsToStateVar(this.getShownGoal(__regObsToDomainObj, __regObsToStateVar), "_shownGoal"), __regObsToDomainObj, __regObsToStateVar);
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

    public hasFreeParameters(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getHeadParameterValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Parameter";
        return val_$;
    }

    private getHeadParameterValueForAngular__CachedResult: string = undefined;
    public getHeadParameterValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadParameterValueForAngular__CachedResult === undefined) {
            this.getHeadParameterValueForAngular__CachedResult = null;
            this.getHeadParameterValueForAngular__update();
        }
        return this.getHeadParameterValueForAngular__CachedResult;
    }

    public getHeadParameterValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadParameterValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadParameterValueForAngular__update' + this.computeHash([]), () => this.getHeadParameterValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadParameterValueForAngular__update' + this.computeHash([]), () => this.getHeadParameterValueForAngular__update())
        )).then(__v => this.getHeadParameterValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadParameterValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadParameterValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadCurrentValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "current";
        return val_$;
    }

    private getHeadCurrentValueForAngular__CachedResult: string = undefined;
    public getHeadCurrentValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadCurrentValueForAngular__CachedResult === undefined) {
            this.getHeadCurrentValueForAngular__CachedResult = null;
            this.getHeadCurrentValueForAngular__update();
        }
        return this.getHeadCurrentValueForAngular__CachedResult;
    }

    public getHeadCurrentValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadCurrentValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadCurrentValueForAngular__update' + this.computeHash([]), () => this.getHeadCurrentValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadCurrentValueForAngular__update' + this.computeHash([]), () => this.getHeadCurrentValueForAngular__update())
        )).then(__v => this.getHeadCurrentValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadCurrentValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadCurrentValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadSuggestedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "suggested";
        return val_$;
    }

    private getHeadSuggestedValueForAngular__CachedResult: string = undefined;
    public getHeadSuggestedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadSuggestedValueForAngular__CachedResult === undefined) {
            this.getHeadSuggestedValueForAngular__CachedResult = null;
            this.getHeadSuggestedValueForAngular__update();
        }
        return this.getHeadSuggestedValueForAngular__CachedResult;
    }

    public getHeadSuggestedValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadSuggestedValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadSuggestedValueForAngular__update' + this.computeHash([]), () => this.getHeadSuggestedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadSuggestedValueForAngular__update' + this.computeHash([]), () => this.getHeadSuggestedValueForAngular__update())
        )).then(__v => this.getHeadSuggestedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadSuggestedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadSuggestedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFreeParameters(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<string> {
        return null;
    }

    public getCellFreeValue(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = free;
        return val_$;
    }

    private getCellFreeValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellFreeValueForAngular__ChangeDetection(free: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellFreeValueForAngular__CachedResult.get([free]) === undefined) {
            this.getCellFreeValueForAngular__CachedResult.set([free], null);
            this.getCellFreeValueForAngular__update(free);
        }
        return this.getCellFreeValueForAngular__CachedResult.get([free]);
    }

    public getCellFreeValueForAngular__update(free: string): void {
        
        Promise.resolve(this.getCellFreeValueForAngular(free,
            this.createDomainObserverRegisterFunction('getCellFreeValueForAngular__update' + this.computeHash([free]), () => this.getCellFreeValueForAngular__update(free)),
            this.createStateVarObserverRegisterFunction('getCellFreeValueForAngular__update' + this.computeHash([free]), () => this.getCellFreeValueForAngular__update(free))
        )).then(__v => this.getCellFreeValueForAngular__CachedResult.set([free], __v === undefined ? null : __v));
    }

    /*private*/ getCellFreeValueForAngular(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCellFreeValue(free, __regObsToDomainObj, __regObsToStateVar);
    }

    public getCurrentText(val_$_$0: SimulationRun, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCellCurrentValue(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getCurrentText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), free, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellCurrentValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellCurrentValueForAngular__ChangeDetection(free: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellCurrentValueForAngular__CachedResult.get([free]) === undefined) {
            this.getCellCurrentValueForAngular__CachedResult.set([free], null);
            this.getCellCurrentValueForAngular__update(free);
        }
        return this.getCellCurrentValueForAngular__CachedResult.get([free]);
    }

    public getCellCurrentValueForAngular__update(free: string): void {
        
        Promise.resolve(this.getCellCurrentValueForAngular(free,
            this.createDomainObserverRegisterFunction('getCellCurrentValueForAngular__update' + this.computeHash([free]), () => this.getCellCurrentValueForAngular__update(free)),
            this.createStateVarObserverRegisterFunction('getCellCurrentValueForAngular__update' + this.computeHash([free]), () => this.getCellCurrentValueForAngular__update(free))
        )).then(__v => this.getCellCurrentValueForAngular__CachedResult.set([free], __v === undefined ? null : __v));
    }

    /*private*/ getCellCurrentValueForAngular(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCellCurrentValue(free, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getSuggestedText(val_$_$0: number, val_$_$1: number, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCellSuggestedValue(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getSuggestedText(__regObsToStateVar(this.getShownGoal(__regObsToDomainObj, __regObsToStateVar), "_shownGoal"), __regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads"), free, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellSuggestedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellSuggestedValueForAngular__ChangeDetection(free: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellSuggestedValueForAngular__CachedResult.get([free]) === undefined) {
            this.getCellSuggestedValueForAngular__CachedResult.set([free], null);
            this.getCellSuggestedValueForAngular__update(free);
        }
        return this.getCellSuggestedValueForAngular__CachedResult.get([free]);
    }

    public getCellSuggestedValueForAngular__update(free: string): void {
        
        Promise.resolve(this.getCellSuggestedValueForAngular(free,
            this.createDomainObserverRegisterFunction('getCellSuggestedValueForAngular__update' + this.computeHash([free]), () => this.getCellSuggestedValueForAngular__update(free)),
            this.createStateVarObserverRegisterFunction('getCellSuggestedValueForAngular__update' + this.computeHash([free]), () => this.getCellSuggestedValueForAngular__update(free))
        )).then(__v => this.getCellSuggestedValueForAngular__CachedResult.set([free], __v === undefined ? null : __v));
    }

    /*private*/ async getCellSuggestedValueForAngular(free: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCellSuggestedValue(free, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt11Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getFreeParameters(__regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasFreeParameters(__regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard6ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard6ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard6ConditionForAngular__CachedResult === undefined) {
            this.getGuard6ConditionForAngular__CachedResult = null;
            this.getGuard6ConditionForAngular__update();
        }
        return this.getGuard6ConditionForAngular__CachedResult;
    }

    public getGuard6ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard6ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard6ConditionForAngular__update' + this.computeHash([]), () => this.getGuard6ConditionForAngular__update())
        )).then(__v => this.getGuard6ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard6ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard6Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isEverythingFixed(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNothingTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Everything is kept fixed: there is nothing to change.";
        return val_$;
    }

    private getNothingTextValueForAngular__CachedResult: string = undefined;
    public getNothingTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNothingTextValueForAngular__CachedResult === undefined) {
            this.getNothingTextValueForAngular__CachedResult = null;
            this.getNothingTextValueForAngular__update();
        }
        return this.getNothingTextValueForAngular__CachedResult;
    }

    public getNothingTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNothingTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNothingTextValueForAngular__update' + this.computeHash([]), () => this.getNothingTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNothingTextValueForAngular__update' + this.computeHash([]), () => this.getNothingTextValueForAngular__update())
        )).then(__v => this.getNothingTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNothingTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNothingTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard13Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isEverythingFixed(__regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard13ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard13ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard13ConditionForAngular__CachedResult === undefined) {
            this.getGuard13ConditionForAngular__CachedResult = null;
            this.getGuard13ConditionForAngular__update();
        }
        return this.getGuard13ConditionForAngular__CachedResult;
    }

    public getGuard13ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard13ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard13ConditionForAngular__update' + this.computeHash([]), () => this.getGuard13ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard13ConditionForAngular__update' + this.computeHash([]), () => this.getGuard13ConditionForAngular__update())
        )).then(__v => this.getGuard13ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard13ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard13Condition(__regObsToDomainObj, __regObsToStateVar);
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

    public getUseButtonWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18rem";
        return val_$;
    }

    private getUseButtonWidthForAngular__CachedResult: string = undefined;
    public getUseButtonWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUseButtonWidthForAngular__CachedResult === undefined) {
            this.getUseButtonWidthForAngular__CachedResult = null;
            this.getUseButtonWidthForAngular__update();
        }
        return this.getUseButtonWidthForAngular__CachedResult;
    }

    public getUseButtonWidthForAngular__update(): void {
        
        Promise.resolve(this.getUseButtonWidthForAngular(
            this.createDomainObserverRegisterFunction('getUseButtonWidthForAngular__update' + this.computeHash([]), () => this.getUseButtonWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUseButtonWidthForAngular__update' + this.computeHash([]), () => this.getUseButtonWidthForAngular__update())
        )).then(__v => this.getUseButtonWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUseButtonWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUseButtonWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async useButtonLeftClick(event_$: void) {
        if (await this.useValues() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.useValues()));
        }
    }

    public getSuggestionPanelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSuggestionPanelHeightForAngular__CachedResult: string = undefined;
    public getSuggestionPanelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionPanelHeightForAngular__CachedResult === undefined) {
            this.getSuggestionPanelHeightForAngular__CachedResult = null;
            this.getSuggestionPanelHeightForAngular__update();
        }
        return this.getSuggestionPanelHeightForAngular__CachedResult;
    }

    public getSuggestionPanelHeightForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionPanelHeightForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionPanelHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionPanelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionPanelHeightForAngular__update' + this.computeHash([]), () => this.getSuggestionPanelHeightForAngular__update())
        )).then(__v => this.getSuggestionPanelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionPanelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionPanelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSuggestionPanelRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getSuggestionPanelRowGapForAngular__CachedResult: string = undefined;
    public getSuggestionPanelRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSuggestionPanelRowGapForAngular__CachedResult === undefined) {
            this.getSuggestionPanelRowGapForAngular__CachedResult = null;
            this.getSuggestionPanelRowGapForAngular__update();
        }
        return this.getSuggestionPanelRowGapForAngular__CachedResult;
    }

    public getSuggestionPanelRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSuggestionPanelRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSuggestionPanelRowGapForAngular__update' + this.computeHash([]), () => this.getSuggestionPanelRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSuggestionPanelRowGapForAngular__update' + this.computeHash([]), () => this.getSuggestionPanelRowGapForAngular__update())
        )).then(__v => this.getSuggestionPanelRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSuggestionPanelRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSuggestionPanelRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasSuggestions(__regObsToStateVar(this.getSuggestionLoads(__regObsToDomainObj, __regObsToStateVar), "_suggestionLoads"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard5ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard5ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard5ConditionForAngular__CachedResult === undefined) {
            this.getGuard5ConditionForAngular__CachedResult = null;
            this.getGuard5ConditionForAngular__update();
        }
        return this.getGuard5ConditionForAngular__CachedResult;
    }

    public getGuard5ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard5ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([]), () => this.getGuard5ConditionForAngular__update())
        )).then(__v => this.getGuard5ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard5ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard5Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public isFinished(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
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

    public getResultTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getResultTitleSizeForAngular__CachedResult: string = undefined;
    public getResultTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultTitleSizeForAngular__CachedResult === undefined) {
            this.getResultTitleSizeForAngular__CachedResult = null;
            this.getResultTitleSizeForAngular__update();
        }
        return this.getResultTitleSizeForAngular__CachedResult;
    }

    public getResultTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getResultTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getResultTitleSizeForAngular__update' + this.computeHash([]), () => this.getResultTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultTitleSizeForAngular__update' + this.computeHash([]), () => this.getResultTitleSizeForAngular__update())
        )).then(__v => this.getResultTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getResultLines(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getResultValue(resultLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = resultLine;
        return val_$;
    }

    private getResultValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getResultValueForAngular__ChangeDetection(resultLine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultValueForAngular__CachedResult.get([resultLine]) === undefined) {
            this.getResultValueForAngular__CachedResult.set([resultLine], null);
            this.getResultValueForAngular__update(resultLine);
        }
        return this.getResultValueForAngular__CachedResult.get([resultLine]);
    }

    public getResultValueForAngular__update(resultLine: string): void {
        
        Promise.resolve(this.getResultValueForAngular(resultLine,
            this.createDomainObserverRegisterFunction('getResultValueForAngular__update' + this.computeHash([resultLine]), () => this.getResultValueForAngular__update(resultLine)),
            this.createStateVarObserverRegisterFunction('getResultValueForAngular__update' + this.computeHash([resultLine]), () => this.getResultValueForAngular__update(resultLine))
        )).then(__v => this.getResultValueForAngular__CachedResult.set([resultLine], __v === undefined ? null : __v));
    }

    /*private*/ getResultValueForAngular(resultLine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultValue(resultLine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt15Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getResultLines(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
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

    public getResultListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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
        const val_$: string = "Machines";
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

    public getMachineTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getMachineTitleSizeForAngular__CachedResult: string = undefined;
    public getMachineTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineTitleSizeForAngular__CachedResult === undefined) {
            this.getMachineTitleSizeForAngular__CachedResult = null;
            this.getMachineTitleSizeForAngular__update();
        }
        return this.getMachineTitleSizeForAngular__CachedResult;
    }

    public getMachineTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getMachineTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getMachineTitleSizeForAngular__update' + this.computeHash([]), () => this.getMachineTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineTitleSizeForAngular__update' + this.computeHash([]), () => this.getMachineTitleSizeForAngular__update())
        )).then(__v => this.getMachineTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getHeadMachineValueForAngular__CachedResult: string = undefined;
    public getHeadMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadMachineValueForAngular__CachedResult === undefined) {
            this.getHeadMachineValueForAngular__CachedResult = null;
            this.getHeadMachineValueForAngular__update();
        }
        return this.getHeadMachineValueForAngular__CachedResult;
    }

    public getHeadMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadMachineValueForAngular__update' + this.computeHash([]), () => this.getHeadMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadMachineValueForAngular__update' + this.computeHash([]), () => this.getHeadMachineValueForAngular__update())
        )).then(__v => this.getHeadMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadEnergyValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "energy (Wh)";
        return val_$;
    }

    private getHeadEnergyValueForAngular__CachedResult: string = undefined;
    public getHeadEnergyValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadEnergyValueForAngular__CachedResult === undefined) {
            this.getHeadEnergyValueForAngular__CachedResult = null;
            this.getHeadEnergyValueForAngular__update();
        }
        return this.getHeadEnergyValueForAngular__CachedResult;
    }

    public getHeadEnergyValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadEnergyValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadEnergyValueForAngular__update' + this.computeHash([]), () => this.getHeadEnergyValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadEnergyValueForAngular__update' + this.computeHash([]), () => this.getHeadEnergyValueForAngular__update())
        )).then(__v => this.getHeadEnergyValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadEnergyValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadEnergyValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadShareValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "share (%)";
        return val_$;
    }

    private getHeadShareValueForAngular__CachedResult: string = undefined;
    public getHeadShareValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadShareValueForAngular__CachedResult === undefined) {
            this.getHeadShareValueForAngular__CachedResult = null;
            this.getHeadShareValueForAngular__update();
        }
        return this.getHeadShareValueForAngular__CachedResult;
    }

    public getHeadShareValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadShareValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadShareValueForAngular__update' + this.computeHash([]), () => this.getHeadShareValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadShareValueForAngular__update' + this.computeHash([]), () => this.getHeadShareValueForAngular__update())
        )).then(__v => this.getHeadShareValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadShareValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadShareValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadPerPackageValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "energy per package (Wh)";
        return val_$;
    }

    private getHeadPerPackageValueForAngular__CachedResult: string = undefined;
    public getHeadPerPackageValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadPerPackageValueForAngular__CachedResult === undefined) {
            this.getHeadPerPackageValueForAngular__CachedResult = null;
            this.getHeadPerPackageValueForAngular__update();
        }
        return this.getHeadPerPackageValueForAngular__CachedResult;
    }

    public getHeadPerPackageValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadPerPackageValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadPerPackageValueForAngular__update' + this.computeHash([]), () => this.getHeadPerPackageValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadPerPackageValueForAngular__update' + this.computeHash([]), () => this.getHeadPerPackageValueForAngular__update())
        )).then(__v => this.getHeadPerPackageValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadPerPackageValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadPerPackageValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadOverheatingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "overheating events";
        return val_$;
    }

    private getHeadOverheatingValueForAngular__CachedResult: string = undefined;
    public getHeadOverheatingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadOverheatingValueForAngular__CachedResult === undefined) {
            this.getHeadOverheatingValueForAngular__CachedResult = null;
            this.getHeadOverheatingValueForAngular__update();
        }
        return this.getHeadOverheatingValueForAngular__CachedResult;
    }

    public getHeadOverheatingValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadOverheatingValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadOverheatingValueForAngular__update' + this.computeHash([]), () => this.getHeadOverheatingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadOverheatingValueForAngular__update' + this.computeHash([]), () => this.getHeadOverheatingValueForAngular__update())
        )).then(__v => this.getHeadOverheatingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadOverheatingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadOverheatingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadStepsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "processedSteps";
        return val_$;
    }

    private getHeadStepsValueForAngular__CachedResult: string = undefined;
    public getHeadStepsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadStepsValueForAngular__CachedResult === undefined) {
            this.getHeadStepsValueForAngular__CachedResult = null;
            this.getHeadStepsValueForAngular__update();
        }
        return this.getHeadStepsValueForAngular__CachedResult;
    }

    public getHeadStepsValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadStepsValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadStepsValueForAngular__update' + this.computeHash([]), () => this.getHeadStepsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadStepsValueForAngular__update' + this.computeHash([]), () => this.getHeadStepsValueForAngular__update())
        )).then(__v => this.getHeadStepsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadStepsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadStepsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getMachineRows(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineResult>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getMachineName(val_$_$0: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCellMachineValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = this.getMachineName(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellMachineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellMachineValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellMachineValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellMachineValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellMachineValueForAngular__update(machine);
        }
        return this.getCellMachineValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellMachineValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellMachineValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellMachineValueForAngular__update' + this.computeHash([machine]), () => this.getCellMachineValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellMachineValueForAngular__update' + this.computeHash([machine]), () => this.getCellMachineValueForAngular__update(machine))
        )).then(__v => this.getCellMachineValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCellMachineValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return this.getCellMachineValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyText(val_$_$0: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCellEnergyValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = this.getEnergyText(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellEnergyValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellEnergyValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellEnergyValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellEnergyValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellEnergyValueForAngular__update(machine);
        }
        return this.getCellEnergyValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellEnergyValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellEnergyValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellEnergyValueForAngular__update' + this.computeHash([machine]), () => this.getCellEnergyValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellEnergyValueForAngular__update' + this.computeHash([machine]), () => this.getCellEnergyValueForAngular__update(machine))
        )).then(__v => this.getCellEnergyValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCellEnergyValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return this.getCellEnergyValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getShareText(val_$_$0: SimulationRun, val_$_$1: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public async getCellShareValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = await this.getShareText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellShareValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellShareValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellShareValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellShareValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellShareValueForAngular__update(machine);
        }
        return this.getCellShareValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellShareValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellShareValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellShareValueForAngular__update' + this.computeHash([machine]), () => this.getCellShareValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellShareValueForAngular__update' + this.computeHash([machine]), () => this.getCellShareValueForAngular__update(machine))
        )).then(__v => this.getCellShareValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getCellShareValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(machine);
        return await this.getCellShareValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPerPackageText(val_$_$0: SimulationRun, val_$_$1: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        __regObsToDomainObj(val_$_$1);
        return null;
    }

    public getCellPerPackageValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = this.getPerPackageText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellPerPackageValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellPerPackageValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellPerPackageValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellPerPackageValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellPerPackageValueForAngular__update(machine);
        }
        return this.getCellPerPackageValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellPerPackageValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellPerPackageValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellPerPackageValueForAngular__update' + this.computeHash([machine]), () => this.getCellPerPackageValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellPerPackageValueForAngular__update' + this.computeHash([machine]), () => this.getCellPerPackageValueForAngular__update(machine))
        )).then(__v => this.getCellPerPackageValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCellPerPackageValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return this.getCellPerPackageValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatingText(val_$_$0: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCellOverheatingValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = this.getOverheatingText(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellOverheatingValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellOverheatingValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellOverheatingValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellOverheatingValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellOverheatingValueForAngular__update(machine);
        }
        return this.getCellOverheatingValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellOverheatingValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellOverheatingValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellOverheatingValueForAngular__update' + this.computeHash([machine]), () => this.getCellOverheatingValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellOverheatingValueForAngular__update' + this.computeHash([machine]), () => this.getCellOverheatingValueForAngular__update(machine))
        )).then(__v => this.getCellOverheatingValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCellOverheatingValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return this.getCellOverheatingValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStepsText(val_$_$0: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCellStepsValue(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        if (false){
            return null;
        }
        const val_$: string = this.getStepsText(machine, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCellStepsValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCellStepsValueForAngular__ChangeDetection(machine: MachineResult): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCellStepsValueForAngular__CachedResult.get([machine.getGemId()]) === undefined) {
            this.getCellStepsValueForAngular__CachedResult.set([machine.getGemId()], null);
            this.getCellStepsValueForAngular__update(machine);
        }
        return this.getCellStepsValueForAngular__CachedResult.get([machine.getGemId()]);
    }

    public getCellStepsValueForAngular__update(machine: MachineResult): void {
        
        Promise.resolve(this.getCellStepsValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getCellStepsValueForAngular__update' + this.computeHash([machine]), () => this.getCellStepsValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getCellStepsValueForAngular__update' + this.computeHash([machine]), () => this.getCellStepsValueForAngular__update(machine))
        )).then(__v => this.getCellStepsValueForAngular__CachedResult.set([machine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCellStepsValueForAngular(machine: MachineResult, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(machine);
        return this.getCellStepsValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt23Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineResult>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineRows(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt23IterableForAngular__CachedResult: Array<MachineResult> = undefined;
    public getIt23IterableForAngular__ChangeDetection(): Array<MachineResult> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt23IterableForAngular__CachedResult === undefined) {
            this.getIt23IterableForAngular__CachedResult = null;
            this.getIt23IterableForAngular__update();
        }
        return this.getIt23IterableForAngular__CachedResult;
    }

    public getIt23IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt23IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt23IterableForAngular__update' + this.computeHash([]), () => this.getIt23IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt23IterableForAngular__update' + this.computeHash([]), () => this.getIt23IterableForAngular__update())
        )).then(__v => this.getIt23IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt23IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MachineResult>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt23Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public async getMostOverheatedText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMostOverheatedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMostOverheatedText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMostOverheatedValueForAngular__CachedResult: string = undefined;
    public getMostOverheatedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMostOverheatedValueForAngular__CachedResult === undefined) {
            this.getMostOverheatedValueForAngular__CachedResult = null;
            this.getMostOverheatedValueForAngular__update();
        }
        return this.getMostOverheatedValueForAngular__CachedResult;
    }

    public getMostOverheatedValueForAngular__update(): void {
        
        Promise.resolve(this.getMostOverheatedValueForAngular(
            this.createDomainObserverRegisterFunction('getMostOverheatedValueForAngular__update' + this.computeHash([]), () => this.getMostOverheatedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMostOverheatedValueForAngular__update' + this.computeHash([]), () => this.getMostOverheatedValueForAngular__update())
        )).then(__v => this.getMostOverheatedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMostOverheatedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMostOverheatedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Charts";
        return val_$;
    }

    private getChartTitleValueForAngular__CachedResult: string = undefined;
    public getChartTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartTitleValueForAngular__CachedResult === undefined) {
            this.getChartTitleValueForAngular__CachedResult = null;
            this.getChartTitleValueForAngular__update();
        }
        return this.getChartTitleValueForAngular__CachedResult;
    }

    public getChartTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getChartTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getChartTitleValueForAngular__update' + this.computeHash([]), () => this.getChartTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartTitleValueForAngular__update' + this.computeHash([]), () => this.getChartTitleValueForAngular__update())
        )).then(__v => this.getChartTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getChartTitleSizeForAngular__CachedResult: string = undefined;
    public getChartTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartTitleSizeForAngular__CachedResult === undefined) {
            this.getChartTitleSizeForAngular__CachedResult = null;
            this.getChartTitleSizeForAngular__update();
        }
        return this.getChartTitleSizeForAngular__CachedResult;
    }

    public getChartTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getChartTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getChartTitleSizeForAngular__update' + this.computeHash([]), () => this.getChartTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartTitleSizeForAngular__update' + this.computeHash([]), () => this.getChartTitleSizeForAngular__update())
        )).then(__v => this.getChartTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOverheatingData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getOverheatingChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.getOverheatingData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getOverheatingChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getOverheatingChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatingChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getOverheatingChartMinValueForAngular__CachedResult: number = undefined;
    public getOverheatingChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingChartMinValueForAngular__CachedResult === undefined) {
            this.getOverheatingChartMinValueForAngular__CachedResult = null;
            this.getOverheatingChartMinValueForAngular__update();
        }
        return this.getOverheatingChartMinValueForAngular__CachedResult;
    }

    public getOverheatingChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingChartMinValueForAngular__update' + this.computeHash([]), () => this.getOverheatingChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingChartMinValueForAngular__update' + this.computeHash([]), () => this.getOverheatingChartMinValueForAngular__update())
        )).then(__v => this.getOverheatingChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getOverheatingChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatingChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getOverheatingChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getOverheatingChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingChartShowConfigForAngular__CachedResult === undefined) {
            this.getOverheatingChartShowConfigForAngular__CachedResult = null;
            this.getOverheatingChartShowConfigForAngular__update();
        }
        return this.getOverheatingChartShowConfigForAngular__CachedResult;
    }

    public getOverheatingChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingChartShowConfigForAngular__update' + this.computeHash([]), () => this.getOverheatingChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingChartShowConfigForAngular__update' + this.computeHash([]), () => this.getOverheatingChartShowConfigForAngular__update())
        )).then(__v => this.getOverheatingChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getOverheatingChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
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

    public getOverheatingCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getOverheatingCardWidthForAngular__CachedResult: string = undefined;
    public getOverheatingCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingCardWidthForAngular__CachedResult === undefined) {
            this.getOverheatingCardWidthForAngular__CachedResult = null;
            this.getOverheatingCardWidthForAngular__update();
        }
        return this.getOverheatingCardWidthForAngular__CachedResult;
    }

    public getOverheatingCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingCardWidthForAngular__update' + this.computeHash([]), () => this.getOverheatingCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingCardWidthForAngular__update' + this.computeHash([]), () => this.getOverheatingCardWidthForAngular__update())
        )).then(__v => this.getOverheatingCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatingCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getPerHourData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getPerHourChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.getPerHourData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPerHourChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getPerHourChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerHourChartDataForAngular__CachedResult === undefined) {
            this.getPerHourChartDataForAngular__CachedResult = null;
            this.getPerHourChartDataForAngular__update();
        }
        return this.getPerHourChartDataForAngular__CachedResult;
    }

    public getPerHourChartDataForAngular__update(): void {
        
        Promise.resolve(this.getPerHourChartDataForAngular(
            this.createDomainObserverRegisterFunction('getPerHourChartDataForAngular__update' + this.computeHash([]), () => this.getPerHourChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerHourChartDataForAngular__update' + this.computeHash([]), () => this.getPerHourChartDataForAngular__update())
        )).then(__v => this.getPerHourChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPerHourChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getPerHourChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPerHourChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getPerHourChartMinValueForAngular__CachedResult: number = undefined;
    public getPerHourChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerHourChartMinValueForAngular__CachedResult === undefined) {
            this.getPerHourChartMinValueForAngular__CachedResult = null;
            this.getPerHourChartMinValueForAngular__update();
        }
        return this.getPerHourChartMinValueForAngular__CachedResult;
    }

    public getPerHourChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getPerHourChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getPerHourChartMinValueForAngular__update' + this.computeHash([]), () => this.getPerHourChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerHourChartMinValueForAngular__update' + this.computeHash([]), () => this.getPerHourChartMinValueForAngular__update())
        )).then(__v => this.getPerHourChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPerHourChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getPerHourChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPerHourChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getPerHourChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getPerHourChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerHourChartShowConfigForAngular__CachedResult === undefined) {
            this.getPerHourChartShowConfigForAngular__CachedResult = null;
            this.getPerHourChartShowConfigForAngular__update();
        }
        return this.getPerHourChartShowConfigForAngular__CachedResult;
    }

    public getPerHourChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getPerHourChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getPerHourChartShowConfigForAngular__update' + this.computeHash([]), () => this.getPerHourChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerHourChartShowConfigForAngular__update' + this.computeHash([]), () => this.getPerHourChartShowConfigForAngular__update())
        )).then(__v => this.getPerHourChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPerHourChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getPerHourChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPerHourCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages per simulated hour";
        return val_$;
    }

    private getPerHourCardTitleForAngular__CachedResult: string = undefined;
    public getPerHourCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerHourCardTitleForAngular__CachedResult === undefined) {
            this.getPerHourCardTitleForAngular__CachedResult = null;
            this.getPerHourCardTitleForAngular__update();
        }
        return this.getPerHourCardTitleForAngular__CachedResult;
    }

    public getPerHourCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getPerHourCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getPerHourCardTitleForAngular__update' + this.computeHash([]), () => this.getPerHourCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerHourCardTitleForAngular__update' + this.computeHash([]), () => this.getPerHourCardTitleForAngular__update())
        )).then(__v => this.getPerHourCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPerHourCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPerHourCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPerHourCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getPerHourCardWidthForAngular__CachedResult: string = undefined;
    public getPerHourCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPerHourCardWidthForAngular__CachedResult === undefined) {
            this.getPerHourCardWidthForAngular__CachedResult = null;
            this.getPerHourCardWidthForAngular__update();
        }
        return this.getPerHourCardWidthForAngular__CachedResult;
    }

    public getPerHourCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getPerHourCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getPerHourCardWidthForAngular__update' + this.computeHash([]), () => this.getPerHourCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPerHourCardWidthForAngular__update' + this.computeHash([]), () => this.getPerHourCardWidthForAngular__update())
        )).then(__v => this.getPerHourCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPerHourCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPerHourCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getThroughputData(val_$_$0: SimulationRun, 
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
        const val_$: GemBarChartData = await this.getThroughputData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    public getThroughputChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getThroughputChartMinValueForAngular__CachedResult: number = undefined;
    public getThroughputChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputChartMinValueForAngular__CachedResult === undefined) {
            this.getThroughputChartMinValueForAngular__CachedResult = null;
            this.getThroughputChartMinValueForAngular__update();
        }
        return this.getThroughputChartMinValueForAngular__CachedResult;
    }

    public getThroughputChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputChartMinValueForAngular__update' + this.computeHash([]), () => this.getThroughputChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputChartMinValueForAngular__update' + this.computeHash([]), () => this.getThroughputChartMinValueForAngular__update())
        )).then(__v => this.getThroughputChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getThroughputChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getThroughputChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getThroughputChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputChartShowConfigForAngular__CachedResult === undefined) {
            this.getThroughputChartShowConfigForAngular__CachedResult = null;
            this.getThroughputChartShowConfigForAngular__update();
        }
        return this.getThroughputChartShowConfigForAngular__CachedResult;
    }

    public getThroughputChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getThroughputChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getThroughputChartShowConfigForAngular__update' + this.computeHash([]), () => this.getThroughputChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputChartShowConfigForAngular__update' + this.computeHash([]), () => this.getThroughputChartShowConfigForAngular__update())
        )).then(__v => this.getThroughputChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getThroughputChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Throughput (packages/h)";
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

    public getThroughputCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getThroughputCardWidthForAngular__CachedResult: string = undefined;
    public getThroughputCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputCardWidthForAngular__CachedResult === undefined) {
            this.getThroughputCardWidthForAngular__CachedResult = null;
            this.getThroughputCardWidthForAngular__update();
        }
        return this.getThroughputCardWidthForAngular__CachedResult;
    }

    public getThroughputCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getThroughputCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getThroughputCardWidthForAngular__update' + this.computeHash([]), () => this.getThroughputCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputCardWidthForAngular__update' + this.computeHash([]), () => this.getThroughputCardWidthForAngular__update())
        )).then(__v => this.getThroughputCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getPackageTimeData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getPackageTimeChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.getPackageTimeData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPackageTimeChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getPackageTimeChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTimeChartDataForAngular__CachedResult === undefined) {
            this.getPackageTimeChartDataForAngular__CachedResult = null;
            this.getPackageTimeChartDataForAngular__update();
        }
        return this.getPackageTimeChartDataForAngular__CachedResult;
    }

    public getPackageTimeChartDataForAngular__update(): void {
        
        Promise.resolve(this.getPackageTimeChartDataForAngular(
            this.createDomainObserverRegisterFunction('getPackageTimeChartDataForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTimeChartDataForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartDataForAngular__update())
        )).then(__v => this.getPackageTimeChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPackageTimeChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getPackageTimeChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageTimeChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getPackageTimeChartMinValueForAngular__CachedResult: number = undefined;
    public getPackageTimeChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTimeChartMinValueForAngular__CachedResult === undefined) {
            this.getPackageTimeChartMinValueForAngular__CachedResult = null;
            this.getPackageTimeChartMinValueForAngular__update();
        }
        return this.getPackageTimeChartMinValueForAngular__CachedResult;
    }

    public getPackageTimeChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getPackageTimeChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getPackageTimeChartMinValueForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTimeChartMinValueForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartMinValueForAngular__update())
        )).then(__v => this.getPackageTimeChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageTimeChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getPackageTimeChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageTimeChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getPackageTimeChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getPackageTimeChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTimeChartShowConfigForAngular__CachedResult === undefined) {
            this.getPackageTimeChartShowConfigForAngular__CachedResult = null;
            this.getPackageTimeChartShowConfigForAngular__update();
        }
        return this.getPackageTimeChartShowConfigForAngular__CachedResult;
    }

    public getPackageTimeChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getPackageTimeChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getPackageTimeChartShowConfigForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTimeChartShowConfigForAngular__update' + this.computeHash([]), () => this.getPackageTimeChartShowConfigForAngular__update())
        )).then(__v => this.getPackageTimeChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageTimeChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getPackageTimeChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageTimeCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time per package (min)";
        return val_$;
    }

    private getPackageTimeCardTitleForAngular__CachedResult: string = undefined;
    public getPackageTimeCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTimeCardTitleForAngular__CachedResult === undefined) {
            this.getPackageTimeCardTitleForAngular__CachedResult = null;
            this.getPackageTimeCardTitleForAngular__update();
        }
        return this.getPackageTimeCardTitleForAngular__CachedResult;
    }

    public getPackageTimeCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getPackageTimeCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getPackageTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getPackageTimeCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getPackageTimeCardTitleForAngular__update())
        )).then(__v => this.getPackageTimeCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageTimeCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageTimeCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageTimeCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getPackageTimeCardWidthForAngular__CachedResult: string = undefined;
    public getPackageTimeCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageTimeCardWidthForAngular__CachedResult === undefined) {
            this.getPackageTimeCardWidthForAngular__CachedResult = null;
            this.getPackageTimeCardWidthForAngular__update();
        }
        return this.getPackageTimeCardWidthForAngular__CachedResult;
    }

    public getPackageTimeCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getPackageTimeCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getPackageTimeCardWidthForAngular__update' + this.computeHash([]), () => this.getPackageTimeCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageTimeCardWidthForAngular__update' + this.computeHash([]), () => this.getPackageTimeCardWidthForAngular__update())
        )).then(__v => this.getPackageTimeCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageTimeCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageTimeCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEnergyTimeData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getEnergyTimeChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        if (false){
            return null;
        }
        const val_$: GemLineChartData = await this.getEnergyTimeData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyTimeChartDataForAngular__CachedResult: GemLineChartData = undefined;
    public getEnergyTimeChartDataForAngular__ChangeDetection(): GemLineChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTimeChartDataForAngular__CachedResult === undefined) {
            this.getEnergyTimeChartDataForAngular__CachedResult = null;
            this.getEnergyTimeChartDataForAngular__update();
        }
        return this.getEnergyTimeChartDataForAngular__CachedResult;
    }

    public getEnergyTimeChartDataForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTimeChartDataForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTimeChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTimeChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartDataForAngular__update())
        )).then(__v => this.getEnergyTimeChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEnergyTimeChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemLineChartData> {
        return await this.getEnergyTimeChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTimeChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getEnergyTimeChartMinValueForAngular__CachedResult: number = undefined;
    public getEnergyTimeChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTimeChartMinValueForAngular__CachedResult === undefined) {
            this.getEnergyTimeChartMinValueForAngular__CachedResult = null;
            this.getEnergyTimeChartMinValueForAngular__update();
        }
        return this.getEnergyTimeChartMinValueForAngular__CachedResult;
    }

    public getEnergyTimeChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTimeChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTimeChartMinValueForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTimeChartMinValueForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartMinValueForAngular__update())
        )).then(__v => this.getEnergyTimeChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTimeChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getEnergyTimeChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTimeChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getEnergyTimeChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getEnergyTimeChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTimeChartShowConfigForAngular__CachedResult === undefined) {
            this.getEnergyTimeChartShowConfigForAngular__CachedResult = null;
            this.getEnergyTimeChartShowConfigForAngular__update();
        }
        return this.getEnergyTimeChartShowConfigForAngular__CachedResult;
    }

    public getEnergyTimeChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTimeChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTimeChartShowConfigForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTimeChartShowConfigForAngular__update' + this.computeHash([]), () => this.getEnergyTimeChartShowConfigForAngular__update())
        )).then(__v => this.getEnergyTimeChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTimeChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getEnergyTimeChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTimeCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Total energy over simulated time (Wh)";
        return val_$;
    }

    private getEnergyTimeCardTitleForAngular__CachedResult: string = undefined;
    public getEnergyTimeCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTimeCardTitleForAngular__CachedResult === undefined) {
            this.getEnergyTimeCardTitleForAngular__CachedResult = null;
            this.getEnergyTimeCardTitleForAngular__update();
        }
        return this.getEnergyTimeCardTitleForAngular__CachedResult;
    }

    public getEnergyTimeCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTimeCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyTimeCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTimeCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyTimeCardTitleForAngular__update())
        )).then(__v => this.getEnergyTimeCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTimeCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTimeCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTimeCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getEnergyTimeCardWidthForAngular__CachedResult: string = undefined;
    public getEnergyTimeCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTimeCardWidthForAngular__CachedResult === undefined) {
            this.getEnergyTimeCardWidthForAngular__CachedResult = null;
            this.getEnergyTimeCardWidthForAngular__update();
        }
        return this.getEnergyTimeCardWidthForAngular__CachedResult;
    }

    public getEnergyTimeCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTimeCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTimeCardWidthForAngular__update' + this.computeHash([]), () => this.getEnergyTimeCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTimeCardWidthForAngular__update' + this.computeHash([]), () => this.getEnergyTimeCardWidthForAngular__update())
        )).then(__v => this.getEnergyTimeCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTimeCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTimeCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getEnergyMachineData(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getEnergyMachineChartData(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        if (false){
            return null;
        }
        const val_$: GemBarChartData = await this.getEnergyMachineData(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyMachineChartDataForAngular__CachedResult: GemBarChartData = undefined;
    public getEnergyMachineChartDataForAngular__ChangeDetection(): GemBarChartData {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyMachineChartDataForAngular__CachedResult === undefined) {
            this.getEnergyMachineChartDataForAngular__CachedResult = null;
            this.getEnergyMachineChartDataForAngular__update();
        }
        return this.getEnergyMachineChartDataForAngular__CachedResult;
    }

    public getEnergyMachineChartDataForAngular__update(): void {
        
        Promise.resolve(this.getEnergyMachineChartDataForAngular(
            this.createDomainObserverRegisterFunction('getEnergyMachineChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartDataForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyMachineChartDataForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartDataForAngular__update())
        )).then(__v => this.getEnergyMachineChartDataForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getEnergyMachineChartDataForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<GemBarChartData> {
        return await this.getEnergyMachineChartData(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyMachineChartMinValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        if (false){
            return null;
        }
        const val_$: number = 0;
        return val_$;
    }

    private getEnergyMachineChartMinValueForAngular__CachedResult: number = undefined;
    public getEnergyMachineChartMinValueForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyMachineChartMinValueForAngular__CachedResult === undefined) {
            this.getEnergyMachineChartMinValueForAngular__CachedResult = null;
            this.getEnergyMachineChartMinValueForAngular__update();
        }
        return this.getEnergyMachineChartMinValueForAngular__CachedResult;
    }

    public getEnergyMachineChartMinValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyMachineChartMinValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyMachineChartMinValueForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartMinValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyMachineChartMinValueForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartMinValueForAngular__update())
        )).then(__v => this.getEnergyMachineChartMinValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyMachineChartMinValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this.getEnergyMachineChartMinValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyMachineChartShowConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getEnergyMachineChartShowConfigForAngular__CachedResult: boolean = undefined;
    public getEnergyMachineChartShowConfigForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyMachineChartShowConfigForAngular__CachedResult === undefined) {
            this.getEnergyMachineChartShowConfigForAngular__CachedResult = null;
            this.getEnergyMachineChartShowConfigForAngular__update();
        }
        return this.getEnergyMachineChartShowConfigForAngular__CachedResult;
    }

    public getEnergyMachineChartShowConfigForAngular__update(): void {
        
        Promise.resolve(this.getEnergyMachineChartShowConfigForAngular(
            this.createDomainObserverRegisterFunction('getEnergyMachineChartShowConfigForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartShowConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyMachineChartShowConfigForAngular__update' + this.computeHash([]), () => this.getEnergyMachineChartShowConfigForAngular__update())
        )).then(__v => this.getEnergyMachineChartShowConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyMachineChartShowConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getEnergyMachineChartShowConfig(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyMachineCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy per machine (Wh)";
        return val_$;
    }

    private getEnergyMachineCardTitleForAngular__CachedResult: string = undefined;
    public getEnergyMachineCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyMachineCardTitleForAngular__CachedResult === undefined) {
            this.getEnergyMachineCardTitleForAngular__CachedResult = null;
            this.getEnergyMachineCardTitleForAngular__update();
        }
        return this.getEnergyMachineCardTitleForAngular__CachedResult;
    }

    public getEnergyMachineCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getEnergyMachineCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getEnergyMachineCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyMachineCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyMachineCardTitleForAngular__update' + this.computeHash([]), () => this.getEnergyMachineCardTitleForAngular__update())
        )).then(__v => this.getEnergyMachineCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyMachineCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyMachineCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyMachineCardWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "34rem";
        return val_$;
    }

    private getEnergyMachineCardWidthForAngular__CachedResult: string = undefined;
    public getEnergyMachineCardWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyMachineCardWidthForAngular__CachedResult === undefined) {
            this.getEnergyMachineCardWidthForAngular__CachedResult = null;
            this.getEnergyMachineCardWidthForAngular__update();
        }
        return this.getEnergyMachineCardWidthForAngular__CachedResult;
    }

    public getEnergyMachineCardWidthForAngular__update(): void {
        
        Promise.resolve(this.getEnergyMachineCardWidthForAngular(
            this.createDomainObserverRegisterFunction('getEnergyMachineCardWidthForAngular__update' + this.computeHash([]), () => this.getEnergyMachineCardWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyMachineCardWidthForAngular__update' + this.computeHash([]), () => this.getEnergyMachineCardWidthForAngular__update())
        )).then(__v => this.getEnergyMachineCardWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyMachineCardWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyMachineCardWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getChartRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getChartRowColGapForAngular__CachedResult: string = undefined;
    public getChartRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartRowColGapForAngular__CachedResult === undefined) {
            this.getChartRowColGapForAngular__CachedResult = null;
            this.getChartRowColGapForAngular__update();
        }
        return this.getChartRowColGapForAngular__CachedResult;
    }

    public getChartRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getChartRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getChartRowColGapForAngular__update' + this.computeHash([]), () => this.getChartRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartRowColGapForAngular__update' + this.computeHash([]), () => this.getChartRowColGapForAngular__update())
        )).then(__v => this.getChartRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getChartRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getChartRowRowGapForAngular__CachedResult: string = undefined;
    public getChartRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChartRowRowGapForAngular__CachedResult === undefined) {
            this.getChartRowRowGapForAngular__CachedResult = null;
            this.getChartRowRowGapForAngular__update();
        }
        return this.getChartRowRowGapForAngular__CachedResult;
    }

    public getChartRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getChartRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getChartRowRowGapForAngular__update' + this.computeHash([]), () => this.getChartRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChartRowRowGapForAngular__update' + this.computeHash([]), () => this.getChartRowRowGapForAngular__update())
        )).then(__v => this.getChartRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChartRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChartRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getResultsHeightForAngular__CachedResult: string = undefined;
    public getResultsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsHeightForAngular__CachedResult === undefined) {
            this.getResultsHeightForAngular__CachedResult = null;
            this.getResultsHeightForAngular__update();
        }
        return this.getResultsHeightForAngular__CachedResult;
    }

    public getResultsHeightForAngular__update(): void {
        
        Promise.resolve(this.getResultsHeightForAngular(
            this.createDomainObserverRegisterFunction('getResultsHeightForAngular__update' + this.computeHash([]), () => this.getResultsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsHeightForAngular__update' + this.computeHash([]), () => this.getResultsHeightForAngular__update())
        )).then(__v => this.getResultsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getResultsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getResultsRowGapForAngular__CachedResult: string = undefined;
    public getResultsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsRowGapForAngular__CachedResult === undefined) {
            this.getResultsRowGapForAngular__CachedResult = null;
            this.getResultsRowGapForAngular__update();
        }
        return this.getResultsRowGapForAngular__CachedResult;
    }

    public getResultsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getResultsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getResultsRowGapForAngular__update' + this.computeHash([]), () => this.getResultsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsRowGapForAngular__update' + this.computeHash([]), () => this.getResultsRowGapForAngular__update())
        )).then(__v => this.getResultsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getResultsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard14Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isFinished(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard14ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard14ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard14ConditionForAngular__CachedResult === undefined) {
            this.getGuard14ConditionForAngular__CachedResult = null;
            this.getGuard14ConditionForAngular__update();
        }
        return this.getGuard14ConditionForAngular__CachedResult;
    }

    public getGuard14ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard14ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard14ConditionForAngular__update' + this.computeHash([]), () => this.getGuard14ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard14ConditionForAngular__update' + this.computeHash([]), () => this.getGuard14ConditionForAngular__update())
        )).then(__v => this.getGuard14ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard14ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard14Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunDetailsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunDetailsHeightForAngular__CachedResult: string = undefined;
    public getRunDetailsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDetailsHeightForAngular__CachedResult === undefined) {
            this.getRunDetailsHeightForAngular__CachedResult = null;
            this.getRunDetailsHeightForAngular__update();
        }
        return this.getRunDetailsHeightForAngular__CachedResult;
    }

    public getRunDetailsHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunDetailsHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunDetailsHeightForAngular__update' + this.computeHash([]), () => this.getRunDetailsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDetailsHeightForAngular__update' + this.computeHash([]), () => this.getRunDetailsHeightForAngular__update())
        )).then(__v => this.getRunDetailsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDetailsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDetailsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunDetailsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getRunDetailsRowGapForAngular__CachedResult: string = undefined;
    public getRunDetailsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDetailsRowGapForAngular__CachedResult === undefined) {
            this.getRunDetailsRowGapForAngular__CachedResult = null;
            this.getRunDetailsRowGapForAngular__update();
        }
        return this.getRunDetailsRowGapForAngular__CachedResult;
    }

    public getRunDetailsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunDetailsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunDetailsRowGapForAngular__update' + this.computeHash([]), () => this.getRunDetailsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDetailsRowGapForAngular__update' + this.computeHash([]), () => this.getRunDetailsRowGapForAngular__update())
        )).then(__v => this.getRunDetailsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDetailsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDetailsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isFound(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getParameterLines(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let parameterLine = array[index];
                {
                }
            }
        }
    }

    async initIt11Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getFreeParameters(this.getSuggestionLoads())));
            for(let index = 0; index < array.length; index++) {
                let free = array[index];
                {
                }
            }
        }
    }

    async initIt15Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getResultLines(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let resultLine = array[index];
                {
                }
            }
        }
    }

    async initIt23Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachineRows(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let machine = array[index];
                {
                }
            }
        }
    }

    async initSuggestionLoads() {
        if (!this._suggestionLoadsSetExternally){
            this.setSuggestionLoads(0);
        }
        await this.initIt4Iterable();
        await this.initIt11Iterable();
        await this.initIt15Iterable();
        await this.initIt23Iterable();
    }

    async initShownGoal() {
        if (!this._shownGoalSetExternally){
            this.setShownGoal(0);
        }
        await this.initSuggestionLoads();
    }

    async initFixHighBay01() {
        if (!this._fixHighBay01SetExternally){
            this.setFixHighBay01(false);
        }
        await this.initShownGoal();
    }

    async initFixMultiProcessing01() {
        if (!this._fixMultiProcessing01SetExternally){
            this.setFixMultiProcessing01(false);
        }
        await this.initFixHighBay01();
    }

    async initFixVacuumGripper01() {
        if (!this._fixVacuumGripper01SetExternally){
            this.setFixVacuumGripper01(false);
        }
        await this.initFixMultiProcessing01();
    }

    async initFixConveyorBelt01() {
        if (!this._fixConveyorBelt01SetExternally){
            this.setFixConveyorBelt01(false);
        }
        await this.initFixVacuumGripper01();
    }

    async initFixVacuumGripper02() {
        if (!this._fixVacuumGripper02SetExternally){
            this.setFixVacuumGripper02(false);
        }
        await this.initFixConveyorBelt01();
    }

    async initFixSortingLine01() {
        if (!this._fixSortingLine01SetExternally){
            this.setFixSortingLine01(false);
        }
        await this.initFixVacuumGripper02();
    }

    async initFixG() {
        if (!this._fixGSetExternally){
            this.setFixG(false);
        }
        await this.initFixSortingLine01();
    }

    async initSearched() {
        if (!this._searchedSetExternally){
            this.setSearched(false);
        }
        await this.initFixG();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_RunView_run_RoutingId != null){
                this.setRunInternal((await FtdtManager.getSimulationRunSure(this.gui_RunView_run_RoutingId)));
            } else {
                this.setRunInternal((await FtdtManager.simulationRunBuilder()));
            }
        }
        await this.initSearched();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public async destroy() {
    }
}
RunViewTOP["__class"] = "gui.RunViewTOP";



