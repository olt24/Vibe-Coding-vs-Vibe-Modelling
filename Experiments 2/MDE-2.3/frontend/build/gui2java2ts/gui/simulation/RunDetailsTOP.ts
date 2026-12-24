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

    /*private*/ _closed: (p1: void) => void;

    _closedSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_RunDetails_run_RoutingId === undefined) { this.gui_simulation_RunDetails_run_RoutingId = null; }
        if (this._closed === undefined) { this._closed = null; }
        this._closedSetExternally = false;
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

    public getClosed(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(this._closed));
    }

    private getClosedForAngular__CachedResult: (p1: void) => void = undefined;
    public getClosedForAngular__ChangeDetection(): (p1: void) => void {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getClosedForAngular__CachedResult === undefined) {
            this.getClosedForAngular__CachedResult = null;
            this.getClosedForAngular__update();
        }
        return this.getClosedForAngular__CachedResult;
    }

    public getClosedForAngular__update(): void {
        
        Promise.resolve(this.getClosedForAngular(
            this.createDomainObserverRegisterFunction('getClosedForAngular__update' + this.computeHash([]), () => this.getClosedForAngular__update()),
            this.createStateVarObserverRegisterFunction('getClosedForAngular__update' + this.computeHash([]), () => this.getClosedForAngular__update())
        )).then(__v => this.getClosedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getClosedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(__regObsToStateVar(this.getClosed(), "_closed")));
    }

    public notifyClosedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_closed", "gui.simulation.RunDetails" + this.uniqueIdentifier);
        this.getClosedForAngular__update();
    }

    public setClosed(val: (p1: void) => void) {
        this._closedSetExternally = true;
        this._closed = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
        this.notifyClosedObservers();
    }

    setClosedInternal(val: (p1: void) => void) {
        this._closed = <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(val));
    }

    public getTitle(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTitle(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunTitleValueForAngular__CachedResult: string = undefined;
    public getRunTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunTitleValueForAngular__CachedResult === undefined) {
            this.getRunTitleValueForAngular__CachedResult = null;
            this.getRunTitleValueForAngular__update();
        }
        return this.getRunTitleValueForAngular__CachedResult;
    }

    public getRunTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getRunTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getRunTitleValueForAngular__update' + this.computeHash([]), () => this.getRunTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunTitleValueForAngular__update' + this.computeHash([]), () => this.getRunTitleValueForAngular__update())
        )).then(__v => this.getRunTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunIdValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getIdText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunIdValueForAngular__CachedResult: string = undefined;
    public getRunIdValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunIdValueForAngular__CachedResult === undefined) {
            this.getRunIdValueForAngular__CachedResult = null;
            this.getRunIdValueForAngular__update();
        }
        return this.getRunIdValueForAngular__CachedResult;
    }

    public getRunIdValueForAngular__update(): void {
        
        Promise.resolve(this.getRunIdValueForAngular(
            this.createDomainObserverRegisterFunction('getRunIdValueForAngular__update' + this.computeHash([]), () => this.getRunIdValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunIdValueForAngular__update' + this.computeHash([]), () => this.getRunIdValueForAngular__update())
        )).then(__v => this.getRunIdValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunIdValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunIdValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSummary(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getSummary(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunSummaryValueForAngular__CachedResult: string = undefined;
    public getRunSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunSummaryValueForAngular__CachedResult === undefined) {
            this.getRunSummaryValueForAngular__CachedResult = null;
            this.getRunSummaryValueForAngular__update();
        }
        return this.getRunSummaryValueForAngular__CachedResult;
    }

    public getRunSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getRunSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getRunSummaryValueForAngular__update' + this.computeHash([]), () => this.getRunSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunSummaryValueForAngular__update' + this.computeHash([]), () => this.getRunSummaryValueForAngular__update())
        )).then(__v => this.getRunSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunModeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getModeText(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunModeValueForAngular__CachedResult: string = undefined;
    public getRunModeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunModeValueForAngular__CachedResult === undefined) {
            this.getRunModeValueForAngular__CachedResult = null;
            this.getRunModeValueForAngular__update();
        }
        return this.getRunModeValueForAngular__CachedResult;
    }

    public getRunModeValueForAngular__update(): void {
        
        Promise.resolve(this.getRunModeValueForAngular(
            this.createDomainObserverRegisterFunction('getRunModeValueForAngular__update' + this.computeHash([]), () => this.getRunModeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunModeValueForAngular__update' + this.computeHash([]), () => this.getRunModeValueForAngular__update())
        )).then(__v => this.getRunModeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunModeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunModeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunning(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async stop(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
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
        if (await this.stop(this.getRun()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.stop(this.getRun())));
        }
    }

    public async restart(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: void) => void> {
        __regObsToDomainObj(val_$_$0);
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
        if (await this.restart(this.getRun()) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.restart(this.getRun())));
        }
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunning(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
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

    public getExportName(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getExportContent(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getFileDownloadButton1FileName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getExportName(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFileDownloadButton1FileNameForAngular__CachedResult: string = undefined;
    public getFileDownloadButton1FileNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileDownloadButton1FileNameForAngular__CachedResult === undefined) {
            this.getFileDownloadButton1FileNameForAngular__CachedResult = null;
            this.getFileDownloadButton1FileNameForAngular__update();
        }
        return this.getFileDownloadButton1FileNameForAngular__CachedResult;
    }

    public getFileDownloadButton1FileNameForAngular__update(): void {
        
        Promise.resolve(this.getFileDownloadButton1FileNameForAngular(
            this.createDomainObserverRegisterFunction('getFileDownloadButton1FileNameForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton1FileNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileDownloadButton1FileNameForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton1FileNameForAngular__update())
        )).then(__v => this.getFileDownloadButton1FileNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFileDownloadButton1FileNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFileDownloadButton1FileName(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFileDownloadButton1Content(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getExportContent(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFileDownloadButton1ContentForAngular__CachedResult: string = undefined;
    public getFileDownloadButton1ContentForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFileDownloadButton1ContentForAngular__CachedResult === undefined) {
            this.getFileDownloadButton1ContentForAngular__CachedResult = null;
            this.getFileDownloadButton1ContentForAngular__update();
        }
        return this.getFileDownloadButton1ContentForAngular__CachedResult;
    }

    public getFileDownloadButton1ContentForAngular__update(): void {
        
        Promise.resolve(this.getFileDownloadButton1ContentForAngular(
            this.createDomainObserverRegisterFunction('getFileDownloadButton1ContentForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton1ContentForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFileDownloadButton1ContentForAngular__update' + this.computeHash([]), () => this.getFileDownloadButton1ContentForAngular__update())
        )).then(__v => this.getFileDownloadButton1ContentForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFileDownloadButton1ContentForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getFileDownloadButton1Content(__regObsToDomainObj, __regObsToStateVar);
    }

    public close(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseButtonLabelForAngular__CachedResult = null;
            this.getCloseButtonLabelForAngular__update();
        }
        return this.getCloseButtonLabelForAngular__CachedResult;
    }

    public getCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update())
        )).then(__v => this.getCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeButtonLeftClick(event_$: void) {
        if (this.close() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.close());
        }
    }

    public getRunActionsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunActionsHeightForAngular__CachedResult: string = undefined;
    public getRunActionsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunActionsHeightForAngular__CachedResult === undefined) {
            this.getRunActionsHeightForAngular__CachedResult = null;
            this.getRunActionsHeightForAngular__update();
        }
        return this.getRunActionsHeightForAngular__CachedResult;
    }

    public getRunActionsHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunActionsHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunActionsHeightForAngular__update' + this.computeHash([]), () => this.getRunActionsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunActionsHeightForAngular__update' + this.computeHash([]), () => this.getRunActionsHeightForAngular__update())
        )).then(__v => this.getRunActionsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunActionsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunActionsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunActionsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getRunActionsColGapForAngular__CachedResult: string = undefined;
    public getRunActionsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunActionsColGapForAngular__CachedResult === undefined) {
            this.getRunActionsColGapForAngular__CachedResult = null;
            this.getRunActionsColGapForAngular__update();
        }
        return this.getRunActionsColGapForAngular__CachedResult;
    }

    public getRunActionsColGapForAngular__update(): void {
        
        Promise.resolve(this.getRunActionsColGapForAngular(
            this.createDomainObserverRegisterFunction('getRunActionsColGapForAngular__update' + this.computeHash([]), () => this.getRunActionsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunActionsColGapForAngular__update' + this.computeHash([]), () => this.getRunActionsColGapForAngular__update())
        )).then(__v => this.getRunActionsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunActionsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunActionsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSlots(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getSlotDetails3Slot(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: SimMachine = slot;
        return val_$;
    }

    private getSlotDetails3SlotForAngular__CachedResult: ManyKeysMap<any, SimMachine> = new ManyKeysMap()
    public getSlotDetails3SlotForAngular__ChangeDetection(slot: SimMachine): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotDetails3SlotForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotDetails3SlotForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotDetails3SlotForAngular__update(slot);
        }
        return this.getSlotDetails3SlotForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotDetails3SlotForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotDetails3SlotForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotDetails3SlotForAngular__update' + this.computeHash([slot]), () => this.getSlotDetails3SlotForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotDetails3SlotForAngular__update' + this.computeHash([slot]), () => this.getSlotDetails3SlotForAngular__update(slot))
        )).then(__v => this.getSlotDetails3SlotForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotDetails3SlotForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(this.getSlotDetails3Slot(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSlots(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar)));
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

    public getRunDetailsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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
        const val_$: string = "0.35rem";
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSlots(this.getRun())));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                }
            }
        }
    }

    async initClosed() {
        if (!this._closedSetExternally){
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
        await this.initClosed();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }
}
RunDetailsTOP["__class"] = "gui.simulation.RunDetailsTOP";



