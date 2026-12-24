/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunRowTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunRowTOP.nextId++;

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
            let hash: number = RunRowTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunRow" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunRow" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_RunRow_run_RoutingId: number;

    /*private*/ _picked: (p1: Simulation) => void;

    _pickedSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_RunRow_run_RoutingId === undefined) { this.gui_simulation_RunRow_run_RoutingId = null; }
        if (this._picked === undefined) { this._picked = null; }
        this._pickedSetExternally = false;
    }

    public getRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        return this._run;
    }

    private getRunForAngular__CachedResult: Simulation = undefined;
    public getRunForAngular__ChangeDetection(): Simulation {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        return __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
    }

    public notifyRunObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.RunRow" + this.uniqueIdentifier);
        this.getRunForAngular__update();
    }

    public setRun(val: Simulation) {
        this._runSetExternally = true;
        this._run = val;
        this.notifyRunObservers();
    }

    setRunInternal(val: Simulation) {
        this._run = val;
    }

    public getPicked(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Simulation) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._picked));
    }

    private getPickedForAngular__CachedResult: (p1: Simulation) => void = undefined;
    public getPickedForAngular__ChangeDetection(): (p1: Simulation) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPickedForAngular__CachedResult === undefined) {
            this.getPickedForAngular__CachedResult = null;
            this.getPickedForAngular__update();
        }
        return this.getPickedForAngular__CachedResult;
    }

    public getPickedForAngular__update(): void {
        
        Promise.resolve(this.getPickedForAngular(
            this.createDomainObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPickedForAngular__update' + this.computeHash([]), () => this.getPickedForAngular__update())
        )).then(__v => this.getPickedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPickedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Simulation) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getPicked(), "_picked")));
    }

    public notifyPickedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_picked", "gui.simulation.RunRow" + this.uniqueIdentifier);
        this.getPickedForAngular__update();
    }

    public setPicked(val: (p1: Simulation) => void) {
        this._pickedSetExternally = true;
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyPickedObservers();
    }

    setPickedInternal(val: (p1: Simulation) => void) {
        this._picked = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getIdCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getSimulationId();
        return val_$;
    }

    private getIdCellValueForAngular__CachedResult: string = undefined;
    public getIdCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdCellValueForAngular__CachedResult === undefined) {
            this.getIdCellValueForAngular__CachedResult = null;
            this.getIdCellValueForAngular__update();
        }
        return this.getIdCellValueForAngular__CachedResult;
    }

    public getIdCellValueForAngular__update(): void {
        
        Promise.resolve(this.getIdCellValueForAngular(
            this.createDomainObserverRegisterFunction('getIdCellValueForAngular__update' + this.computeHash([]), () => this.getIdCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdCellValueForAngular__update' + this.computeHash([]), () => this.getIdCellValueForAngular__update())
        )).then(__v => this.getIdCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public statusText(val_$_$0: SimulationState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStatusCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.statusText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getState(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatusCellValueForAngular__CachedResult: string = undefined;
    public getStatusCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusCellValueForAngular__CachedResult === undefined) {
            this.getStatusCellValueForAngular__CachedResult = null;
            this.getStatusCellValueForAngular__update();
        }
        return this.getStatusCellValueForAngular__CachedResult;
    }

    public getStatusCellValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusCellValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusCellValueForAngular__update' + this.computeHash([]), () => this.getStatusCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusCellValueForAngular__update' + this.computeHash([]), () => this.getStatusCellValueForAngular__update())
        )).then(__v => this.getStatusCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getName();
        return val_$;
    }

    private getNameCellValueForAngular__CachedResult: string = undefined;
    public getNameCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameCellValueForAngular__CachedResult === undefined) {
            this.getNameCellValueForAngular__CachedResult = null;
            this.getNameCellValueForAngular__update();
        }
        return this.getNameCellValueForAngular__CachedResult;
    }

    public getNameCellValueForAngular__update(): void {
        
        Promise.resolve(this.getNameCellValueForAngular(
            this.createDomainObserverRegisterFunction('getNameCellValueForAngular__update' + this.computeHash([]), () => this.getNameCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameCellValueForAngular__update' + this.computeHash([]), () => this.getNameCellValueForAngular__update())
        )).then(__v => this.getNameCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public number(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getDuration(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationCellValueForAngular__CachedResult: string = undefined;
    public getDurationCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationCellValueForAngular__CachedResult === undefined) {
            this.getDurationCellValueForAngular__CachedResult = null;
            this.getDurationCellValueForAngular__update();
        }
        return this.getDurationCellValueForAngular__CachedResult;
    }

    public getDurationCellValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationCellValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationCellValueForAngular__update' + this.computeHash([]), () => this.getDurationCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationCellValueForAngular__update' + this.computeHash([]), () => this.getDurationCellValueForAngular__update())
        )).then(__v => this.getDurationCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getCountMachines(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachinesCellValueForAngular__CachedResult: string = undefined;
    public getMachinesCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesCellValueForAngular__CachedResult === undefined) {
            this.getMachinesCellValueForAngular__CachedResult = null;
            this.getMachinesCellValueForAngular__update();
        }
        return this.getMachinesCellValueForAngular__CachedResult;
    }

    public getMachinesCellValueForAngular__update(): void {
        
        Promise.resolve(this.getMachinesCellValueForAngular(
            this.createDomainObserverRegisterFunction('getMachinesCellValueForAngular__update' + this.computeHash([]), () => this.getMachinesCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesCellValueForAngular__update' + this.computeHash([]), () => this.getMachinesCellValueForAngular__update())
        )).then(__v => this.getMachinesCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getTotalConsumption(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConsumptionCellValueForAngular__CachedResult: string = undefined;
    public getConsumptionCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellValueForAngular__CachedResult === undefined) {
            this.getConsumptionCellValueForAngular__CachedResult = null;
            this.getConsumptionCellValueForAngular__update();
        }
        return this.getConsumptionCellValueForAngular__CachedResult;
    }

    public getConsumptionCellValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionCellValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([]), () => this.getConsumptionCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([]), () => this.getConsumptionCellValueForAngular__update())
        )).then(__v => this.getConsumptionCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public modeText(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getModeCellValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.modeText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).isFullSimulation(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getModeCellValueForAngular__CachedResult: string = undefined;
    public getModeCellValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeCellValueForAngular__CachedResult === undefined) {
            this.getModeCellValueForAngular__CachedResult = null;
            this.getModeCellValueForAngular__update();
        }
        return this.getModeCellValueForAngular__CachedResult;
    }

    public getModeCellValueForAngular__update(): void {
        
        Promise.resolve(this.getModeCellValueForAngular(
            this.createDomainObserverRegisterFunction('getModeCellValueForAngular__update' + this.computeHash([]), () => this.getModeCellValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeCellValueForAngular__update' + this.computeHash([]), () => this.getModeCellValueForAngular__update())
        )).then(__v => this.getModeCellValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeCellValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeCellValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public pick(val_$_$0: Simulation, val_$_$1: (p1: Simulation) => void, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDetailsButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Details";
        return val_$;
    }

    private getDetailsButtonLabelForAngular__CachedResult: string = undefined;
    public getDetailsButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsButtonLabelForAngular__CachedResult === undefined) {
            this.getDetailsButtonLabelForAngular__CachedResult = null;
            this.getDetailsButtonLabelForAngular__update();
        }
        return this.getDetailsButtonLabelForAngular__CachedResult;
    }

    public getDetailsButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getDetailsButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getDetailsButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([]), () => this.getDetailsButtonLabelForAngular__update())
        )).then(__v => this.getDetailsButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public detailsButtonLeftClick(event_$: void) {
        if (this.pick(this.getRun(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getPicked()))) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.pick(this.getRun(), <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this.getPicked()))));
        }
    }

    public getRunRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: string = undefined;
    public getRunRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult === undefined) {
            this.getRunRowHeightForAngular__CachedResult = null;
            this.getRunRowHeightForAngular__update();
        }
        return this.getRunRowHeightForAngular__CachedResult;
    }

    public getRunRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([]), () => this.getRunRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([]), () => this.getRunRowHeightForAngular__update())
        )).then(__v => this.getRunRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initPicked() {
        if (!this._pickedSetExternally){
        }
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_RunRow_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_RunRow_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        this.initPicked();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
RunRowTOP["__class"] = "gui.simulation.RunRowTOP";



