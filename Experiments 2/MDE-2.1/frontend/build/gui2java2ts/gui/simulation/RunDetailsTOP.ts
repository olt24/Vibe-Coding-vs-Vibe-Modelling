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
export abstract class RunDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunDetailsTOP.nextId++;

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
            let hash: number = RunDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_RunDetails_run_RoutingId: number;

    /*private*/ _openLogs: string;

    _openLogsSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_RunDetails_run_RoutingId === undefined) { this.gui_simulation_RunDetails_run_RoutingId = null; }
        if (this._openLogs === undefined) { this._openLogs = null; }
        this._openLogsSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.RunDetails" + this.uniqueIdentifier);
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

    public getOpenLogs(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._openLogs;
    }

    private getOpenLogsForAngular__CachedResult: string = undefined;
    public getOpenLogsForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOpenLogsForAngular__CachedResult === undefined) {
            this.getOpenLogsForAngular__CachedResult = null;
            this.getOpenLogsForAngular__update();
        }
        return this.getOpenLogsForAngular__CachedResult;
    }

    public getOpenLogsForAngular__update(): void {
        
        Promise.resolve(this.getOpenLogsForAngular(
            this.createDomainObserverRegisterFunction('getOpenLogsForAngular__update' + this.computeHash([]), () => this.getOpenLogsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOpenLogsForAngular__update' + this.computeHash([]), () => this.getOpenLogsForAngular__update())
        )).then(__v => this.getOpenLogsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOpenLogsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getOpenLogs(__regObsToDomainObj, __regObsToStateVar), "_openLogs");
    }

    public notifyOpenLogsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_openLogs", "gui.simulation.RunDetails" + this.uniqueIdentifier);
        this.getOpenLogsForAngular__update();
    }

    public setOpenLogs(val: string) {
        this._openLogsSetExternally = true;
        this._openLogs = val;
        this.notifyOpenLogsObservers();
    }

    setOpenLogsInternal(val: string) {
        this._openLogs = val;
    }

    public getIdLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDetailsIdValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getIdLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailsIdValueForAngular__CachedResult: string = undefined;
    public getDetailsIdValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsIdValueForAngular__CachedResult === undefined) {
            this.getDetailsIdValueForAngular__CachedResult = null;
            this.getDetailsIdValueForAngular__update();
        }
        return this.getDetailsIdValueForAngular__CachedResult;
    }

    public getDetailsIdValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsIdValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsIdValueForAngular__update' + this.computeHash([]), () => this.getDetailsIdValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsIdValueForAngular__update' + this.computeHash([]), () => this.getDetailsIdValueForAngular__update())
        )).then(__v => this.getDetailsIdValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsIdValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsIdValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsIdSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.5rem";
        return val_$;
    }

    private getDetailsIdSizeForAngular__CachedResult: string = undefined;
    public getDetailsIdSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsIdSizeForAngular__CachedResult === undefined) {
            this.getDetailsIdSizeForAngular__CachedResult = null;
            this.getDetailsIdSizeForAngular__update();
        }
        return this.getDetailsIdSizeForAngular__CachedResult;
    }

    public getDetailsIdSizeForAngular__update(): void {
        
        Promise.resolve(this.getDetailsIdSizeForAngular(
            this.createDomainObserverRegisterFunction('getDetailsIdSizeForAngular__update' + this.computeHash([]), () => this.getDetailsIdSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsIdSizeForAngular__update' + this.computeHash([]), () => this.getDetailsIdSizeForAngular__update())
        )).then(__v => this.getDetailsIdSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsIdSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsIdSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsIdWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDetailsIdWeightForAngular__CachedResult: string = undefined;
    public getDetailsIdWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsIdWeightForAngular__CachedResult === undefined) {
            this.getDetailsIdWeightForAngular__CachedResult = null;
            this.getDetailsIdWeightForAngular__update();
        }
        return this.getDetailsIdWeightForAngular__CachedResult;
    }

    public getDetailsIdWeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsIdWeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsIdWeightForAngular__update' + this.computeHash([]), () => this.getDetailsIdWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsIdWeightForAngular__update' + this.computeHash([]), () => this.getDetailsIdWeightForAngular__update())
        )).then(__v => this.getDetailsIdWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsIdWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsIdWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsIdHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailsIdHeightForAngular__CachedResult: string = undefined;
    public getDetailsIdHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsIdHeightForAngular__CachedResult === undefined) {
            this.getDetailsIdHeightForAngular__CachedResult = null;
            this.getDetailsIdHeightForAngular__update();
        }
        return this.getDetailsIdHeightForAngular__CachedResult;
    }

    public getDetailsIdHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsIdHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsIdHeightForAngular__update' + this.computeHash([]), () => this.getDetailsIdHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsIdHeightForAngular__update' + this.computeHash([]), () => this.getDetailsIdHeightForAngular__update())
        )).then(__v => this.getDetailsIdHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsIdHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsIdHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDetailsModeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getModeLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailsModeValueForAngular__CachedResult: string = undefined;
    public getDetailsModeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsModeValueForAngular__CachedResult === undefined) {
            this.getDetailsModeValueForAngular__CachedResult = null;
            this.getDetailsModeValueForAngular__update();
        }
        return this.getDetailsModeValueForAngular__CachedResult;
    }

    public getDetailsModeValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsModeValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsModeValueForAngular__update' + this.computeHash([]), () => this.getDetailsModeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsModeValueForAngular__update' + this.computeHash([]), () => this.getDetailsModeValueForAngular__update())
        )).then(__v => this.getDetailsModeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsModeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsModeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsModeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailsModeHeightForAngular__CachedResult: string = undefined;
    public getDetailsModeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsModeHeightForAngular__CachedResult === undefined) {
            this.getDetailsModeHeightForAngular__CachedResult = null;
            this.getDetailsModeHeightForAngular__update();
        }
        return this.getDetailsModeHeightForAngular__CachedResult;
    }

    public getDetailsModeHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsModeHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsModeHeightForAngular__update' + this.computeHash([]), () => this.getDetailsModeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsModeHeightForAngular__update' + this.computeHash([]), () => this.getDetailsModeHeightForAngular__update())
        )).then(__v => this.getDetailsModeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsModeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsModeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSummaryLine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDetailsSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSummaryLine(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDetailsSummaryValueForAngular__CachedResult: string = undefined;
    public getDetailsSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsSummaryValueForAngular__CachedResult === undefined) {
            this.getDetailsSummaryValueForAngular__CachedResult = null;
            this.getDetailsSummaryValueForAngular__update();
        }
        return this.getDetailsSummaryValueForAngular__CachedResult;
    }

    public getDetailsSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsSummaryValueForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsSummaryValueForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryValueForAngular__update())
        )).then(__v => this.getDetailsSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsSummaryWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getDetailsSummaryWeightForAngular__CachedResult: string = undefined;
    public getDetailsSummaryWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsSummaryWeightForAngular__CachedResult === undefined) {
            this.getDetailsSummaryWeightForAngular__CachedResult = null;
            this.getDetailsSummaryWeightForAngular__update();
        }
        return this.getDetailsSummaryWeightForAngular__CachedResult;
    }

    public getDetailsSummaryWeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsSummaryWeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsSummaryWeightForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsSummaryWeightForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryWeightForAngular__update())
        )).then(__v => this.getDetailsSummaryWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsSummaryWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsSummaryWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsSummaryHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getDetailsSummaryHeightForAngular__CachedResult: string = undefined;
    public getDetailsSummaryHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsSummaryHeightForAngular__CachedResult === undefined) {
            this.getDetailsSummaryHeightForAngular__CachedResult = null;
            this.getDetailsSummaryHeightForAngular__update();
        }
        return this.getDetailsSummaryHeightForAngular__CachedResult;
    }

    public getDetailsSummaryHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsSummaryHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsSummaryHeightForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsSummaryHeightForAngular__update' + this.computeHash([]), () => this.getDetailsSummaryHeightForAngular__update())
        )).then(__v => this.getDetailsSummaryHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsSummaryHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsSummaryHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isWorking(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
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
        const val_$: string = "Stop";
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

    public async stopButtonLeftClick(event_$: void) {
        if (await this.stopRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.stopRun()));
        }
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isWorking(__regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard0ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard0ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard0ConditionForAngular__CachedResult === undefined) {
            this.getGuard0ConditionForAngular__CachedResult = null;
            this.getGuard0ConditionForAngular__update();
        }
        return this.getGuard0ConditionForAngular__CachedResult;
    }

    public getGuard0ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard0ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard0ConditionForAngular__update' + this.computeHash([]), () => this.getGuard0ConditionForAngular__update())
        )).then(__v => this.getGuard0ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard0ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard0Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStopAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStopAreaHeightForAngular__CachedResult: string = undefined;
    public getStopAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStopAreaHeightForAngular__CachedResult === undefined) {
            this.getStopAreaHeightForAngular__CachedResult = null;
            this.getStopAreaHeightForAngular__update();
        }
        return this.getStopAreaHeightForAngular__CachedResult;
    }

    public getStopAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getStopAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getStopAreaHeightForAngular__update' + this.computeHash([]), () => this.getStopAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStopAreaHeightForAngular__update' + this.computeHash([]), () => this.getStopAreaHeightForAngular__update())
        )).then(__v => this.getStopAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStopAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStopAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isEnded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public async restartRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRestartButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Restart";
        return val_$;
    }

    private getRestartButtonLabelForAngular__CachedResult: string = undefined;
    public getRestartButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestartButtonLabelForAngular__CachedResult === undefined) {
            this.getRestartButtonLabelForAngular__CachedResult = null;
            this.getRestartButtonLabelForAngular__update();
        }
        return this.getRestartButtonLabelForAngular__CachedResult;
    }

    public getRestartButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getRestartButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getRestartButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestartButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestartButtonLabelForAngular__update' + this.computeHash([]), () => this.getRestartButtonLabelForAngular__update())
        )).then(__v => this.getRestartButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestartButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRestartButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public async restartButtonLeftClick(event_$: void) {
        if (await this.restartRun() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.restartRun()));
        }
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isEnded(__regObsToDomainObj, __regObsToStateVar);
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

    public getRestartAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRestartAreaHeightForAngular__CachedResult: string = undefined;
    public getRestartAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRestartAreaHeightForAngular__CachedResult === undefined) {
            this.getRestartAreaHeightForAngular__CachedResult = null;
            this.getRestartAreaHeightForAngular__update();
        }
        return this.getRestartAreaHeightForAngular__CachedResult;
    }

    public getRestartAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getRestartAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getRestartAreaHeightForAngular__update' + this.computeHash([]), () => this.getRestartAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRestartAreaHeightForAngular__update' + this.computeHash([]), () => this.getRestartAreaHeightForAngular__update())
        )).then(__v => this.getRestartAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRestartAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRestartAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public async getExportText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public getExportButtonFileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getExportFileName(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExportButtonFileNameForAngular__CachedResult: string = undefined;
    public getExportButtonFileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonFileNameForAngular__CachedResult === undefined) {
            this.getExportButtonFileNameForAngular__CachedResult = null;
            this.getExportButtonFileNameForAngular__update();
        }
        return this.getExportButtonFileNameForAngular__CachedResult;
    }

    public getExportButtonFileNameForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonFileNameForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonFileNameForAngular__update' + this.computeHash([]), () => this.getExportButtonFileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonFileNameForAngular__update' + this.computeHash([]), () => this.getExportButtonFileNameForAngular__update())
        )).then(__v => this.getExportButtonFileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonFileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonFileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getExportButtonContent(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getExportText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExportButtonContentForAngular__CachedResult: string = undefined;
    public getExportButtonContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonContentForAngular__CachedResult === undefined) {
            this.getExportButtonContentForAngular__CachedResult = null;
            this.getExportButtonContentForAngular__update();
        }
        return this.getExportButtonContentForAngular__CachedResult;
    }

    public getExportButtonContentForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonContentForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonContentForAngular__update' + this.computeHash([]), () => this.getExportButtonContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonContentForAngular__update' + this.computeHash([]), () => this.getExportButtonContentForAngular__update())
        )).then(__v => this.getExportButtonContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getExportButtonContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getExportButtonContent(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportButtonContentType(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "application/json";
        return val_$;
    }

    private getExportButtonContentTypeForAngular__CachedResult: string = undefined;
    public getExportButtonContentTypeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonContentTypeForAngular__CachedResult === undefined) {
            this.getExportButtonContentTypeForAngular__CachedResult = null;
            this.getExportButtonContentTypeForAngular__update();
        }
        return this.getExportButtonContentTypeForAngular__CachedResult;
    }

    public getExportButtonContentTypeForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonContentTypeForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonContentTypeForAngular__update' + this.computeHash([]), () => this.getExportButtonContentTypeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonContentTypeForAngular__update' + this.computeHash([]), () => this.getExportButtonContentTypeForAngular__update())
        )).then(__v => this.getExportButtonContentTypeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonContentTypeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonContentType(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Export configuration";
        return val_$;
    }

    private getExportButtonLabelForAngular__CachedResult: string = undefined;
    public getExportButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportButtonLabelForAngular__CachedResult === undefined) {
            this.getExportButtonLabelForAngular__CachedResult = null;
            this.getExportButtonLabelForAngular__update();
        }
        return this.getExportButtonLabelForAngular__CachedResult;
    }

    public getExportButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getExportButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getExportButtonLabelForAngular__update' + this.computeHash([]), () => this.getExportButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportButtonLabelForAngular__update' + this.computeHash([]), () => this.getExportButtonLabelForAngular__update())
        )).then(__v => this.getExportButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getExportAreaHeightForAngular__CachedResult: string = undefined;
    public getExportAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportAreaHeightForAngular__CachedResult === undefined) {
            this.getExportAreaHeightForAngular__CachedResult = null;
            this.getExportAreaHeightForAngular__update();
        }
        return this.getExportAreaHeightForAngular__CachedResult;
    }

    public getExportAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getExportAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getExportAreaHeightForAngular__update' + this.computeHash([]), () => this.getExportAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportAreaHeightForAngular__update' + this.computeHash([]), () => this.getExportAreaHeightForAngular__update())
        )).then(__v => this.getExportAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExportAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getOrderedSlots(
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

    public async getSlotKeyTextValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.keyOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotKeyTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotKeyTextValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotKeyTextValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotKeyTextValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotKeyTextValueForAngular__update(slot);
        }
        return this.getSlotKeyTextValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotKeyTextValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotKeyTextValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotKeyTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotKeyTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextValueForAngular__update(slot))
        )).then(__v => this.getSlotKeyTextValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getSlotKeyTextValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getSlotKeyTextValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotKeyTextWeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getSlotKeyTextWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotKeyTextWeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotKeyTextWeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotKeyTextWeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotKeyTextWeightForAngular__update(slot);
        }
        return this.getSlotKeyTextWeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotKeyTextWeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotKeyTextWeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotKeyTextWeightForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextWeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotKeyTextWeightForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextWeightForAngular__update(slot))
        )).then(__v => this.getSlotKeyTextWeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotKeyTextWeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotKeyTextWeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotKeyTextWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "12rem";
        return val_$;
    }

    private getSlotKeyTextWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotKeyTextWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotKeyTextWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotKeyTextWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotKeyTextWidthForAngular__update(slot);
        }
        return this.getSlotKeyTextWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotKeyTextWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotKeyTextWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotKeyTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotKeyTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextWidthForAngular__update(slot))
        )).then(__v => this.getSlotKeyTextWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotKeyTextWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotKeyTextWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotKeyTextHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSlotKeyTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotKeyTextHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotKeyTextHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotKeyTextHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotKeyTextHeightForAngular__update(slot);
        }
        return this.getSlotKeyTextHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotKeyTextHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotKeyTextHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotKeyTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotKeyTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotKeyTextHeightForAngular__update(slot))
        )).then(__v => this.getSlotKeyTextHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotKeyTextHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotKeyTextHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async processedOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getSlotProcessedTextValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.processedOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotProcessedTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotProcessedTextValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotProcessedTextValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotProcessedTextValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotProcessedTextValueForAngular__update(slot);
        }
        return this.getSlotProcessedTextValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotProcessedTextValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotProcessedTextValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotProcessedTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotProcessedTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextValueForAngular__update(slot))
        )).then(__v => this.getSlotProcessedTextValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getSlotProcessedTextValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getSlotProcessedTextValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotProcessedTextWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getSlotProcessedTextWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotProcessedTextWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotProcessedTextWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotProcessedTextWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotProcessedTextWidthForAngular__update(slot);
        }
        return this.getSlotProcessedTextWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotProcessedTextWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotProcessedTextWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotProcessedTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotProcessedTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextWidthForAngular__update(slot))
        )).then(__v => this.getSlotProcessedTextWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotProcessedTextWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotProcessedTextWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotProcessedTextHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSlotProcessedTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotProcessedTextHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotProcessedTextHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotProcessedTextHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotProcessedTextHeightForAngular__update(slot);
        }
        return this.getSlotProcessedTextHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotProcessedTextHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotProcessedTextHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotProcessedTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotProcessedTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotProcessedTextHeightForAngular__update(slot))
        )).then(__v => this.getSlotProcessedTextHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotProcessedTextHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotProcessedTextHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public stateOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSlotStateTextValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = this.stateOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotStateTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotStateTextValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotStateTextValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotStateTextValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotStateTextValueForAngular__update(slot);
        }
        return this.getSlotStateTextValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotStateTextValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotStateTextValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotStateTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotStateTextValueForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextValueForAngular__update(slot))
        )).then(__v => this.getSlotStateTextValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotStateTextValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotStateTextValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotStateTextWidth(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getSlotStateTextWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotStateTextWidthForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotStateTextWidthForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotStateTextWidthForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotStateTextWidthForAngular__update(slot);
        }
        return this.getSlotStateTextWidthForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotStateTextWidthForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotStateTextWidthForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotStateTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextWidthForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotStateTextWidthForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextWidthForAngular__update(slot))
        )).then(__v => this.getSlotStateTextWidthForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotStateTextWidthForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotStateTextWidth(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotStateTextHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSlotStateTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotStateTextHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotStateTextHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotStateTextHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotStateTextHeightForAngular__update(slot);
        }
        return this.getSlotStateTextHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotStateTextHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotStateTextHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotStateTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotStateTextHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotStateTextHeightForAngular__update(slot))
        )).then(__v => this.getSlotStateTextHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotStateTextHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotStateTextHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async toggleLabel(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async toggleLog(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async getLogToggleLabel(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = await this.toggleLabel(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogToggleLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLogToggleLabelForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogToggleLabelForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getLogToggleLabelForAngular__CachedResult.set([slot.getGemId()], null);
            this.getLogToggleLabelForAngular__update(slot);
        }
        return this.getLogToggleLabelForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getLogToggleLabelForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getLogToggleLabelForAngular(slot,
            this.createDomainObserverRegisterFunction('getLogToggleLabelForAngular__update' + this.computeHash([slot]), () => this.getLogToggleLabelForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getLogToggleLabelForAngular__update' + this.computeHash([slot]), () => this.getLogToggleLabelForAngular__update(slot))
        )).then(__v => this.getLogToggleLabelForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getLogToggleLabelForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(slot);
        return await this.getLogToggleLabel(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async logToggleLeftClick(event_$: void, slot: SimMachine) {
        if (await this.toggleLog(slot) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.toggleLog(slot)));
        }
    }

    public getSlotHeaderColGap(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSlotHeaderColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotHeaderColGapForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeaderColGapForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotHeaderColGapForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotHeaderColGapForAngular__update(slot);
        }
        return this.getSlotHeaderColGapForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotHeaderColGapForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotHeaderColGapForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotHeaderColGapForAngular__update' + this.computeHash([slot]), () => this.getSlotHeaderColGapForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotHeaderColGapForAngular__update' + this.computeHash([slot]), () => this.getSlotHeaderColGapForAngular__update(slot))
        )).then(__v => this.getSlotHeaderColGapForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotHeaderColGapForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotHeaderColGap(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotHeaderHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotHeaderHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotHeaderHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotHeaderHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotHeaderHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotHeaderHeightForAngular__update(slot);
        }
        return this.getSlotHeaderHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotHeaderHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotHeaderHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotHeaderHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotHeaderHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotHeaderHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotHeaderHeightForAngular__update(slot))
        )).then(__v => this.getSlotHeaderHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotHeaderHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotHeaderHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async isLogOpen(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public logOf(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getLogTextValue(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = this.logOf(slot, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLogTextValueForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogTextValueForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getLogTextValueForAngular__CachedResult.set([slot.getGemId()], null);
            this.getLogTextValueForAngular__update(slot);
        }
        return this.getLogTextValueForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getLogTextValueForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getLogTextValueForAngular(slot,
            this.createDomainObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([slot]), () => this.getLogTextValueForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([slot]), () => this.getLogTextValueForAngular__update(slot))
        )).then(__v => this.getLogTextValueForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLogTextValueForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getLogTextValue(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getLogTextHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLogTextHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLogTextHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogTextHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getLogTextHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getLogTextHeightForAngular__update(slot);
        }
        return this.getLogTextHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getLogTextHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getLogTextHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getLogTextHeightForAngular__update' + this.computeHash([slot]), () => this.getLogTextHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getLogTextHeightForAngular__update' + this.computeHash([slot]), () => this.getLogTextHeightForAngular__update(slot))
        )).then(__v => this.getLogTextHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLogTextHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getLogTextHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        return await this.isLogOpen(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard3ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard3ConditionForAngular__ChangeDetection(slot: SimMachine): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard3ConditionForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getGuard3ConditionForAngular__CachedResult.set([slot.getGemId()], null);
            this.getGuard3ConditionForAngular__update(slot);
        }
        return this.getGuard3ConditionForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getGuard3ConditionForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getGuard3ConditionForAngular(slot,
            this.createDomainObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([slot]), () => this.getGuard3ConditionForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getGuard3ConditionForAngular__update' + this.computeHash([slot]), () => this.getGuard3ConditionForAngular__update(slot))
        )).then(__v => this.getGuard3ConditionForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getGuard3ConditionForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        __regObsToDomainObj(slot);
        return await this.getGuard3Condition(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getLogAreaHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLogAreaHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLogAreaHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogAreaHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getLogAreaHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getLogAreaHeightForAngular__update(slot);
        }
        return this.getLogAreaHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getLogAreaHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getLogAreaHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getLogAreaHeightForAngular__update' + this.computeHash([slot]), () => this.getLogAreaHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getLogAreaHeightForAngular__update' + this.computeHash([slot]), () => this.getLogAreaHeightForAngular__update(slot))
        )).then(__v => this.getLogAreaHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLogAreaHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getLogAreaHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotBlockRowGap(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getSlotBlockRowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotBlockRowGapForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBlockRowGapForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotBlockRowGapForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotBlockRowGapForAngular__update(slot);
        }
        return this.getSlotBlockRowGapForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotBlockRowGapForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotBlockRowGapForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotBlockRowGapForAngular__update' + this.computeHash([slot]), () => this.getSlotBlockRowGapForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotBlockRowGapForAngular__update' + this.computeHash([slot]), () => this.getSlotBlockRowGapForAngular__update(slot))
        )).then(__v => this.getSlotBlockRowGapForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotBlockRowGapForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotBlockRowGap(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotBlockHeight(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotBlockHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getSlotBlockHeightForAngular__ChangeDetection(slot: SimMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBlockHeightForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotBlockHeightForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotBlockHeightForAngular__update(slot);
        }
        return this.getSlotBlockHeightForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotBlockHeightForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotBlockHeightForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotBlockHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotBlockHeightForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotBlockHeightForAngular__update' + this.computeHash([slot]), () => this.getSlotBlockHeightForAngular__update(slot))
        )).then(__v => this.getSlotBlockHeightForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotBlockHeightForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(slot);
        return this.getSlotBlockHeight(slot, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getOrderedSlots(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<SimMachine> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<SimMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt2IterableForAngular__CachedResult === undefined) {
            this.getIt2IterableForAngular__CachedResult = null;
            this.getIt2IterableForAngular__update();
        }
        return this.getIt2IterableForAngular__CachedResult;
    }

    public getIt2IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt2IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update())
        )).then(__v => this.getIt2IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt2IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSlotListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSlotListRowGapForAngular__CachedResult: string = undefined;
    public getSlotListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotListRowGapForAngular__CachedResult === undefined) {
            this.getSlotListRowGapForAngular__CachedResult = null;
            this.getSlotListRowGapForAngular__update();
        }
        return this.getSlotListRowGapForAngular__CachedResult;
    }

    public getSlotListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotListRowGapForAngular__update' + this.computeHash([]), () => this.getSlotListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotListRowGapForAngular__update' + this.computeHash([]), () => this.getSlotListRowGapForAngular__update())
        )).then(__v => this.getSlotListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotListRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotListHeightForAngular__CachedResult: string = undefined;
    public getSlotListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotListHeightForAngular__CachedResult === undefined) {
            this.getSlotListHeightForAngular__CachedResult = null;
            this.getSlotListHeightForAngular__update();
        }
        return this.getSlotListHeightForAngular__CachedResult;
    }

    public getSlotListHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotListHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotListHeightForAngular__update' + this.computeHash([]), () => this.getSlotListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotListHeightForAngular__update' + this.computeHash([]), () => this.getSlotListHeightForAngular__update())
        )).then(__v => this.getSlotListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getDetailsBodyRowGapForAngular__CachedResult: string = undefined;
    public getDetailsBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyRowGapForAngular__CachedResult === undefined) {
            this.getDetailsBodyRowGapForAngular__CachedResult = null;
            this.getDetailsBodyRowGapForAngular__update();
        }
        return this.getDetailsBodyRowGapForAngular__CachedResult;
    }

    public getDetailsBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsBodyRowGapForAngular__update())
        )).then(__v => this.getDetailsBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsBodyHeightForAngular__CachedResult: string = undefined;
    public getDetailsBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsBodyHeightForAngular__CachedResult === undefined) {
            this.getDetailsBodyHeightForAngular__CachedResult = null;
            this.getDetailsBodyHeightForAngular__update();
        }
        return this.getDetailsBodyHeightForAngular__CachedResult;
    }

    public getDetailsBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsBodyHeightForAngular__update' + this.computeHash([]), () => this.getDetailsBodyHeightForAngular__update())
        )).then(__v => this.getDetailsBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getOrderedSlots()));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                }
            }
        }
    }

    async initOpenLogs() {
        if (!this._openLogsSetExternally){
        }
        await this.initIt2Iterable();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_RunDetails_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_RunDetails_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initOpenLogs();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
RunDetailsTOP["__class"] = "gui.simulation.RunDetailsTOP";



