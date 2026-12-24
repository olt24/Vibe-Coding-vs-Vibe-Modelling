/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ComparisonMachinesTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparisonMachinesTOP.nextId++;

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
            let hash: number = ComparisonMachinesTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparisonMachines" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparisonMachines" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_ComparisonMachines_run_RoutingId: number;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_ComparisonMachines_run_RoutingId === undefined) { this.gui_simulation_ComparisonMachines_run_RoutingId = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.ComparisonMachines" + this.uniqueIdentifier);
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

    public getTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMachinesTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitle(__regObsToDomainObj, __regObsToStateVar);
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

    public getMachinesTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.2rem";
        return val_$;
    }

    private getMachinesTitleSizeForAngular__CachedResult: string = undefined;
    public getMachinesTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesTitleSizeForAngular__CachedResult === undefined) {
            this.getMachinesTitleSizeForAngular__CachedResult = null;
            this.getMachinesTitleSizeForAngular__update();
        }
        return this.getMachinesTitleSizeForAngular__CachedResult;
    }

    public getMachinesTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getMachinesTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getMachinesTitleSizeForAngular__update' + this.computeHash([]), () => this.getMachinesTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesTitleSizeForAngular__update' + this.computeHash([]), () => this.getMachinesTitleSizeForAngular__update())
        )).then(__v => this.getMachinesTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesTitleWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getMachinesTitleWeightForAngular__CachedResult: string = undefined;
    public getMachinesTitleWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesTitleWeightForAngular__CachedResult === undefined) {
            this.getMachinesTitleWeightForAngular__CachedResult = null;
            this.getMachinesTitleWeightForAngular__update();
        }
        return this.getMachinesTitleWeightForAngular__CachedResult;
    }

    public getMachinesTitleWeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesTitleWeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesTitleWeightForAngular__update' + this.computeHash([]), () => this.getMachinesTitleWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesTitleWeightForAngular__update' + this.computeHash([]), () => this.getMachinesTitleWeightForAngular__update())
        )).then(__v => this.getMachinesTitleWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesTitleWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesTitleWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesTitleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMachinesTitleHeightForAngular__CachedResult: string = undefined;
    public getMachinesTitleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesTitleHeightForAngular__CachedResult === undefined) {
            this.getMachinesTitleHeightForAngular__CachedResult = null;
            this.getMachinesTitleHeightForAngular__update();
        }
        return this.getMachinesTitleHeightForAngular__CachedResult;
    }

    public getMachinesTitleHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesTitleHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesTitleHeightForAngular__update' + this.computeHash([]), () => this.getMachinesTitleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesTitleHeightForAngular__update' + this.computeHash([]), () => this.getMachinesTitleHeightForAngular__update())
        )).then(__v => this.getMachinesTitleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesTitleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesTitleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getKeyHeaderValueForAngular__CachedResult: string = undefined;
    public getKeyHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHeaderValueForAngular__CachedResult === undefined) {
            this.getKeyHeaderValueForAngular__CachedResult = null;
            this.getKeyHeaderValueForAngular__update();
        }
        return this.getKeyHeaderValueForAngular__CachedResult;
    }

    public getKeyHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getKeyHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getKeyHeaderValueForAngular__update' + this.computeHash([]), () => this.getKeyHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHeaderValueForAngular__update' + this.computeHash([]), () => this.getKeyHeaderValueForAngular__update())
        )).then(__v => this.getKeyHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getKeyHeaderWeightForAngular__CachedResult: string = undefined;
    public getKeyHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHeaderWeightForAngular__CachedResult === undefined) {
            this.getKeyHeaderWeightForAngular__CachedResult = null;
            this.getKeyHeaderWeightForAngular__update();
        }
        return this.getKeyHeaderWeightForAngular__CachedResult;
    }

    public getKeyHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyHeaderWeightForAngular__update' + this.computeHash([]), () => this.getKeyHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHeaderWeightForAngular__update' + this.computeHash([]), () => this.getKeyHeaderWeightForAngular__update())
        )).then(__v => this.getKeyHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getKeyHeaderWidthForAngular__CachedResult: string = undefined;
    public getKeyHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHeaderWidthForAngular__CachedResult === undefined) {
            this.getKeyHeaderWidthForAngular__CachedResult = null;
            this.getKeyHeaderWidthForAngular__update();
        }
        return this.getKeyHeaderWidthForAngular__CachedResult;
    }

    public getKeyHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getKeyHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getKeyHeaderWidthForAngular__update' + this.computeHash([]), () => this.getKeyHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHeaderWidthForAngular__update' + this.computeHash([]), () => this.getKeyHeaderWidthForAngular__update())
        )).then(__v => this.getKeyHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyHeaderHeightForAngular__CachedResult: string = undefined;
    public getKeyHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyHeaderHeightForAngular__CachedResult === undefined) {
            this.getKeyHeaderHeightForAngular__CachedResult = null;
            this.getKeyHeaderHeightForAngular__update();
        }
        return this.getKeyHeaderHeightForAngular__CachedResult;
    }

    public getKeyHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getKeyHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getKeyHeaderHeightForAngular__update' + this.computeHash([]), () => this.getKeyHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getKeyHeaderHeightForAngular__update' + this.computeHash([]), () => this.getKeyHeaderHeightForAngular__update())
        )).then(__v => this.getKeyHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getKeyHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getKeyHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Processed";
        return val_$;
    }

    private getProcessedHeaderValueForAngular__CachedResult: string = undefined;
    public getProcessedHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedHeaderValueForAngular__CachedResult === undefined) {
            this.getProcessedHeaderValueForAngular__CachedResult = null;
            this.getProcessedHeaderValueForAngular__update();
        }
        return this.getProcessedHeaderValueForAngular__CachedResult;
    }

    public getProcessedHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getProcessedHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getProcessedHeaderValueForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedHeaderValueForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderValueForAngular__update())
        )).then(__v => this.getProcessedHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getProcessedHeaderWeightForAngular__CachedResult: string = undefined;
    public getProcessedHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedHeaderWeightForAngular__CachedResult === undefined) {
            this.getProcessedHeaderWeightForAngular__CachedResult = null;
            this.getProcessedHeaderWeightForAngular__update();
        }
        return this.getProcessedHeaderWeightForAngular__CachedResult;
    }

    public getProcessedHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getProcessedHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getProcessedHeaderWeightForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedHeaderWeightForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderWeightForAngular__update())
        )).then(__v => this.getProcessedHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getProcessedHeaderWidthForAngular__CachedResult: string = undefined;
    public getProcessedHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedHeaderWidthForAngular__CachedResult === undefined) {
            this.getProcessedHeaderWidthForAngular__CachedResult = null;
            this.getProcessedHeaderWidthForAngular__update();
        }
        return this.getProcessedHeaderWidthForAngular__CachedResult;
    }

    public getProcessedHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getProcessedHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getProcessedHeaderWidthForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedHeaderWidthForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderWidthForAngular__update())
        )).then(__v => this.getProcessedHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProcessedHeaderHeightForAngular__CachedResult: string = undefined;
    public getProcessedHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedHeaderHeightForAngular__CachedResult === undefined) {
            this.getProcessedHeaderHeightForAngular__CachedResult = null;
            this.getProcessedHeaderHeightForAngular__update();
        }
        return this.getProcessedHeaderHeightForAngular__CachedResult;
    }

    public getProcessedHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getProcessedHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getProcessedHeaderHeightForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedHeaderHeightForAngular__update' + this.computeHash([]), () => this.getProcessedHeaderHeightForAngular__update())
        )).then(__v => this.getProcessedHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProcessedHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProcessedHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Errors";
        return val_$;
    }

    private getErrorsHeaderValueForAngular__CachedResult: string = undefined;
    public getErrorsHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsHeaderValueForAngular__CachedResult === undefined) {
            this.getErrorsHeaderValueForAngular__CachedResult = null;
            this.getErrorsHeaderValueForAngular__update();
        }
        return this.getErrorsHeaderValueForAngular__CachedResult;
    }

    public getErrorsHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorsHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorsHeaderValueForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsHeaderValueForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderValueForAngular__update())
        )).then(__v => this.getErrorsHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorsHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorsHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getErrorsHeaderWeightForAngular__CachedResult: string = undefined;
    public getErrorsHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsHeaderWeightForAngular__CachedResult === undefined) {
            this.getErrorsHeaderWeightForAngular__CachedResult = null;
            this.getErrorsHeaderWeightForAngular__update();
        }
        return this.getErrorsHeaderWeightForAngular__CachedResult;
    }

    public getErrorsHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getErrorsHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getErrorsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderWeightForAngular__update())
        )).then(__v => this.getErrorsHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorsHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorsHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "5rem";
        return val_$;
    }

    private getErrorsHeaderWidthForAngular__CachedResult: string = undefined;
    public getErrorsHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsHeaderWidthForAngular__CachedResult === undefined) {
            this.getErrorsHeaderWidthForAngular__CachedResult = null;
            this.getErrorsHeaderWidthForAngular__update();
        }
        return this.getErrorsHeaderWidthForAngular__CachedResult;
    }

    public getErrorsHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getErrorsHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getErrorsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderWidthForAngular__update())
        )).then(__v => this.getErrorsHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorsHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorsHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getErrorsHeaderHeightForAngular__CachedResult: string = undefined;
    public getErrorsHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsHeaderHeightForAngular__CachedResult === undefined) {
            this.getErrorsHeaderHeightForAngular__CachedResult = null;
            this.getErrorsHeaderHeightForAngular__update();
        }
        return this.getErrorsHeaderHeightForAngular__CachedResult;
    }

    public getErrorsHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getErrorsHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getErrorsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getErrorsHeaderHeightForAngular__update())
        )).then(__v => this.getErrorsHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorsHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorsHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Downtime";
        return val_$;
    }

    private getDowntimeHeaderValueForAngular__CachedResult: string = undefined;
    public getDowntimeHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeHeaderValueForAngular__CachedResult === undefined) {
            this.getDowntimeHeaderValueForAngular__CachedResult = null;
            this.getDowntimeHeaderValueForAngular__update();
        }
        return this.getDowntimeHeaderValueForAngular__CachedResult;
    }

    public getDowntimeHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeHeaderValueForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeHeaderValueForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderValueForAngular__update())
        )).then(__v => this.getDowntimeHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDowntimeHeaderWeightForAngular__CachedResult: string = undefined;
    public getDowntimeHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeHeaderWeightForAngular__CachedResult === undefined) {
            this.getDowntimeHeaderWeightForAngular__CachedResult = null;
            this.getDowntimeHeaderWeightForAngular__update();
        }
        return this.getDowntimeHeaderWeightForAngular__CachedResult;
    }

    public getDowntimeHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeHeaderWeightForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeHeaderWeightForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderWeightForAngular__update())
        )).then(__v => this.getDowntimeHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getDowntimeHeaderWidthForAngular__CachedResult: string = undefined;
    public getDowntimeHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeHeaderWidthForAngular__CachedResult === undefined) {
            this.getDowntimeHeaderWidthForAngular__CachedResult = null;
            this.getDowntimeHeaderWidthForAngular__update();
        }
        return this.getDowntimeHeaderWidthForAngular__CachedResult;
    }

    public getDowntimeHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeHeaderWidthForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeHeaderWidthForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderWidthForAngular__update())
        )).then(__v => this.getDowntimeHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDowntimeHeaderHeightForAngular__CachedResult: string = undefined;
    public getDowntimeHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeHeaderHeightForAngular__CachedResult === undefined) {
            this.getDowntimeHeaderHeightForAngular__CachedResult = null;
            this.getDowntimeHeaderHeightForAngular__update();
        }
        return this.getDowntimeHeaderHeightForAngular__CachedResult;
    }

    public getDowntimeHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeHeaderHeightForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeHeaderHeightForAngular__update' + this.computeHash([]), () => this.getDowntimeHeaderHeightForAngular__update())
        )).then(__v => this.getDowntimeHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDowntimeHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDowntimeHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Plant duration";
        return val_$;
    }

    private getPlantHeaderValueForAngular__CachedResult: string = undefined;
    public getPlantHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantHeaderValueForAngular__CachedResult === undefined) {
            this.getPlantHeaderValueForAngular__CachedResult = null;
            this.getPlantHeaderValueForAngular__update();
        }
        return this.getPlantHeaderValueForAngular__CachedResult;
    }

    public getPlantHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getPlantHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getPlantHeaderValueForAngular__update' + this.computeHash([]), () => this.getPlantHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantHeaderValueForAngular__update' + this.computeHash([]), () => this.getPlantHeaderValueForAngular__update())
        )).then(__v => this.getPlantHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPlantHeaderWeightForAngular__CachedResult: string = undefined;
    public getPlantHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantHeaderWeightForAngular__CachedResult === undefined) {
            this.getPlantHeaderWeightForAngular__CachedResult = null;
            this.getPlantHeaderWeightForAngular__update();
        }
        return this.getPlantHeaderWeightForAngular__CachedResult;
    }

    public getPlantHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getPlantHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getPlantHeaderWeightForAngular__update' + this.computeHash([]), () => this.getPlantHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantHeaderWeightForAngular__update' + this.computeHash([]), () => this.getPlantHeaderWeightForAngular__update())
        )).then(__v => this.getPlantHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getPlantHeaderWidthForAngular__CachedResult: string = undefined;
    public getPlantHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantHeaderWidthForAngular__CachedResult === undefined) {
            this.getPlantHeaderWidthForAngular__CachedResult = null;
            this.getPlantHeaderWidthForAngular__update();
        }
        return this.getPlantHeaderWidthForAngular__CachedResult;
    }

    public getPlantHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getPlantHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getPlantHeaderWidthForAngular__update' + this.computeHash([]), () => this.getPlantHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantHeaderWidthForAngular__update' + this.computeHash([]), () => this.getPlantHeaderWidthForAngular__update())
        )).then(__v => this.getPlantHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPlantHeaderHeightForAngular__CachedResult: string = undefined;
    public getPlantHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantHeaderHeightForAngular__CachedResult === undefined) {
            this.getPlantHeaderHeightForAngular__CachedResult = null;
            this.getPlantHeaderHeightForAngular__update();
        }
        return this.getPlantHeaderHeightForAngular__CachedResult;
    }

    public getPlantHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getPlantHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getPlantHeaderHeightForAngular__update' + this.computeHash([]), () => this.getPlantHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPlantHeaderHeightForAngular__update' + this.computeHash([]), () => this.getPlantHeaderHeightForAngular__update())
        )).then(__v => this.getPlantHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPlantHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPlantHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real (ms)";
        return val_$;
    }

    private getRealMsHeaderValueForAngular__CachedResult: string = undefined;
    public getRealMsHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsHeaderValueForAngular__CachedResult === undefined) {
            this.getRealMsHeaderValueForAngular__CachedResult = null;
            this.getRealMsHeaderValueForAngular__update();
        }
        return this.getRealMsHeaderValueForAngular__CachedResult;
    }

    public getRealMsHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getRealMsHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getRealMsHeaderValueForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealMsHeaderValueForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderValueForAngular__update())
        )).then(__v => this.getRealMsHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealMsHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealMsHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getRealMsHeaderWeightForAngular__CachedResult: string = undefined;
    public getRealMsHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsHeaderWeightForAngular__CachedResult === undefined) {
            this.getRealMsHeaderWeightForAngular__CachedResult = null;
            this.getRealMsHeaderWeightForAngular__update();
        }
        return this.getRealMsHeaderWeightForAngular__CachedResult;
    }

    public getRealMsHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getRealMsHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getRealMsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealMsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderWeightForAngular__update())
        )).then(__v => this.getRealMsHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealMsHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealMsHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getRealMsHeaderWidthForAngular__CachedResult: string = undefined;
    public getRealMsHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsHeaderWidthForAngular__CachedResult === undefined) {
            this.getRealMsHeaderWidthForAngular__CachedResult = null;
            this.getRealMsHeaderWidthForAngular__update();
        }
        return this.getRealMsHeaderWidthForAngular__CachedResult;
    }

    public getRealMsHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getRealMsHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getRealMsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealMsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderWidthForAngular__update())
        )).then(__v => this.getRealMsHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealMsHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealMsHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRealMsHeaderHeightForAngular__CachedResult: string = undefined;
    public getRealMsHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsHeaderHeightForAngular__CachedResult === undefined) {
            this.getRealMsHeaderHeightForAngular__CachedResult = null;
            this.getRealMsHeaderHeightForAngular__update();
        }
        return this.getRealMsHeaderHeightForAngular__CachedResult;
    }

    public getRealMsHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getRealMsHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getRealMsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealMsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRealMsHeaderHeightForAngular__update())
        )).then(__v => this.getRealMsHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealMsHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealMsHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Real (s)";
        return val_$;
    }

    private getRealSecondsHeaderValueForAngular__CachedResult: string = undefined;
    public getRealSecondsHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsHeaderValueForAngular__CachedResult === undefined) {
            this.getRealSecondsHeaderValueForAngular__CachedResult = null;
            this.getRealSecondsHeaderValueForAngular__update();
        }
        return this.getRealSecondsHeaderValueForAngular__CachedResult;
    }

    public getRealSecondsHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getRealSecondsHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getRealSecondsHeaderValueForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealSecondsHeaderValueForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderValueForAngular__update())
        )).then(__v => this.getRealSecondsHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealSecondsHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealSecondsHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getRealSecondsHeaderWeightForAngular__CachedResult: string = undefined;
    public getRealSecondsHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsHeaderWeightForAngular__CachedResult === undefined) {
            this.getRealSecondsHeaderWeightForAngular__CachedResult = null;
            this.getRealSecondsHeaderWeightForAngular__update();
        }
        return this.getRealSecondsHeaderWeightForAngular__CachedResult;
    }

    public getRealSecondsHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getRealSecondsHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getRealSecondsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealSecondsHeaderWeightForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderWeightForAngular__update())
        )).then(__v => this.getRealSecondsHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealSecondsHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealSecondsHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getRealSecondsHeaderWidthForAngular__CachedResult: string = undefined;
    public getRealSecondsHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsHeaderWidthForAngular__CachedResult === undefined) {
            this.getRealSecondsHeaderWidthForAngular__CachedResult = null;
            this.getRealSecondsHeaderWidthForAngular__update();
        }
        return this.getRealSecondsHeaderWidthForAngular__CachedResult;
    }

    public getRealSecondsHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getRealSecondsHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getRealSecondsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealSecondsHeaderWidthForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderWidthForAngular__update())
        )).then(__v => this.getRealSecondsHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealSecondsHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealSecondsHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRealSecondsHeaderHeightForAngular__CachedResult: string = undefined;
    public getRealSecondsHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsHeaderHeightForAngular__CachedResult === undefined) {
            this.getRealSecondsHeaderHeightForAngular__CachedResult = null;
            this.getRealSecondsHeaderHeightForAngular__update();
        }
        return this.getRealSecondsHeaderHeightForAngular__CachedResult;
    }

    public getRealSecondsHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getRealSecondsHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getRealSecondsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRealSecondsHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRealSecondsHeaderHeightForAngular__update())
        )).then(__v => this.getRealSecondsHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRealSecondsHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRealSecondsHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Consumption";
        return val_$;
    }

    private getConsumptionHeaderValueForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderValueForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderValueForAngular__CachedResult = null;
            this.getConsumptionHeaderValueForAngular__update();
        }
        return this.getConsumptionHeaderValueForAngular__CachedResult;
    }

    public getConsumptionHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderValueForAngular__update())
        )).then(__v => this.getConsumptionHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getConsumptionHeaderWeightForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderWeightForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderWeightForAngular__CachedResult = null;
            this.getConsumptionHeaderWeightForAngular__update();
        }
        return this.getConsumptionHeaderWeightForAngular__CachedResult;
    }

    public getConsumptionHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderWeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderWeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWeightForAngular__update())
        )).then(__v => this.getConsumptionHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getConsumptionHeaderWidthForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderWidthForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderWidthForAngular__CachedResult = null;
            this.getConsumptionHeaderWidthForAngular__update();
        }
        return this.getConsumptionHeaderWidthForAngular__CachedResult;
    }

    public getConsumptionHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderWidthForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderWidthForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderWidthForAngular__update())
        )).then(__v => this.getConsumptionHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getConsumptionHeaderHeightForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderHeightForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderHeightForAngular__CachedResult = null;
            this.getConsumptionHeaderHeightForAngular__update();
        }
        return this.getConsumptionHeaderHeightForAngular__CachedResult;
    }

    public getConsumptionHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderHeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderHeightForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderHeightForAngular__update())
        )).then(__v => this.getConsumptionHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Throughput";
        return val_$;
    }

    private getThroughputHeaderValueForAngular__CachedResult: string = undefined;
    public getThroughputHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputHeaderValueForAngular__CachedResult === undefined) {
            this.getThroughputHeaderValueForAngular__CachedResult = null;
            this.getThroughputHeaderValueForAngular__update();
        }
        return this.getThroughputHeaderValueForAngular__CachedResult;
    }

    public getThroughputHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputHeaderValueForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputHeaderValueForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderValueForAngular__update())
        )).then(__v => this.getThroughputHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputHeaderWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getThroughputHeaderWeightForAngular__CachedResult: string = undefined;
    public getThroughputHeaderWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputHeaderWeightForAngular__CachedResult === undefined) {
            this.getThroughputHeaderWeightForAngular__CachedResult = null;
            this.getThroughputHeaderWeightForAngular__update();
        }
        return this.getThroughputHeaderWeightForAngular__CachedResult;
    }

    public getThroughputHeaderWeightForAngular__update(): void {
        
        Promise.resolve(this.getThroughputHeaderWeightForAngular(
            this.createDomainObserverRegisterFunction('getThroughputHeaderWeightForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputHeaderWeightForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderWeightForAngular__update())
        )).then(__v => this.getThroughputHeaderWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputHeaderWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputHeaderWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputHeaderWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getThroughputHeaderWidthForAngular__CachedResult: string = undefined;
    public getThroughputHeaderWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputHeaderWidthForAngular__CachedResult === undefined) {
            this.getThroughputHeaderWidthForAngular__CachedResult = null;
            this.getThroughputHeaderWidthForAngular__update();
        }
        return this.getThroughputHeaderWidthForAngular__CachedResult;
    }

    public getThroughputHeaderWidthForAngular__update(): void {
        
        Promise.resolve(this.getThroughputHeaderWidthForAngular(
            this.createDomainObserverRegisterFunction('getThroughputHeaderWidthForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputHeaderWidthForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderWidthForAngular__update())
        )).then(__v => this.getThroughputHeaderWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputHeaderWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputHeaderWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getThroughputHeaderHeightForAngular__CachedResult: string = undefined;
    public getThroughputHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputHeaderHeightForAngular__CachedResult === undefined) {
            this.getThroughputHeaderHeightForAngular__CachedResult = null;
            this.getThroughputHeaderHeightForAngular__update();
        }
        return this.getThroughputHeaderHeightForAngular__CachedResult;
    }

    public getThroughputHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getThroughputHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getThroughputHeaderHeightForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputHeaderHeightForAngular__update' + this.computeHash([]), () => this.getThroughputHeaderHeightForAngular__update())
        )).then(__v => this.getThroughputHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesHeaderColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getMachinesHeaderColGapForAngular__CachedResult: string = undefined;
    public getMachinesHeaderColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderColGapForAngular__CachedResult === undefined) {
            this.getMachinesHeaderColGapForAngular__CachedResult = null;
            this.getMachinesHeaderColGapForAngular__update();
        }
        return this.getMachinesHeaderColGapForAngular__CachedResult;
    }

    public getMachinesHeaderColGapForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderColGapForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderColGapForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderColGapForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderColGapForAngular__update())
        )).then(__v => this.getMachinesHeaderColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachinesHeaderHeightForAngular__CachedResult: string = undefined;
    public getMachinesHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderHeightForAngular__CachedResult === undefined) {
            this.getMachinesHeaderHeightForAngular__CachedResult = null;
            this.getMachinesHeaderHeightForAngular__update();
        }
        return this.getMachinesHeaderHeightForAngular__CachedResult;
    }

    public getMachinesHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderHeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderHeightForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderHeightForAngular__update())
        )).then(__v => this.getMachinesHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSlots(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return null;
    }

    public async keyOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getKeyCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.keyOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getKeyCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getKeyCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getKeyCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getKeyCellValueForAngular__update(slot);
        }
        return this.getKeyCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getKeyCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getKeyCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getKeyCellValueForAngular__update' + this.computeHash([slot]), () => this.getKeyCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getKeyCellValueForAngular__update' + this.computeHash([slot]), () => this.getKeyCellValueForAngular__update(slot))
        )).then(__v => this.getKeyCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getKeyCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getKeyCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getKeyCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getKeyCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getKeyCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getKeyCellWidthForAngular__update(slot);
        }
        return this.getKeyCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getKeyCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getKeyCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getKeyCellWidthForAngular__update' + this.computeHash([slot]), () => this.getKeyCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getKeyCellWidthForAngular__update' + this.computeHash([slot]), () => this.getKeyCellWidthForAngular__update(slot))
        )).then(__v => this.getKeyCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getKeyCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getKeyCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getKeyCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getKeyCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getKeyCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getKeyCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getKeyCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getKeyCellHeightForAngular__update(slot);
        }
        return this.getKeyCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getKeyCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getKeyCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getKeyCellHeightForAngular__update' + this.computeHash([slot]), () => this.getKeyCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getKeyCellHeightForAngular__update' + this.computeHash([slot]), () => this.getKeyCellHeightForAngular__update(slot))
        )).then(__v => this.getKeyCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getKeyCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getKeyCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async processedOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getProcessedCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.processedOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProcessedCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProcessedCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getProcessedCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getProcessedCellValueForAngular__update(slot);
        }
        return this.getProcessedCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getProcessedCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getProcessedCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getProcessedCellValueForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getProcessedCellValueForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellValueForAngular__update(slot))
        )).then(__v => this.getProcessedCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getProcessedCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getProcessedCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getProcessedCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProcessedCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getProcessedCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getProcessedCellWidthForAngular__update(slot);
        }
        return this.getProcessedCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getProcessedCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getProcessedCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getProcessedCellWidthForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getProcessedCellWidthForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellWidthForAngular__update(slot))
        )).then(__v => this.getProcessedCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getProcessedCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getProcessedCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProcessedCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getProcessedCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getProcessedCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getProcessedCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getProcessedCellHeightForAngular__update(slot);
        }
        return this.getProcessedCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getProcessedCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getProcessedCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getProcessedCellHeightForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getProcessedCellHeightForAngular__update' + this.computeHash([slot]), () => this.getProcessedCellHeightForAngular__update(slot))
        )).then(__v => this.getProcessedCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getProcessedCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getProcessedCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async errorsOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getErrorsCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.errorsOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getErrorsCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getErrorsCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getErrorsCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getErrorsCellValueForAngular__update(slot);
        }
        return this.getErrorsCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getErrorsCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getErrorsCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getErrorsCellValueForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getErrorsCellValueForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellValueForAngular__update(slot))
        )).then(__v => this.getErrorsCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getErrorsCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getErrorsCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "5rem";
        return val_$;
    }

    private getErrorsCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getErrorsCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getErrorsCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getErrorsCellWidthForAngular__update(slot);
        }
        return this.getErrorsCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getErrorsCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getErrorsCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getErrorsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getErrorsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellWidthForAngular__update(slot))
        )).then(__v => this.getErrorsCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getErrorsCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getErrorsCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorsCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getErrorsCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getErrorsCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getErrorsCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getErrorsCellHeightForAngular__update(slot);
        }
        return this.getErrorsCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getErrorsCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getErrorsCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getErrorsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getErrorsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getErrorsCellHeightForAngular__update(slot))
        )).then(__v => this.getErrorsCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getErrorsCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getErrorsCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async downtimeOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getDowntimeCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.downtimeOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDowntimeCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDowntimeCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getDowntimeCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getDowntimeCellValueForAngular__update(slot);
        }
        return this.getDowntimeCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getDowntimeCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getDowntimeCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getDowntimeCellValueForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getDowntimeCellValueForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellValueForAngular__update(slot))
        )).then(__v => this.getDowntimeCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getDowntimeCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getDowntimeCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getDowntimeCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDowntimeCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getDowntimeCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getDowntimeCellWidthForAngular__update(slot);
        }
        return this.getDowntimeCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getDowntimeCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getDowntimeCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getDowntimeCellWidthForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getDowntimeCellWidthForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellWidthForAngular__update(slot))
        )).then(__v => this.getDowntimeCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDowntimeCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getDowntimeCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDowntimeCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDowntimeCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDowntimeCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getDowntimeCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getDowntimeCellHeightForAngular__update(slot);
        }
        return this.getDowntimeCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getDowntimeCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getDowntimeCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getDowntimeCellHeightForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getDowntimeCellHeightForAngular__update' + this.computeHash([slot]), () => this.getDowntimeCellHeightForAngular__update(slot))
        )).then(__v => this.getDowntimeCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDowntimeCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getDowntimeCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async plantOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getPlantCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.plantOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPlantCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPlantCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getPlantCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getPlantCellValueForAngular__update(slot);
        }
        return this.getPlantCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getPlantCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getPlantCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getPlantCellValueForAngular__update' + this.computeHash([slot]), () => this.getPlantCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getPlantCellValueForAngular__update' + this.computeHash([slot]), () => this.getPlantCellValueForAngular__update(slot))
        )).then(__v => this.getPlantCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getPlantCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getPlantCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getPlantCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPlantCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getPlantCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getPlantCellWidthForAngular__update(slot);
        }
        return this.getPlantCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getPlantCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getPlantCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getPlantCellWidthForAngular__update' + this.computeHash([slot]), () => this.getPlantCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getPlantCellWidthForAngular__update' + this.computeHash([slot]), () => this.getPlantCellWidthForAngular__update(slot))
        )).then(__v => this.getPlantCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPlantCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getPlantCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPlantCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPlantCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPlantCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPlantCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getPlantCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getPlantCellHeightForAngular__update(slot);
        }
        return this.getPlantCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getPlantCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getPlantCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getPlantCellHeightForAngular__update' + this.computeHash([slot]), () => this.getPlantCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getPlantCellHeightForAngular__update' + this.computeHash([slot]), () => this.getPlantCellHeightForAngular__update(slot))
        )).then(__v => this.getPlantCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPlantCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getPlantCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async realMsOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getRealMsCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.realMsOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealMsCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealMsCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealMsCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealMsCellValueForAngular__update(slot);
        }
        return this.getRealMsCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealMsCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealMsCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealMsCellValueForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealMsCellValueForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellValueForAngular__update(slot))
        )).then(__v => this.getRealMsCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getRealMsCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getRealMsCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getRealMsCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealMsCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealMsCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealMsCellWidthForAngular__update(slot);
        }
        return this.getRealMsCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealMsCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealMsCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealMsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealMsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellWidthForAngular__update(slot))
        )).then(__v => this.getRealMsCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRealMsCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getRealMsCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRealMsCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRealMsCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealMsCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealMsCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealMsCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealMsCellHeightForAngular__update(slot);
        }
        return this.getRealMsCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealMsCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealMsCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealMsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealMsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getRealMsCellHeightForAngular__update(slot))
        )).then(__v => this.getRealMsCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRealMsCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getRealMsCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async realSecondsOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getRealSecondsCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.realSecondsOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRealSecondsCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealSecondsCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealSecondsCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealSecondsCellValueForAngular__update(slot);
        }
        return this.getRealSecondsCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealSecondsCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealSecondsCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealSecondsCellValueForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealSecondsCellValueForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellValueForAngular__update(slot))
        )).then(__v => this.getRealSecondsCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getRealSecondsCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getRealSecondsCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getRealSecondsCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealSecondsCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealSecondsCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealSecondsCellWidthForAngular__update(slot);
        }
        return this.getRealSecondsCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealSecondsCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealSecondsCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealSecondsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealSecondsCellWidthForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellWidthForAngular__update(slot))
        )).then(__v => this.getRealSecondsCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRealSecondsCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getRealSecondsCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRealSecondsCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRealSecondsCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRealSecondsCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRealSecondsCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getRealSecondsCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getRealSecondsCellHeightForAngular__update(slot);
        }
        return this.getRealSecondsCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getRealSecondsCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getRealSecondsCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getRealSecondsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getRealSecondsCellHeightForAngular__update' + this.computeHash([slot]), () => this.getRealSecondsCellHeightForAngular__update(slot))
        )).then(__v => this.getRealSecondsCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRealSecondsCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getRealSecondsCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async consumptionOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getConsumptionCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.consumptionOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConsumptionCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getConsumptionCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getConsumptionCellValueForAngular__update(slot);
        }
        return this.getConsumptionCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getConsumptionCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getConsumptionCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellValueForAngular__update(slot))
        )).then(__v => this.getConsumptionCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getConsumptionCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getConsumptionCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "7rem";
        return val_$;
    }

    private getConsumptionCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getConsumptionCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getConsumptionCellWidthForAngular__update(slot);
        }
        return this.getConsumptionCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getConsumptionCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getConsumptionCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getConsumptionCellWidthForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellWidthForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellWidthForAngular__update(slot))
        )).then(__v => this.getConsumptionCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConsumptionCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getConsumptionCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getConsumptionCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getConsumptionCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getConsumptionCellHeightForAngular__update(slot);
        }
        return this.getConsumptionCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getConsumptionCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getConsumptionCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getConsumptionCellHeightForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellHeightForAngular__update' + this.computeHash([slot]), () => this.getConsumptionCellHeightForAngular__update(slot))
        )).then(__v => this.getConsumptionCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConsumptionCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getConsumptionCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async throughputOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getThroughputCellValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.throughputOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getThroughputCellValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputCellValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getThroughputCellValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getThroughputCellValueForAngular__update(slot);
        }
        return this.getThroughputCellValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getThroughputCellValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getThroughputCellValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getThroughputCellValueForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getThroughputCellValueForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellValueForAngular__update(slot))
        )).then(__v => this.getThroughputCellValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getThroughputCellValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getThroughputCellValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputCellWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "9rem";
        return val_$;
    }

    private getThroughputCellWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getThroughputCellWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputCellWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getThroughputCellWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getThroughputCellWidthForAngular__update(slot);
        }
        return this.getThroughputCellWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getThroughputCellWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getThroughputCellWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getThroughputCellWidthForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getThroughputCellWidthForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellWidthForAngular__update(slot))
        )).then(__v => this.getThroughputCellWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getThroughputCellWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getThroughputCellWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputCellHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getThroughputCellHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getThroughputCellHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputCellHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getThroughputCellHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getThroughputCellHeightForAngular__update(slot);
        }
        return this.getThroughputCellHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getThroughputCellHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getThroughputCellHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getThroughputCellHeightForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getThroughputCellHeightForAngular__update' + this.computeHash([slot]), () => this.getThroughputCellHeightForAngular__update(slot))
        )).then(__v => this.getThroughputCellHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getThroughputCellHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getThroughputCellHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowColGap(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getMachineRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineRowColGapForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowColGapForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getMachineRowColGapForAngular__CachedResult.set([slot.getGemId()], null);
            this.getMachineRowColGapForAngular__update(slot);
        }
        return this.getMachineRowColGapForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getMachineRowColGapForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getMachineRowColGapForAngular(slot,
            this.createDomainObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([slot]), () => this.getMachineRowColGapForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getMachineRowColGapForAngular__update' + this.computeHash([slot]), () => this.getMachineRowColGapForAngular__update(slot))
        )).then(__v => this.getMachineRowColGapForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineRowColGapForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getMachineRowColGap(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineRowHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachineRowHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineRowHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getMachineRowHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getMachineRowHeightForAngular__update(slot);
        }
        return this.getMachineRowHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getMachineRowHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getMachineRowHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([slot]), () => this.getMachineRowHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getMachineRowHeightForAngular__update' + this.computeHash([slot]), () => this.getMachineRowHeightForAngular__update(slot))
        )).then(__v => this.getMachineRowHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineRowHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getMachineRowHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSlots(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<SimMachine> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<SimMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachinesBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getMachinesBodyRowGapForAngular__CachedResult: string = undefined;
    public getMachinesBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesBodyRowGapForAngular__CachedResult === undefined) {
            this.getMachinesBodyRowGapForAngular__CachedResult = null;
            this.getMachinesBodyRowGapForAngular__update();
        }
        return this.getMachinesBodyRowGapForAngular__CachedResult;
    }

    public getMachinesBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachinesBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachinesBodyRowGapForAngular__update' + this.computeHash([]), () => this.getMachinesBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesBodyRowGapForAngular__update' + this.computeHash([]), () => this.getMachinesBodyRowGapForAngular__update())
        )).then(__v => this.getMachinesBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachinesBodyHeightForAngular__CachedResult: string = undefined;
    public getMachinesBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesBodyHeightForAngular__CachedResult === undefined) {
            this.getMachinesBodyHeightForAngular__CachedResult = null;
            this.getMachinesBodyHeightForAngular__update();
        }
        return this.getMachinesBodyHeightForAngular__CachedResult;
    }

    public getMachinesBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachinesBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachinesBodyHeightForAngular__update' + this.computeHash([]), () => this.getMachinesBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesBodyHeightForAngular__update' + this.computeHash([]), () => this.getMachinesBodyHeightForAngular__update())
        )).then(__v => this.getMachinesBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSlots()));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                }
            }
        }
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_ComparisonMachines_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_ComparisonMachines_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initIt0Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
ComparisonMachinesTOP["__class"] = "gui.simulation.ComparisonMachinesTOP";



