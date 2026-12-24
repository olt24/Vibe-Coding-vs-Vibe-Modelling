/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimConfig } from 'dtps/SimConfig';
import { SimMachine } from 'dtps/SimMachine';
import { Simulation } from 'dtps/Simulation';
import { SimulationObserver } from 'dtps/SimulationObserver';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ComparedRunTOP implements SimulationObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparedRunTOP.nextId++;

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
            let hash: number = ComparedRunTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparedRun" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparedRun" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /* Default method injected from dtps.SimulationObserver */
    async notifySetSimulationId(simulation: Simulation, oldValue: string, o: string) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetSimulationId(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetSimulationId(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetName(simulation: Simulation, oldValue: string, o: string) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetName(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetName(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetState(simulation: Simulation, oldValue: SimulationState, o: SimulationState) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetState(simulation: Simulation, oldValue: SimulationState, o: SimulationState, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetState(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetFailureReason(simulation: Simulation, oldValue: string, o: string) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetFailureReason(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFailureReason(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetFullSimulation(simulation: Simulation, oldValue: boolean, o: boolean) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetFullSimulation(simulation: Simulation, oldValue: boolean, o: boolean, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetFullSimulation(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetMachineKeys(simulation: Simulation, oldValue: string, o: string) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetMachineKeys(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetMachineKeys(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetStartTime(simulation: Simulation, oldValue: string, o: string) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetStartTime(simulation: Simulation, oldValue: string, o: string, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetStartTime(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetDuration(simulation: Simulation, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetDuration(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetDuration(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetTotalConsumption(simulation: Simulation, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetTotalConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetTotalConsumption(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetAvgConsumption(simulation: Simulation, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetAvgConsumption(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetAvgConsumption(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetCountMachines(simulation: Simulation, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetCountMachines(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetCountMachines(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifyAddSlots(simulation: Simulation, arg: number, indexInList: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyAddSlots(simulation, arg, indexInList);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifyRemoveSlots(simulation: Simulation, arg: number, idx: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifyRemoveSlots(simulation: Simulation, arg: number, idx: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifyRemoveSlots(simulation, arg, idx);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    notifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    maybeNotifySetSlots(simulation: Simulation, idx: number, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            this.notifySetSlots(simulation, idx, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    async notifySetConfig(simulation: Simulation, oldValue: number, o: number) {
    }
    /* Default method injected from dtps.SimulationObserver */
    async maybeNotifySetConfig(simulation: Simulation, oldValue: number, o: number, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][scope].contains(this.getScope())){
            await this.notifySetConfig(simulation, oldValue, o);
        }
    }
    /* Default method injected from dtps.SimulationObserver */
    notifyBuild(simulation: Simulation) {
    }
    /* Default method injected from dtps.SimulationObserver */
    maybeNotifyBuild(simulation: Simulation, scope: NotificationScope) {
        if (NotificationScope["_$wrappers"][this.getScope()].contains(scope)){
            this.notifyBuild(simulation);
        }
    }
    /*private*/ _run: Simulation;

    _runSetExternally: boolean;

    public gui_simulation_ComparedRun_run_RoutingId: number;

    /*private*/ _expanded: boolean;

    _expandedSetExternally: boolean;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_ComparedRun_run_RoutingId === undefined) { this.gui_simulation_ComparedRun_run_RoutingId = null; }
        if (this._expanded === undefined) { this._expanded = null; }
        this._expandedSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_run", "gui.simulation.ComparedRun" + this.uniqueIdentifier);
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

    public isExpanded(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._expanded;
    }

    private isExpandedForAngular__CachedResult: boolean = undefined;
    public isExpandedForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isExpandedForAngular__CachedResult === undefined) {
            this.isExpandedForAngular__CachedResult = null;
            this.isExpandedForAngular__update();
        }
        return this.isExpandedForAngular__CachedResult;
    }

    public isExpandedForAngular__update(): void {
        
        Promise.resolve(this.isExpandedForAngular(
            this.createDomainObserverRegisterFunction('isExpandedForAngular__update' + this.computeHash([]), () => this.isExpandedForAngular__update()),
            this.createStateVarObserverRegisterFunction('isExpandedForAngular__update' + this.computeHash([]), () => this.isExpandedForAngular__update())
        )).then(__v => this.isExpandedForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isExpandedForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded");
    }

    public notifyExpandedObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_expanded", "gui.simulation.ComparedRun" + this.uniqueIdentifier);
        this.isExpandedForAngular__update();
    }

    public setExpanded(val: boolean) {
        this._expandedSetExternally = true;
        this._expanded = val;
        this.notifyExpandedObservers();
    }

    setExpandedInternal(val: boolean) {
        this._expanded = val;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Status";
        return val_$;
    }

    private getGemText0ValueForAngular__CachedResult: string = undefined;
    public getGemText0ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0ValueForAngular__CachedResult === undefined) {
            this.getGemText0ValueForAngular__CachedResult = null;
            this.getGemText0ValueForAngular__update();
        }
        return this.getGemText0ValueForAngular__CachedResult;
    }

    public getGemText0ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText0ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0ValueForAngular__update' + this.computeHash([]), () => this.getGemText0ValueForAngular__update())
        )).then(__v => this.getGemText0ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public status(val_$_$0: SimulationState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStatusValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.status(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getState(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatusValueValueForAngular__CachedResult: string = undefined;
    public getStatusValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusValueValueForAngular__CachedResult === undefined) {
            this.getStatusValueValueForAngular__CachedResult = null;
            this.getStatusValueValueForAngular__update();
        }
        return this.getStatusValueValueForAngular__CachedResult;
    }

    public getStatusValueValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusValueValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusValueValueForAngular__update' + this.computeHash([]), () => this.getStatusValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusValueValueForAngular__update' + this.computeHash([]), () => this.getStatusValueValueForAngular__update())
        )).then(__v => this.getStatusValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mode";
        return val_$;
    }

    private getGemText1ValueForAngular__CachedResult: string = undefined;
    public getGemText1ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText1ValueForAngular__CachedResult === undefined) {
            this.getGemText1ValueForAngular__CachedResult = null;
            this.getGemText1ValueForAngular__update();
        }
        return this.getGemText1ValueForAngular__CachedResult;
    }

    public getGemText1ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText1ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText1ValueForAngular__update' + this.computeHash([]), () => this.getGemText1ValueForAngular__update())
        )).then(__v => this.getGemText1ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText1ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText1Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public mode(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getModeValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.mode(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).isFullSimulation(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getModeValueValueForAngular__CachedResult: string = undefined;
    public getModeValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeValueValueForAngular__CachedResult === undefined) {
            this.getModeValueValueForAngular__CachedResult = null;
            this.getModeValueValueForAngular__update();
        }
        return this.getModeValueValueForAngular__CachedResult;
    }

    public getModeValueValueForAngular__update(): void {
        
        Promise.resolve(this.getModeValueValueForAngular(
            this.createDomainObserverRegisterFunction('getModeValueValueForAngular__update' + this.computeHash([]), () => this.getModeValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeValueValueForAngular__update' + this.computeHash([]), () => this.getModeValueValueForAngular__update())
        )).then(__v => this.getModeValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration";
        return val_$;
    }

    private getGemText2ValueForAngular__CachedResult: string = undefined;
    public getGemText2ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText2ValueForAngular__CachedResult === undefined) {
            this.getGemText2ValueForAngular__CachedResult = null;
            this.getGemText2ValueForAngular__update();
        }
        return this.getGemText2ValueForAngular__CachedResult;
    }

    public getGemText2ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText2ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText2ValueForAngular__update' + this.computeHash([]), () => this.getGemText2ValueForAngular__update())
        )).then(__v => this.getGemText2ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText2ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText2Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public seconds(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getDurationValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.seconds(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getDuration(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationValueValueForAngular__CachedResult: string = undefined;
    public getDurationValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationValueValueForAngular__CachedResult === undefined) {
            this.getDurationValueValueForAngular__CachedResult = null;
            this.getDurationValueValueForAngular__update();
        }
        return this.getDurationValueValueForAngular__CachedResult;
    }

    public getDurationValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationValueValueForAngular__update' + this.computeHash([]), () => this.getDurationValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationValueValueForAngular__update' + this.computeHash([]), () => this.getDurationValueValueForAngular__update())
        )).then(__v => this.getDurationValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Total consumption";
        return val_$;
    }

    private getGemText3ValueForAngular__CachedResult: string = undefined;
    public getGemText3ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText3ValueForAngular__CachedResult === undefined) {
            this.getGemText3ValueForAngular__CachedResult = null;
            this.getGemText3ValueForAngular__update();
        }
        return this.getGemText3ValueForAngular__CachedResult;
    }

    public getGemText3ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText3ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([]), () => this.getGemText3ValueForAngular__update())
        )).then(__v => this.getGemText3ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText3ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText3Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public wattHours(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTotalValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.wattHours(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getTotalConsumption(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTotalValueValueForAngular__CachedResult: string = undefined;
    public getTotalValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalValueValueForAngular__CachedResult === undefined) {
            this.getTotalValueValueForAngular__CachedResult = null;
            this.getTotalValueValueForAngular__update();
        }
        return this.getTotalValueValueForAngular__CachedResult;
    }

    public getTotalValueValueForAngular__update(): void {
        
        Promise.resolve(this.getTotalValueValueForAngular(
            this.createDomainObserverRegisterFunction('getTotalValueValueForAngular__update' + this.computeHash([]), () => this.getTotalValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalValueValueForAngular__update' + this.computeHash([]), () => this.getTotalValueValueForAngular__update())
        )).then(__v => this.getTotalValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText4Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Average consumption per machine";
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: string = undefined;
    public getGemText4ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult === undefined) {
            this.getGemText4ValueForAngular__CachedResult = null;
            this.getGemText4ValueForAngular__update();
        }
        return this.getGemText4ValueForAngular__CachedResult;
    }

    public getGemText4ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([]), () => this.getGemText4ValueForAngular__update())
        )).then(__v => this.getGemText4ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText4ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText4Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public getAverageValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.wattHours(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getAvgConsumption(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getAverageValueValueForAngular__CachedResult: string = undefined;
    public getAverageValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getAverageValueValueForAngular__CachedResult === undefined) {
            this.getAverageValueValueForAngular__CachedResult = null;
            this.getAverageValueValueForAngular__update();
        }
        return this.getAverageValueValueForAngular__CachedResult;
    }

    public getAverageValueValueForAngular__update(): void {
        
        Promise.resolve(this.getAverageValueValueForAngular(
            this.createDomainObserverRegisterFunction('getAverageValueValueForAngular__update' + this.computeHash([]), () => this.getAverageValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getAverageValueValueForAngular__update' + this.computeHash([]), () => this.getAverageValueValueForAngular__update())
        )).then(__v => this.getAverageValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getAverageValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getAverageValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText5Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Average throughput";
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: string = undefined;
    public getGemText5ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult === undefined) {
            this.getGemText5ValueForAngular__CachedResult = null;
            this.getGemText5ValueForAngular__update();
        }
        return this.getGemText5ValueForAngular__CachedResult;
    }

    public getGemText5ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([]), () => this.getGemText5ValueForAngular__update())
        )).then(__v => this.getGemText5ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText5ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText5Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async averageThroughput(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getThroughputValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.averageThroughput(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputValueValueForAngular__CachedResult: string = undefined;
    public getThroughputValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputValueValueForAngular__CachedResult === undefined) {
            this.getThroughputValueValueForAngular__CachedResult = null;
            this.getThroughputValueValueForAngular__update();
        }
        return this.getThroughputValueValueForAngular__CachedResult;
    }

    public getThroughputValueValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputValueValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputValueValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputValueValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueValueForAngular__update())
        )).then(__v => this.getThroughputValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getThroughputValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getThroughputValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText6Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Total downtime";
        return val_$;
    }

    private getGemText6ValueForAngular__CachedResult: string = undefined;
    public getGemText6ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText6ValueForAngular__CachedResult === undefined) {
            this.getGemText6ValueForAngular__CachedResult = null;
            this.getGemText6ValueForAngular__update();
        }
        return this.getGemText6ValueForAngular__CachedResult;
    }

    public getGemText6ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText6ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([]), () => this.getGemText6ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([]), () => this.getGemText6ValueForAngular__update())
        )).then(__v => this.getGemText6ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText6ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText6Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async totalDowntime(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getDowntimeValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.totalDowntime(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDowntimeValueValueForAngular__CachedResult: string = undefined;
    public getDowntimeValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDowntimeValueValueForAngular__CachedResult === undefined) {
            this.getDowntimeValueValueForAngular__CachedResult = null;
            this.getDowntimeValueValueForAngular__update();
        }
        return this.getDowntimeValueValueForAngular__CachedResult;
    }

    public getDowntimeValueValueForAngular__update(): void {
        
        Promise.resolve(this.getDowntimeValueValueForAngular(
            this.createDomainObserverRegisterFunction('getDowntimeValueValueForAngular__update' + this.computeHash([]), () => this.getDowntimeValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDowntimeValueValueForAngular__update' + this.computeHash([]), () => this.getDowntimeValueValueForAngular__update())
        )).then(__v => this.getDowntimeValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDowntimeValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getDowntimeValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText7Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Processed workpieces";
        return val_$;
    }

    private getGemText7ValueForAngular__CachedResult: string = undefined;
    public getGemText7ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText7ValueForAngular__CachedResult === undefined) {
            this.getGemText7ValueForAngular__CachedResult = null;
            this.getGemText7ValueForAngular__update();
        }
        return this.getGemText7ValueForAngular__CachedResult;
    }

    public getGemText7ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText7ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText7ValueForAngular__update' + this.computeHash([]), () => this.getGemText7ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText7ValueForAngular__update' + this.computeHash([]), () => this.getGemText7ValueForAngular__update())
        )).then(__v => this.getGemText7ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText7ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText7Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async totalProcessed(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getProcessedValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.totalProcessed(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getProcessedValueValueForAngular__CachedResult: string = undefined;
    public getProcessedValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProcessedValueValueForAngular__CachedResult === undefined) {
            this.getProcessedValueValueForAngular__CachedResult = null;
            this.getProcessedValueValueForAngular__update();
        }
        return this.getProcessedValueValueForAngular__CachedResult;
    }

    public getProcessedValueValueForAngular__update(): void {
        
        Promise.resolve(this.getProcessedValueValueForAngular(
            this.createDomainObserverRegisterFunction('getProcessedValueValueForAngular__update' + this.computeHash([]), () => this.getProcessedValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProcessedValueValueForAngular__update' + this.computeHash([]), () => this.getProcessedValueValueForAngular__update())
        )).then(__v => this.getProcessedValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getProcessedValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getProcessedValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText8Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Errors";
        return val_$;
    }

    private getGemText8ValueForAngular__CachedResult: string = undefined;
    public getGemText8ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText8ValueForAngular__CachedResult === undefined) {
            this.getGemText8ValueForAngular__CachedResult = null;
            this.getGemText8ValueForAngular__update();
        }
        return this.getGemText8ValueForAngular__CachedResult;
    }

    public getGemText8ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText8ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([]), () => this.getGemText8ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText8ValueForAngular__update' + this.computeHash([]), () => this.getGemText8ValueForAngular__update())
        )).then(__v => this.getGemText8ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText8ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText8Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public async totalErrors(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getErrorsValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.totalErrors(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getErrorsValueValueForAngular__CachedResult: string = undefined;
    public getErrorsValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorsValueValueForAngular__CachedResult === undefined) {
            this.getErrorsValueValueForAngular__CachedResult = null;
            this.getErrorsValueValueForAngular__update();
        }
        return this.getErrorsValueValueForAngular__CachedResult;
    }

    public getErrorsValueValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorsValueValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorsValueValueForAngular__update' + this.computeHash([]), () => this.getErrorsValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorsValueValueForAngular__update' + this.computeHash([]), () => this.getErrorsValueValueForAngular__update())
        )).then(__v => this.getErrorsValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getErrorsValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getErrorsValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText9Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulated machines";
        return val_$;
    }

    private getGemText9ValueForAngular__CachedResult: string = undefined;
    public getGemText9ValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText9ValueForAngular__CachedResult === undefined) {
            this.getGemText9ValueForAngular__CachedResult = null;
            this.getGemText9ValueForAngular__update();
        }
        return this.getGemText9ValueForAngular__CachedResult;
    }

    public getGemText9ValueForAngular__update(): void {
        
        Promise.resolve(this.getGemText9ValueForAngular(
            this.createDomainObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText9ValueForAngular__update' + this.computeHash([]), () => this.getGemText9ValueForAngular__update())
        )).then(__v => this.getGemText9ValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText9ValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText9Value(__regObsToDomainObj, __regObsToStateVar);
    }

    public number(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMachinesValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.number(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getCountMachines(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachinesValueValueForAngular__CachedResult: string = undefined;
    public getMachinesValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesValueValueForAngular__CachedResult === undefined) {
            this.getMachinesValueValueForAngular__CachedResult = null;
            this.getMachinesValueValueForAngular__update();
        }
        return this.getMachinesValueValueForAngular__CachedResult;
    }

    public getMachinesValueValueForAngular__update(): void {
        
        Promise.resolve(this.getMachinesValueValueForAngular(
            this.createDomainObserverRegisterFunction('getMachinesValueValueForAngular__update' + this.computeHash([]), () => this.getMachinesValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesValueValueForAngular__update' + this.computeHash([]), () => this.getMachinesValueValueForAngular__update())
        )).then(__v => this.getMachinesValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getValueGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getValueGridColGapForAngular__CachedResult: string = undefined;
    public getValueGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getValueGridColGapForAngular__CachedResult === undefined) {
            this.getValueGridColGapForAngular__CachedResult = null;
            this.getValueGridColGapForAngular__update();
        }
        return this.getValueGridColGapForAngular__CachedResult;
    }

    public getValueGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getValueGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getValueGridColGapForAngular__update' + this.computeHash([]), () => this.getValueGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getValueGridColGapForAngular__update' + this.computeHash([]), () => this.getValueGridColGapForAngular__update())
        )).then(__v => this.getValueGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getValueGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getValueGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getValueGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getValueGridRowGapForAngular__CachedResult: string = undefined;
    public getValueGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getValueGridRowGapForAngular__CachedResult === undefined) {
            this.getValueGridRowGapForAngular__CachedResult = null;
            this.getValueGridRowGapForAngular__update();
        }
        return this.getValueGridRowGapForAngular__CachedResult;
    }

    public getValueGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getValueGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getValueGridRowGapForAngular__update' + this.computeHash([]), () => this.getValueGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getValueGridRowGapForAngular__update' + this.computeHash([]), () => this.getValueGridRowGapForAngular__update())
        )).then(__v => this.getValueGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getValueGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getValueGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public expandLabel(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getExpandButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.expandLabel(__regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExpandButtonLabelForAngular__CachedResult: string = undefined;
    public getExpandButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExpandButtonLabelForAngular__CachedResult === undefined) {
            this.getExpandButtonLabelForAngular__CachedResult = null;
            this.getExpandButtonLabelForAngular__update();
        }
        return this.getExpandButtonLabelForAngular__CachedResult;
    }

    public getExpandButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getExpandButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getExpandButtonLabelForAngular__update' + this.computeHash([]), () => this.getExpandButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExpandButtonLabelForAngular__update' + this.computeHash([]), () => this.getExpandButtonLabelForAngular__update())
        )).then(__v => this.getExpandButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExpandButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getExpandButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public expandButtonLeftClick(event_$: void) {
        if (this.toggle() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggle());
        }
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getMachineSlot(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: SimMachine = slot;
        return val_$;
    }

    private getMachineSlotForAngular__CachedResult: ManyKeysMap<any, SimMachine> = new ManyKeysMap()
    public getMachineSlotForAngular__ChangeDetection(slot: SimMachine): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineSlotForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getMachineSlotForAngular__CachedResult.set([slot.getGemId()], null);
            this.getMachineSlotForAngular__update(slot);
        }
        return this.getMachineSlotForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getMachineSlotForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getMachineSlotForAngular(slot,
            this.createDomainObserverRegisterFunction('getMachineSlotForAngular__update' + this.computeHash([slot]), () => this.getMachineSlotForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getMachineSlotForAngular__update' + this.computeHash([slot]), () => this.getMachineSlotForAngular__update(slot))
        )).then(__v => this.getMachineSlotForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineSlotForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(this.getMachineSlot(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getMachineConfig(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        __regObsToDomainObj(slot);
        if (false || slot == null){
            return null;
        }
        const val_$: SimConfig = __regObsToDomainObj(await slot.getConfig());
        return val_$;
    }

    private getMachineConfigForAngular__CachedResult: ManyKeysMap<any, SimConfig> = new ManyKeysMap()
    public getMachineConfigForAngular__ChangeDetection(slot: SimMachine): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineConfigForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getMachineConfigForAngular__CachedResult.set([slot.getGemId()], null);
            this.getMachineConfigForAngular__update(slot);
        }
        return this.getMachineConfigForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getMachineConfigForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getMachineConfigForAngular(slot,
            this.createDomainObserverRegisterFunction('getMachineConfigForAngular__update' + this.computeHash([slot]), () => this.getMachineConfigForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getMachineConfigForAngular__update' + this.computeHash([slot]), () => this.getMachineConfigForAngular__update(slot))
        )).then(__v => this.getMachineConfigForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getMachineConfigForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(await this.getMachineConfig(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt11Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        return (await GemListUtil.toArraySync(await __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getSlotsList()));
    }

    private getIt11IterableForAngular__CachedResult: Array<SimMachine> = undefined;
    public getIt11IterableForAngular__ChangeDetection(): Array<SimMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt11Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMachineColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getMachineColumnRowGapForAngular__CachedResult: string = undefined;
    public getMachineColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineColumnRowGapForAngular__CachedResult === undefined) {
            this.getMachineColumnRowGapForAngular__CachedResult = null;
            this.getMachineColumnRowGapForAngular__update();
        }
        return this.getMachineColumnRowGapForAngular__CachedResult;
    }

    public getMachineColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineColumnRowGapForAngular__update' + this.computeHash([]), () => this.getMachineColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineColumnRowGapForAngular__update' + this.computeHash([]), () => this.getMachineColumnRowGapForAngular__update())
        )).then(__v => this.getMachineColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public getGuard10Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isExpanded(__regObsToDomainObj, __regObsToStateVar), "_expanded");
    }

    private getGuard10ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard10ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard10ConditionForAngular__CachedResult === undefined) {
            this.getGuard10ConditionForAngular__CachedResult = null;
            this.getGuard10ConditionForAngular__update();
        }
        return this.getGuard10ConditionForAngular__CachedResult;
    }

    public getGuard10ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard10ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard10ConditionForAngular__update' + this.computeHash([]), () => this.getGuard10ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard10ConditionForAngular__update' + this.computeHash([]), () => this.getGuard10ConditionForAngular__update())
        )).then(__v => this.getGuard10ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard10ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard10Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getRunBodyRowGapForAngular__CachedResult: string = undefined;
    public getRunBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunBodyRowGapForAngular__CachedResult === undefined) {
            this.getRunBodyRowGapForAngular__CachedResult = null;
            this.getRunBodyRowGapForAngular__update();
        }
        return this.getRunBodyRowGapForAngular__CachedResult;
    }

    public getRunBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunBodyRowGapForAngular__update' + this.computeHash([]), () => this.getRunBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunBodyRowGapForAngular__update' + this.computeHash([]), () => this.getRunBodyRowGapForAngular__update())
        )).then(__v => this.getRunBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunBodyHeightForAngular__CachedResult: string = undefined;
    public getRunBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunBodyHeightForAngular__CachedResult === undefined) {
            this.getRunBodyHeightForAngular__CachedResult = null;
            this.getRunBodyHeightForAngular__update();
        }
        return this.getRunBodyHeightForAngular__CachedResult;
    }

    public getRunBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunBodyHeightForAngular__update' + this.computeHash([]), () => this.getRunBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunBodyHeightForAngular__update' + this.computeHash([]), () => this.getRunBodyHeightForAngular__update())
        )).then(__v => this.getRunBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getName();
        return val_$;
    }

    private getRunCardTitleForAngular__CachedResult: string = undefined;
    public getRunCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunCardTitleForAngular__CachedResult === undefined) {
            this.getRunCardTitleForAngular__CachedResult = null;
            this.getRunCardTitleForAngular__update();
        }
        return this.getRunCardTitleForAngular__CachedResult;
    }

    public getRunCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getRunCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getRunCardTitleForAngular__update' + this.computeHash([]), () => this.getRunCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunCardTitleForAngular__update' + this.computeHash([]), () => this.getRunCardTitleForAngular__update())
        )).then(__v => this.getRunCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public initMachineConfig_1(slot: SimMachine) {
    }

    async initIt11Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getRun().getSlotsList()));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    this.initMachineConfig_1(slot);
                }
            }
        }
    }

    public async initIt11Iterable_0() {
        if (!await this.getRun().containsObserver(this)){
            await this.getRun().addObserver(this);
        }
        await this.initIt11Iterable();
    }

    async initExpanded() {
        if (!this._expandedSetExternally){
            this.setExpanded(false);
        }
        await this.initIt11Iterable_0();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_ComparedRun_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_ComparedRun_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initExpanded();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initRun();
    }

    public destroy() {
    }

    public async notifyAddSlots(val_$: Simulation, val_$2: number, val_$3: number) {
    }
}
ComparedRunTOP["__class"] = "gui.simulation.ComparedRunTOP";
ComparedRunTOP["__interfaces"] = ["dtps.SimulationObserver"];




