/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { MachineState } from 'ftdt/MachineState';
import { SimPackage } from 'ftdt/SimPackage';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class LineSchematicTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = LineSchematicTOP.nextId++;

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
            let hash: number = LineSchematicTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.LineSchematic" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.LineSchematic" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _sortingLine01: MachineState;

    _sortingLine01SetExternally: boolean;

    /*private*/ _vacuumGripper02: MachineState;

    _vacuumGripper02SetExternally: boolean;

    /*private*/ _conveyorBelt01: MachineState;

    _conveyorBelt01SetExternally: boolean;

    /*private*/ _vacuumGripper01: MachineState;

    _vacuumGripper01SetExternally: boolean;

    /*private*/ _multiProcessing01: MachineState;

    _multiProcessing01SetExternally: boolean;

    /*private*/ _highBay01: MachineState;

    _highBay01SetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    /*private*/ _runActive: boolean;

    _runActiveSetExternally: boolean;

    public constructor() {
        if (this._sortingLine01 === undefined) { this._sortingLine01 = null; }
        this._sortingLine01SetExternally = false;
        if (this._vacuumGripper02 === undefined) { this._vacuumGripper02 = null; }
        this._vacuumGripper02SetExternally = false;
        if (this._conveyorBelt01 === undefined) { this._conveyorBelt01 = null; }
        this._conveyorBelt01SetExternally = false;
        if (this._vacuumGripper01 === undefined) { this._vacuumGripper01 = null; }
        this._vacuumGripper01SetExternally = false;
        if (this._multiProcessing01 === undefined) { this._multiProcessing01 = null; }
        this._multiProcessing01SetExternally = false;
        if (this._highBay01 === undefined) { this._highBay01 = null; }
        this._highBay01SetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this._runActive === undefined) { this._runActive = null; }
        this._runActiveSetExternally = false;
    }

    public getSortingLine01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._sortingLine01;
    }

    private getSortingLine01ForAngular__CachedResult: MachineState = undefined;
    public getSortingLine01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortingLine01ForAngular__CachedResult === undefined) {
            this.getSortingLine01ForAngular__CachedResult = null;
            this.getSortingLine01ForAngular__update();
        }
        return this.getSortingLine01ForAngular__CachedResult;
    }

    public getSortingLine01ForAngular__update(): void {
        
        Promise.resolve(this.getSortingLine01ForAngular(
            this.createDomainObserverRegisterFunction('getSortingLine01ForAngular__update' + this.computeHash([]), () => this.getSortingLine01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortingLine01ForAngular__update' + this.computeHash([]), () => this.getSortingLine01ForAngular__update())
        )).then(__v => this.getSortingLine01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortingLine01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01");
    }

    public notifySortingLine01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortingLine01", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getSortingLine01ForAngular__update();
    }

    public setSortingLine01(val: MachineState) {
        this._sortingLine01SetExternally = true;
        this._sortingLine01 = val;
        this.notifySortingLine01Observers();
    }

    setSortingLine01Internal(val: MachineState) {
        this._sortingLine01 = val;
    }

    public getVacuumGripper02(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._vacuumGripper02;
    }

    private getVacuumGripper02ForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper02ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper02ForAngular__CachedResult === undefined) {
            this.getVacuumGripper02ForAngular__CachedResult = null;
            this.getVacuumGripper02ForAngular__update();
        }
        return this.getVacuumGripper02ForAngular__CachedResult;
    }

    public getVacuumGripper02ForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper02ForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper02ForAngular__update' + this.computeHash([]), () => this.getVacuumGripper02ForAngular__update())
        )).then(__v => this.getVacuumGripper02ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper02ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02");
    }

    public notifyVacuumGripper02Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper02", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getVacuumGripper02ForAngular__update();
    }

    public setVacuumGripper02(val: MachineState) {
        this._vacuumGripper02SetExternally = true;
        this._vacuumGripper02 = val;
        this.notifyVacuumGripper02Observers();
    }

    setVacuumGripper02Internal(val: MachineState) {
        this._vacuumGripper02 = val;
    }

    public getConveyorBelt01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._conveyorBelt01;
    }

    private getConveyorBelt01ForAngular__CachedResult: MachineState = undefined;
    public getConveyorBelt01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConveyorBelt01ForAngular__CachedResult === undefined) {
            this.getConveyorBelt01ForAngular__CachedResult = null;
            this.getConveyorBelt01ForAngular__update();
        }
        return this.getConveyorBelt01ForAngular__CachedResult;
    }

    public getConveyorBelt01ForAngular__update(): void {
        
        Promise.resolve(this.getConveyorBelt01ForAngular(
            this.createDomainObserverRegisterFunction('getConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConveyorBelt01ForAngular__update' + this.computeHash([]), () => this.getConveyorBelt01ForAngular__update())
        )).then(__v => this.getConveyorBelt01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConveyorBelt01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01");
    }

    public notifyConveyorBelt01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_conveyorBelt01", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getConveyorBelt01ForAngular__update();
    }

    public setConveyorBelt01(val: MachineState) {
        this._conveyorBelt01SetExternally = true;
        this._conveyorBelt01 = val;
        this.notifyConveyorBelt01Observers();
    }

    setConveyorBelt01Internal(val: MachineState) {
        this._conveyorBelt01 = val;
    }

    public getVacuumGripper01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._vacuumGripper01;
    }

    private getVacuumGripper01ForAngular__CachedResult: MachineState = undefined;
    public getVacuumGripper01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getVacuumGripper01ForAngular__CachedResult === undefined) {
            this.getVacuumGripper01ForAngular__CachedResult = null;
            this.getVacuumGripper01ForAngular__update();
        }
        return this.getVacuumGripper01ForAngular__CachedResult;
    }

    public getVacuumGripper01ForAngular__update(): void {
        
        Promise.resolve(this.getVacuumGripper01ForAngular(
            this.createDomainObserverRegisterFunction('getVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getVacuumGripper01ForAngular__update' + this.computeHash([]), () => this.getVacuumGripper01ForAngular__update())
        )).then(__v => this.getVacuumGripper01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getVacuumGripper01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01");
    }

    public notifyVacuumGripper01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_vacuumGripper01", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getVacuumGripper01ForAngular__update();
    }

    public setVacuumGripper01(val: MachineState) {
        this._vacuumGripper01SetExternally = true;
        this._vacuumGripper01 = val;
        this.notifyVacuumGripper01Observers();
    }

    setVacuumGripper01Internal(val: MachineState) {
        this._vacuumGripper01 = val;
    }

    public getMultiProcessing01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._multiProcessing01;
    }

    private getMultiProcessing01ForAngular__CachedResult: MachineState = undefined;
    public getMultiProcessing01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMultiProcessing01ForAngular__CachedResult === undefined) {
            this.getMultiProcessing01ForAngular__CachedResult = null;
            this.getMultiProcessing01ForAngular__update();
        }
        return this.getMultiProcessing01ForAngular__CachedResult;
    }

    public getMultiProcessing01ForAngular__update(): void {
        
        Promise.resolve(this.getMultiProcessing01ForAngular(
            this.createDomainObserverRegisterFunction('getMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMultiProcessing01ForAngular__update' + this.computeHash([]), () => this.getMultiProcessing01ForAngular__update())
        )).then(__v => this.getMultiProcessing01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMultiProcessing01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01");
    }

    public notifyMultiProcessing01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_multiProcessing01", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getMultiProcessing01ForAngular__update();
    }

    public setMultiProcessing01(val: MachineState) {
        this._multiProcessing01SetExternally = true;
        this._multiProcessing01 = val;
        this.notifyMultiProcessing01Observers();
    }

    setMultiProcessing01Internal(val: MachineState) {
        this._multiProcessing01 = val;
    }

    public getHighBay01(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._highBay01;
    }

    private getHighBay01ForAngular__CachedResult: MachineState = undefined;
    public getHighBay01ForAngular__ChangeDetection(): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHighBay01ForAngular__CachedResult === undefined) {
            this.getHighBay01ForAngular__CachedResult = null;
            this.getHighBay01ForAngular__update();
        }
        return this.getHighBay01ForAngular__CachedResult;
    }

    public getHighBay01ForAngular__update(): void {
        
        Promise.resolve(this.getHighBay01ForAngular(
            this.createDomainObserverRegisterFunction('getHighBay01ForAngular__update' + this.computeHash([]), () => this.getHighBay01ForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHighBay01ForAngular__update' + this.computeHash([]), () => this.getHighBay01ForAngular__update())
        )).then(__v => this.getHighBay01ForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHighBay01ForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getHighBay01(__regObsToDomainObj, __regObsToStateVar), "_highBay01");
    }

    public notifyHighBay01Observers() {
        
        ComponentObserverManager.callStateVariableObserver("_highBay01", "gui.LineSchematic" + this.uniqueIdentifier);
        this.getHighBay01ForAngular__update();
    }

    public setHighBay01(val: MachineState) {
        this._highBay01SetExternally = true;
        this._highBay01 = val;
        this.notifyHighBay01Observers();
    }

    setHighBay01Internal(val: MachineState) {
        this._highBay01 = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_simPackages", "gui.LineSchematic" + this.uniqueIdentifier);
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

    public isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._runActive;
    }

    private isRunActiveForAngular__CachedResult: boolean = undefined;
    public isRunActiveForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isRunActiveForAngular__CachedResult === undefined) {
            this.isRunActiveForAngular__CachedResult = null;
            this.isRunActiveForAngular__update();
        }
        return this.isRunActiveForAngular__CachedResult;
    }

    public isRunActiveForAngular__update(): void {
        
        Promise.resolve(this.isRunActiveForAngular(
            this.createDomainObserverRegisterFunction('isRunActiveForAngular__update' + this.computeHash([]), () => this.isRunActiveForAngular__update()),
            this.createStateVarObserverRegisterFunction('isRunActiveForAngular__update' + this.computeHash([]), () => this.isRunActiveForAngular__update())
        )).then(__v => this.isRunActiveForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isRunActiveForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive");
    }

    public notifyRunActiveObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_runActive", "gui.LineSchematic" + this.uniqueIdentifier);
        this.isRunActiveForAngular__update();
    }

    public setRunActive(val: boolean) {
        this._runActiveSetExternally = true;
        this._runActive = val;
        this.notifyRunActiveObservers();
    }

    setRunActiveInternal(val: boolean) {
        this._runActive = val;
    }

    public async getMachineNames(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public isRunning(val_$_$0: string, val_$_$1: MachineState, val_$_$2: MachineState, val_$_$3: MachineState, val_$_$4: MachineState, val_$_$5: MachineState, val_$_$6: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNameRunningValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machine;
        return val_$;
    }

    private getNameRunningValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameRunningValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameRunningValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getNameRunningValueForAngular__CachedResult.set([machine], null);
            this.getNameRunningValueForAngular__update(machine);
        }
        return this.getNameRunningValueForAngular__CachedResult.get([machine]);
    }

    public getNameRunningValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getNameRunningValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getNameRunningValueForAngular__update' + this.computeHash([machine]), () => this.getNameRunningValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getNameRunningValueForAngular__update' + this.computeHash([machine]), () => this.getNameRunningValueForAngular__update(machine))
        )).then(__v => this.getNameRunningValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getNameRunningValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameRunningValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async markersRed(val_$_$0: string, val_$_$1: Array<SimPackage>, val_$_$2: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getMarkerRedRunningValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersRed(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerRedRunningValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerRedRunningValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerRedRunningValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerRedRunningValueForAngular__CachedResult.set([machine], null);
            this.getMarkerRedRunningValueForAngular__update(machine);
        }
        return this.getMarkerRedRunningValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerRedRunningValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerRedRunningValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerRedRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedRunningValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerRedRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedRunningValueForAngular__update(machine))
        )).then(__v => this.getMarkerRedRunningValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerRedRunningValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerRedRunningValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async markersBlue(val_$_$0: string, val_$_$1: Array<SimPackage>, val_$_$2: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getMarkerBlueRunningValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersBlue(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerBlueRunningValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerBlueRunningValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerBlueRunningValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerBlueRunningValueForAngular__CachedResult.set([machine], null);
            this.getMarkerBlueRunningValueForAngular__update(machine);
        }
        return this.getMarkerBlueRunningValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerBlueRunningValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerBlueRunningValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerBlueRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueRunningValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerBlueRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueRunningValueForAngular__update(machine))
        )).then(__v => this.getMarkerBlueRunningValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerBlueRunningValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerBlueRunningValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async markersWhite(val_$_$0: string, val_$_$1: Array<SimPackage>, val_$_$2: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getMarkerWhiteRunningValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersWhite(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerWhiteRunningValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerWhiteRunningValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerWhiteRunningValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerWhiteRunningValueForAngular__CachedResult.set([machine], null);
            this.getMarkerWhiteRunningValueForAngular__update(machine);
        }
        return this.getMarkerWhiteRunningValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerWhiteRunningValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerWhiteRunningValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerWhiteRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteRunningValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerWhiteRunningValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteRunningValueForAngular__update(machine))
        )).then(__v => this.getMarkerWhiteRunningValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerWhiteRunningValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerWhiteRunningValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxRunningWidth(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getBoxRunningWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxRunningWidthForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxRunningWidthForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxRunningWidthForAngular__CachedResult.set([machine], null);
            this.getBoxRunningWidthForAngular__update(machine);
        }
        return this.getBoxRunningWidthForAngular__CachedResult.get([machine]);
    }

    public getBoxRunningWidthForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxRunningWidthForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxRunningWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxRunningWidthForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxRunningWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxRunningWidthForAngular__update(machine))
        )).then(__v => this.getBoxRunningWidthForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxRunningWidthForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxRunningWidth(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxRunningHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoxRunningHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxRunningHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxRunningHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxRunningHeightForAngular__CachedResult.set([machine], null);
            this.getBoxRunningHeightForAngular__update(machine);
        }
        return this.getBoxRunningHeightForAngular__CachedResult.get([machine]);
    }

    public getBoxRunningHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxRunningHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxRunningHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxRunningHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxRunningHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxRunningHeightForAngular__update(machine))
        )).then(__v => this.getBoxRunningHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxRunningHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxRunningHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public isOverheated(val_$_$0: string, val_$_$1: MachineState, val_$_$2: MachineState, val_$_$3: MachineState, val_$_$4: MachineState, val_$_$5: MachineState, val_$_$6: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNameOverheatedValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machine;
        return val_$;
    }

    private getNameOverheatedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameOverheatedValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameOverheatedValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getNameOverheatedValueForAngular__CachedResult.set([machine], null);
            this.getNameOverheatedValueForAngular__update(machine);
        }
        return this.getNameOverheatedValueForAngular__CachedResult.get([machine]);
    }

    public getNameOverheatedValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getNameOverheatedValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getNameOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getNameOverheatedValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getNameOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getNameOverheatedValueForAngular__update(machine))
        )).then(__v => this.getNameOverheatedValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getNameOverheatedValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameOverheatedValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerRedOverheatedValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersRed(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerRedOverheatedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerRedOverheatedValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerRedOverheatedValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerRedOverheatedValueForAngular__CachedResult.set([machine], null);
            this.getMarkerRedOverheatedValueForAngular__update(machine);
        }
        return this.getMarkerRedOverheatedValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerRedOverheatedValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerRedOverheatedValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerRedOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedOverheatedValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerRedOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedOverheatedValueForAngular__update(machine))
        )).then(__v => this.getMarkerRedOverheatedValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerRedOverheatedValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerRedOverheatedValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerBlueOverheatedValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersBlue(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerBlueOverheatedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerBlueOverheatedValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerBlueOverheatedValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerBlueOverheatedValueForAngular__CachedResult.set([machine], null);
            this.getMarkerBlueOverheatedValueForAngular__update(machine);
        }
        return this.getMarkerBlueOverheatedValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerBlueOverheatedValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerBlueOverheatedValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerBlueOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueOverheatedValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerBlueOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueOverheatedValueForAngular__update(machine))
        )).then(__v => this.getMarkerBlueOverheatedValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerBlueOverheatedValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerBlueOverheatedValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerWhiteOverheatedValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersWhite(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerWhiteOverheatedValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerWhiteOverheatedValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerWhiteOverheatedValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerWhiteOverheatedValueForAngular__CachedResult.set([machine], null);
            this.getMarkerWhiteOverheatedValueForAngular__update(machine);
        }
        return this.getMarkerWhiteOverheatedValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerWhiteOverheatedValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerWhiteOverheatedValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerWhiteOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteOverheatedValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerWhiteOverheatedValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteOverheatedValueForAngular__update(machine))
        )).then(__v => this.getMarkerWhiteOverheatedValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerWhiteOverheatedValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerWhiteOverheatedValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxOverheatedWidth(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getBoxOverheatedWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxOverheatedWidthForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxOverheatedWidthForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxOverheatedWidthForAngular__CachedResult.set([machine], null);
            this.getBoxOverheatedWidthForAngular__update(machine);
        }
        return this.getBoxOverheatedWidthForAngular__CachedResult.get([machine]);
    }

    public getBoxOverheatedWidthForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxOverheatedWidthForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxOverheatedWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxOverheatedWidthForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxOverheatedWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxOverheatedWidthForAngular__update(machine))
        )).then(__v => this.getBoxOverheatedWidthForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxOverheatedWidthForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxOverheatedWidth(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxOverheatedHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoxOverheatedHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxOverheatedHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxOverheatedHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxOverheatedHeightForAngular__CachedResult.set([machine], null);
            this.getBoxOverheatedHeightForAngular__update(machine);
        }
        return this.getBoxOverheatedHeightForAngular__CachedResult.get([machine]);
    }

    public getBoxOverheatedHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxOverheatedHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxOverheatedHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxOverheatedHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxOverheatedHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxOverheatedHeightForAngular__update(machine))
        )).then(__v => this.getBoxOverheatedHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxOverheatedHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxOverheatedHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getNameIdleValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = machine;
        return val_$;
    }

    private getNameIdleValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameIdleValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameIdleValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getNameIdleValueForAngular__CachedResult.set([machine], null);
            this.getNameIdleValueForAngular__update(machine);
        }
        return this.getNameIdleValueForAngular__CachedResult.get([machine]);
    }

    public getNameIdleValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getNameIdleValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getNameIdleValueForAngular__update' + this.computeHash([machine]), () => this.getNameIdleValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getNameIdleValueForAngular__update' + this.computeHash([machine]), () => this.getNameIdleValueForAngular__update(machine))
        )).then(__v => this.getNameIdleValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getNameIdleValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameIdleValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerRedIdleValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersRed(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerRedIdleValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerRedIdleValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerRedIdleValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerRedIdleValueForAngular__CachedResult.set([machine], null);
            this.getMarkerRedIdleValueForAngular__update(machine);
        }
        return this.getMarkerRedIdleValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerRedIdleValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerRedIdleValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerRedIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedIdleValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerRedIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerRedIdleValueForAngular__update(machine))
        )).then(__v => this.getMarkerRedIdleValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerRedIdleValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerRedIdleValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerBlueIdleValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersBlue(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerBlueIdleValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerBlueIdleValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerBlueIdleValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerBlueIdleValueForAngular__CachedResult.set([machine], null);
            this.getMarkerBlueIdleValueForAngular__update(machine);
        }
        return this.getMarkerBlueIdleValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerBlueIdleValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerBlueIdleValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerBlueIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueIdleValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerBlueIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerBlueIdleValueForAngular__update(machine))
        )).then(__v => this.getMarkerBlueIdleValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerBlueIdleValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerBlueIdleValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getMarkerWhiteIdleValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.markersWhite(machine, (await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerWhiteIdleValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMarkerWhiteIdleValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerWhiteIdleValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getMarkerWhiteIdleValueForAngular__CachedResult.set([machine], null);
            this.getMarkerWhiteIdleValueForAngular__update(machine);
        }
        return this.getMarkerWhiteIdleValueForAngular__CachedResult.get([machine]);
    }

    public getMarkerWhiteIdleValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getMarkerWhiteIdleValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getMarkerWhiteIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteIdleValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getMarkerWhiteIdleValueForAngular__update' + this.computeHash([machine]), () => this.getMarkerWhiteIdleValueForAngular__update(machine))
        )).then(__v => this.getMarkerWhiteIdleValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ async getMarkerWhiteIdleValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerWhiteIdleValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxIdleWidth(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getBoxIdleWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxIdleWidthForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxIdleWidthForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxIdleWidthForAngular__CachedResult.set([machine], null);
            this.getBoxIdleWidthForAngular__update(machine);
        }
        return this.getBoxIdleWidthForAngular__CachedResult.get([machine]);
    }

    public getBoxIdleWidthForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxIdleWidthForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxIdleWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxIdleWidthForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxIdleWidthForAngular__update' + this.computeHash([machine]), () => this.getBoxIdleWidthForAngular__update(machine))
        )).then(__v => this.getBoxIdleWidthForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxIdleWidthForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxIdleWidth(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxIdleHeight(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoxIdleHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getBoxIdleHeightForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxIdleHeightForAngular__CachedResult.get([machine]) === undefined) {
            this.getBoxIdleHeightForAngular__CachedResult.set([machine], null);
            this.getBoxIdleHeightForAngular__update(machine);
        }
        return this.getBoxIdleHeightForAngular__CachedResult.get([machine]);
    }

    public getBoxIdleHeightForAngular__update(machine: string): void {
        
        Promise.resolve(this.getBoxIdleHeightForAngular(machine,
            this.createDomainObserverRegisterFunction('getBoxIdleHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxIdleHeightForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getBoxIdleHeightForAngular__update' + this.computeHash([machine]), () => this.getBoxIdleHeightForAngular__update(machine))
        )).then(__v => this.getBoxIdleHeightForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getBoxIdleHeightForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxIdleHeight(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOverheated(machine, __regObsToStateVar(this.getSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01"), __regObsToStateVar(this.getVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02"), __regObsToStateVar(this.getConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01"), __regObsToStateVar(this.getVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01"), __regObsToStateVar(this.getMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01"), __regObsToStateVar(this.getHighBay01(__regObsToDomainObj, __regObsToStateVar), "_highBay01"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard2ConditionForAngular__ChangeDetection(machine: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult.get([machine]) === undefined) {
            this.getGuard2ConditionForAngular__CachedResult.set([machine], null);
            this.getGuard2ConditionForAngular__update(machine);
        }
        return this.getGuard2ConditionForAngular__CachedResult.get([machine]);
    }

    public getGuard2ConditionForAngular__update(machine: string): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(machine,
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard2ConditionForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard2ConditionForAngular__update(machine))
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getGuard2ConditionForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard2Condition(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunning(machine, __regObsToStateVar(this.getSortingLine01(__regObsToDomainObj, __regObsToStateVar), "_sortingLine01"), __regObsToStateVar(this.getVacuumGripper02(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper02"), __regObsToStateVar(this.getConveyorBelt01(__regObsToDomainObj, __regObsToStateVar), "_conveyorBelt01"), __regObsToStateVar(this.getVacuumGripper01(__regObsToDomainObj, __regObsToStateVar), "_vacuumGripper01"), __regObsToStateVar(this.getMultiProcessing01(__regObsToDomainObj, __regObsToStateVar), "_multiProcessing01"), __regObsToStateVar(this.getHighBay01(__regObsToDomainObj, __regObsToStateVar), "_highBay01"), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard1ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard1ConditionForAngular__ChangeDetection(machine: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard1ConditionForAngular__CachedResult.get([machine]) === undefined) {
            this.getGuard1ConditionForAngular__CachedResult.set([machine], null);
            this.getGuard1ConditionForAngular__update(machine);
        }
        return this.getGuard1ConditionForAngular__CachedResult.get([machine]);
    }

    public getGuard1ConditionForAngular__update(machine: string): void {
        
        Promise.resolve(this.getGuard1ConditionForAngular(machine,
            this.createDomainObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard1ConditionForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard1ConditionForAngular__update(machine))
        )).then(__v => this.getGuard1ConditionForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getGuard1ConditionForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public showArrow(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getArrowWidth(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "3ch";
        return val_$;
    }

    private getArrowWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getArrowWidthForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowWidthForAngular__CachedResult.get([machine]) === undefined) {
            this.getArrowWidthForAngular__CachedResult.set([machine], null);
            this.getArrowWidthForAngular__update(machine);
        }
        return this.getArrowWidthForAngular__CachedResult.get([machine]);
    }

    public getArrowWidthForAngular__update(machine: string): void {
        
        Promise.resolve(this.getArrowWidthForAngular(machine,
            this.createDomainObserverRegisterFunction('getArrowWidthForAngular__update' + this.computeHash([machine]), () => this.getArrowWidthForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getArrowWidthForAngular__update' + this.computeHash([machine]), () => this.getArrowWidthForAngular__update(machine))
        )).then(__v => this.getArrowWidthForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getArrowWidthForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowWidth(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getArrowValue(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "->";
        return val_$;
    }

    private getArrowValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getArrowValueForAngular__ChangeDetection(machine: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getArrowValueForAngular__CachedResult.get([machine]) === undefined) {
            this.getArrowValueForAngular__CachedResult.set([machine], null);
            this.getArrowValueForAngular__update(machine);
        }
        return this.getArrowValueForAngular__CachedResult.get([machine]);
    }

    public getArrowValueForAngular__update(machine: string): void {
        
        Promise.resolve(this.getArrowValueForAngular(machine,
            this.createDomainObserverRegisterFunction('getArrowValueForAngular__update' + this.computeHash([machine]), () => this.getArrowValueForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getArrowValueForAngular__update' + this.computeHash([machine]), () => this.getArrowValueForAngular__update(machine))
        )).then(__v => this.getArrowValueForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getArrowValueForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getArrowValue(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showArrow(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard3ConditionForAngular__ChangeDetection(machine: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult.get([machine]) === undefined) {
            this.getGuard3ConditionForAngular__CachedResult.set([machine], null);
            this.getGuard3ConditionForAngular__update(machine);
        }
        return this.getGuard3ConditionForAngular__CachedResult.get([machine]);
    }

    public getGuard3ConditionForAngular__update(machine: string): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(machine,
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard3ConditionForAngular__update(machine)),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([machine]), () => this.getGuard3ConditionForAngular__update(machine))
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult.set([machine], __v === undefined ? null : __v));
    }

    /*private*/ getGuard3ConditionForAngular(machine: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard3Condition(machine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getMachineNames(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBoxRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBoxRowHeightForAngular__CachedResult: string = undefined;
    public getBoxRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxRowHeightForAngular__CachedResult === undefined) {
            this.getBoxRowHeightForAngular__CachedResult = null;
            this.getBoxRowHeightForAngular__update();
        }
        return this.getBoxRowHeightForAngular__CachedResult;
    }

    public getBoxRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBoxRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBoxRowHeightForAngular__update' + this.computeHash([]), () => this.getBoxRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoxRowHeightForAngular__update' + this.computeHash([]), () => this.getBoxRowHeightForAngular__update())
        )).then(__v => this.getBoxRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBoxRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLinkText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLinkTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getLinkText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLinkTextValueForAngular__CachedResult: string = undefined;
    public getLinkTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLinkTextValueForAngular__CachedResult === undefined) {
            this.getLinkTextValueForAngular__CachedResult = null;
            this.getLinkTextValueForAngular__update();
        }
        return this.getLinkTextValueForAngular__CachedResult;
    }

    public getLinkTextValueForAngular__update(): void {
        
        Promise.resolve(this.getLinkTextValueForAngular(
            this.createDomainObserverRegisterFunction('getLinkTextValueForAngular__update' + this.computeHash([]), () => this.getLinkTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLinkTextValueForAngular__update' + this.computeHash([]), () => this.getLinkTextValueForAngular__update())
        )).then(__v => this.getLinkTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLinkTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLinkTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLinkRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLinkRowHeightForAngular__CachedResult: string = undefined;
    public getLinkRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLinkRowHeightForAngular__CachedResult === undefined) {
            this.getLinkRowHeightForAngular__CachedResult = null;
            this.getLinkRowHeightForAngular__update();
        }
        return this.getLinkRowHeightForAngular__CachedResult;
    }

    public getLinkRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getLinkRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getLinkRowHeightForAngular__update' + this.computeHash([]), () => this.getLinkRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLinkRowHeightForAngular__update' + this.computeHash([]), () => this.getLinkRowHeightForAngular__update())
        )).then(__v => this.getLinkRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLinkRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLinkRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchematicHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSchematicHeightForAngular__CachedResult: string = undefined;
    public getSchematicHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchematicHeightForAngular__CachedResult === undefined) {
            this.getSchematicHeightForAngular__CachedResult = null;
            this.getSchematicHeightForAngular__update();
        }
        return this.getSchematicHeightForAngular__CachedResult;
    }

    public getSchematicHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchematicHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchematicHeightForAngular__update' + this.computeHash([]), () => this.getSchematicHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchematicHeightForAngular__update' + this.computeHash([]), () => this.getSchematicHeightForAngular__update())
        )).then(__v => this.getSchematicHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchematicHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchematicHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async legendEntries(val_$_$0: Array<SimPackage>, val_$_$1: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getLegendEntryValue(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = entry;
        return val_$;
    }

    private getLegendEntryValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLegendEntryValueForAngular__ChangeDetection(entry: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendEntryValueForAngular__CachedResult.get([entry]) === undefined) {
            this.getLegendEntryValueForAngular__CachedResult.set([entry], null);
            this.getLegendEntryValueForAngular__update(entry);
        }
        return this.getLegendEntryValueForAngular__CachedResult.get([entry]);
    }

    public getLegendEntryValueForAngular__update(entry: string): void {
        
        Promise.resolve(this.getLegendEntryValueForAngular(entry,
            this.createDomainObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([entry]), () => this.getLegendEntryValueForAngular__update(entry)),
            this.createStateVarObserverRegisterFunction('getLegendEntryValueForAngular__update' + this.computeHash([entry]), () => this.getLegendEntryValueForAngular__update(entry))
        )).then(__v => this.getLegendEntryValueForAngular__CachedResult.set([entry], __v === undefined ? null : __v));
    }

    /*private*/ getLegendEntryValueForAngular(entry: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendEntryValue(entry, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.legendEntries((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToStateVar(this.isRunActive(__regObsToDomainObj, __regObsToStateVar), "_runActive"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getLegendListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLegendListHeightForAngular__CachedResult: string = undefined;
    public getLegendListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendListHeightForAngular__CachedResult === undefined) {
            this.getLegendListHeightForAngular__CachedResult = null;
            this.getLegendListHeightForAngular__update();
        }
        return this.getLegendListHeightForAngular__CachedResult;
    }

    public getLegendListHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendListHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendListHeightForAngular__update' + this.computeHash([]), () => this.getLegendListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendListHeightForAngular__update' + this.computeHash([]), () => this.getLegendListHeightForAngular__update())
        )).then(__v => this.getLegendListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLegendColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLegendColumnHeightForAngular__CachedResult: string = undefined;
    public getLegendColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLegendColumnHeightForAngular__CachedResult === undefined) {
            this.getLegendColumnHeightForAngular__CachedResult = null;
            this.getLegendColumnHeightForAngular__update();
        }
        return this.getLegendColumnHeightForAngular__CachedResult;
    }

    public getLegendColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getLegendColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getLegendColumnHeightForAngular__update' + this.computeHash([]), () => this.getLegendColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLegendColumnHeightForAngular__update' + this.computeHash([]), () => this.getLegendColumnHeightForAngular__update())
        )).then(__v => this.getLegendColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLegendColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLegendColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLineLayoutHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLineLayoutHeightForAngular__CachedResult: string = undefined;
    public getLineLayoutHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineLayoutHeightForAngular__CachedResult === undefined) {
            this.getLineLayoutHeightForAngular__CachedResult = null;
            this.getLineLayoutHeightForAngular__update();
        }
        return this.getLineLayoutHeightForAngular__CachedResult;
    }

    public getLineLayoutHeightForAngular__update(): void {
        
        Promise.resolve(this.getLineLayoutHeightForAngular(
            this.createDomainObserverRegisterFunction('getLineLayoutHeightForAngular__update' + this.computeHash([]), () => this.getLineLayoutHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLineLayoutHeightForAngular__update' + this.computeHash([]), () => this.getLineLayoutHeightForAngular__update())
        )).then(__v => this.getLineLayoutHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLineLayoutHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLineLayoutHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMachineNames()));
            for(let index = 0; index < array.length; index++) {
                let machine = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.legendEntries((await GemListUtil.toArraySync((await this.getSimPackages()))), this.isRunActive())));
            for(let index = 0; index < array.length; index++) {
                let entry = array[index];
                {
                }
            }
        }
    }

    async initRunActive() {
        if (!this._runActiveSetExternally){
        }
        await this.initIt0Iterable();
        await this.initIt4Iterable();
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initRunActive();
    }

    async initHighBay01() {
        if (!this._highBay01SetExternally){
        }
        await this.initSimPackages();
    }

    async initMultiProcessing01() {
        if (!this._multiProcessing01SetExternally){
        }
        await this.initHighBay01();
    }

    async initVacuumGripper01() {
        if (!this._vacuumGripper01SetExternally){
        }
        await this.initMultiProcessing01();
    }

    async initConveyorBelt01() {
        if (!this._conveyorBelt01SetExternally){
        }
        await this.initVacuumGripper01();
    }

    async initVacuumGripper02() {
        if (!this._vacuumGripper02SetExternally){
        }
        await this.initConveyorBelt01();
    }

    async initSortingLine01() {
        if (!this._sortingLine01SetExternally){
        }
        await this.initVacuumGripper02();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSortingLine01();
    }

    public destroy() {
    }
}
LineSchematicTOP["__class"] = "gui.LineSchematicTOP";



