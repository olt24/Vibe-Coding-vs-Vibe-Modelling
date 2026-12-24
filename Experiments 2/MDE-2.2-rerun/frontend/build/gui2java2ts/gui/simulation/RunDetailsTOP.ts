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
export abstract class RunDetailsTOP implements SimulationObserver {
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

    public gui_simulation_RunDetails_run_RoutingId: number;

    public constructor() {
        if (this._run === undefined) { this._run = null; }
        this._runSetExternally = false;
        if (this.gui_simulation_RunDetails_run_RoutingId === undefined) { this.gui_simulation_RunDetails_run_RoutingId = null; }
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

    public title(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.title(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getName(), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getSimulationId(), __regObsToDomainObj, __regObsToStateVar);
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

    public getTitleTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTitleTextHeightForAngular__CachedResult: string = undefined;
    public getTitleTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleTextHeightForAngular__CachedResult === undefined) {
            this.getTitleTextHeightForAngular__CachedResult = null;
            this.getTitleTextHeightForAngular__update();
        }
        return this.getTitleTextHeightForAngular__CachedResult;
    }

    public getTitleTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getTitleTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getTitleTextHeightForAngular__update' + this.computeHash([]), () => this.getTitleTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleTextHeightForAngular__update' + this.computeHash([]), () => this.getTitleTextHeightForAngular__update())
        )).then(__v => this.getTitleTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public summary(val_$_$0: SimulationState, val_$_$1: string, val_$_$2: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getSummaryTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: string = this.summary(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getState(), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getFailureReason(), __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getDuration(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSummaryTextValueForAngular__CachedResult: string = undefined;
    public getSummaryTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSummaryTextValueForAngular__CachedResult === undefined) {
            this.getSummaryTextValueForAngular__CachedResult = null;
            this.getSummaryTextValueForAngular__update();
        }
        return this.getSummaryTextValueForAngular__CachedResult;
    }

    public getSummaryTextValueForAngular__update(): void {
        
        Promise.resolve(this.getSummaryTextValueForAngular(
            this.createDomainObserverRegisterFunction('getSummaryTextValueForAngular__update' + this.computeHash([]), () => this.getSummaryTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSummaryTextValueForAngular__update' + this.computeHash([]), () => this.getSummaryTextValueForAngular__update())
        )).then(__v => this.getSummaryTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSummaryTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSummaryTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSummaryTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSummaryTextHeightForAngular__CachedResult: string = undefined;
    public getSummaryTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSummaryTextHeightForAngular__CachedResult === undefined) {
            this.getSummaryTextHeightForAngular__CachedResult = null;
            this.getSummaryTextHeightForAngular__update();
        }
        return this.getSummaryTextHeightForAngular__CachedResult;
    }

    public getSummaryTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getSummaryTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getSummaryTextHeightForAngular__update' + this.computeHash([]), () => this.getSummaryTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSummaryTextHeightForAngular__update' + this.computeHash([]), () => this.getSummaryTextHeightForAngular__update())
        )).then(__v => this.getSummaryTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSummaryTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSummaryTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mode";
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

    public getGemText1Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machines";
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

    public getGemText2Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Total consumption";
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

    public getGemText3Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Average consumption";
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

    public getTotalsGridColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getTotalsGridColGapForAngular__CachedResult: string = undefined;
    public getTotalsGridColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalsGridColGapForAngular__CachedResult === undefined) {
            this.getTotalsGridColGapForAngular__CachedResult = null;
            this.getTotalsGridColGapForAngular__update();
        }
        return this.getTotalsGridColGapForAngular__CachedResult;
    }

    public getTotalsGridColGapForAngular__update(): void {
        
        Promise.resolve(this.getTotalsGridColGapForAngular(
            this.createDomainObserverRegisterFunction('getTotalsGridColGapForAngular__update' + this.computeHash([]), () => this.getTotalsGridColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalsGridColGapForAngular__update' + this.computeHash([]), () => this.getTotalsGridColGapForAngular__update())
        )).then(__v => this.getTotalsGridColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalsGridColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalsGridColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTotalsGridRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2px";
        return val_$;
    }

    private getTotalsGridRowGapForAngular__CachedResult: string = undefined;
    public getTotalsGridRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTotalsGridRowGapForAngular__CachedResult === undefined) {
            this.getTotalsGridRowGapForAngular__CachedResult = null;
            this.getTotalsGridRowGapForAngular__update();
        }
        return this.getTotalsGridRowGapForAngular__CachedResult;
    }

    public getTotalsGridRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTotalsGridRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTotalsGridRowGapForAngular__update' + this.computeHash([]), () => this.getTotalsGridRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTotalsGridRowGapForAngular__update' + this.computeHash([]), () => this.getTotalsGridRowGapForAngular__update())
        )).then(__v => this.getTotalsGridRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTotalsGridRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTotalsGridRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public isRunning(val_$_$0: SimulationState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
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

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        return this.isRunning(__regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getState(), __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard4ConditionForAngular__CachedResult: boolean = undefined;
    public getGuard4ConditionForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard4ConditionForAngular__CachedResult === undefined) {
            this.getGuard4ConditionForAngular__CachedResult = null;
            this.getGuard4ConditionForAngular__update();
        }
        return this.getGuard4ConditionForAngular__CachedResult;
    }

    public getGuard4ConditionForAngular__update(): void {
        
        Promise.resolve(this.getGuard4ConditionForAngular(
            this.createDomainObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([]), () => this.getGuard4ConditionForAngular__update())
        )).then(__v => this.getGuard4ConditionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGuard4ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard4Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getExportRunRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        if (false){
            return null;
        }
        const val_$: Simulation = __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run"));
        return val_$;
    }

    private getExportRunRunForAngular__CachedResult: Simulation = undefined;
    public getExportRunRunForAngular__ChangeDetection(): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportRunRunForAngular__CachedResult === undefined) {
            this.getExportRunRunForAngular__CachedResult = null;
            this.getExportRunRunForAngular__update();
        }
        return this.getExportRunRunForAngular__CachedResult;
    }

    public getExportRunRunForAngular__update(): void {
        
        Promise.resolve(this.getExportRunRunForAngular(
            this.createDomainObserverRegisterFunction('getExportRunRunForAngular__update' + this.computeHash([]), () => this.getExportRunRunForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportRunRunForAngular__update' + this.computeHash([]), () => this.getExportRunRunForAngular__update())
        )).then(__v => this.getExportRunRunForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getExportRunRunForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        return __regObsToDomainObj(this.getExportRunRun(__regObsToDomainObj, __regObsToStateVar));
    }

    public async getExportRunConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        const val_$: SimConfig = __regObsToDomainObj(await __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getConfig());
        return val_$;
    }

    private getExportRunConfigForAngular__CachedResult: SimConfig = undefined;
    public getExportRunConfigForAngular__ChangeDetection(): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExportRunConfigForAngular__CachedResult === undefined) {
            this.getExportRunConfigForAngular__CachedResult = null;
            this.getExportRunConfigForAngular__update();
        }
        return this.getExportRunConfigForAngular__CachedResult;
    }

    public getExportRunConfigForAngular__update(): void {
        
        Promise.resolve(this.getExportRunConfigForAngular(
            this.createDomainObserverRegisterFunction('getExportRunConfigForAngular__update' + this.computeHash([]), () => this.getExportRunConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getExportRunConfigForAngular__update' + this.computeHash([]), () => this.getExportRunConfigForAngular__update())
        )).then(__v => this.getExportRunConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getExportRunConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        return __regObsToDomainObj(await this.getExportRunConfig(__regObsToDomainObj, __regObsToStateVar));
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public async inLineOrder(val_$_$0: Array<SimMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return null;
    }

    public getSlotDetailsSlot(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        if (false){
            return null;
        }
        const val_$: SimMachine = slot;
        return val_$;
    }

    private getSlotDetailsSlotForAngular__CachedResult: ManyKeysMap<any, SimMachine> = new ManyKeysMap()
    public getSlotDetailsSlotForAngular__ChangeDetection(slot: SimMachine): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotDetailsSlotForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotDetailsSlotForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotDetailsSlotForAngular__update(slot);
        }
        return this.getSlotDetailsSlotForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotDetailsSlotForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotDetailsSlotForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotDetailsSlotForAngular__update' + this.computeHash([slot]), () => this.getSlotDetailsSlotForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotDetailsSlotForAngular__update' + this.computeHash([slot]), () => this.getSlotDetailsSlotForAngular__update(slot))
        )).then(__v => this.getSlotDetailsSlotForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getSlotDetailsSlotForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(this.getSlotDetailsSlot(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getSlotDetailsConfig(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        __regObsToDomainObj(slot);
        if (false || slot == null){
            return null;
        }
        const val_$: SimConfig = __regObsToDomainObj(await slot.getConfig());
        return val_$;
    }

    private getSlotDetailsConfigForAngular__CachedResult: ManyKeysMap<any, SimConfig> = new ManyKeysMap()
    public getSlotDetailsConfigForAngular__ChangeDetection(slot: SimMachine): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotDetailsConfigForAngular__CachedResult.get([slot.getGemId()]) === undefined) {
            this.getSlotDetailsConfigForAngular__CachedResult.set([slot.getGemId()], null);
            this.getSlotDetailsConfigForAngular__update(slot);
        }
        return this.getSlotDetailsConfigForAngular__CachedResult.get([slot.getGemId()]);
    }

    public getSlotDetailsConfigForAngular__update(slot: SimMachine): void {
        
        Promise.resolve(this.getSlotDetailsConfigForAngular(slot,
            this.createDomainObserverRegisterFunction('getSlotDetailsConfigForAngular__update' + this.computeHash([slot]), () => this.getSlotDetailsConfigForAngular__update(slot)),
            this.createStateVarObserverRegisterFunction('getSlotDetailsConfigForAngular__update' + this.computeHash([slot]), () => this.getSlotDetailsConfigForAngular__update(slot))
        )).then(__v => this.getSlotDetailsConfigForAngular__CachedResult.set([slot.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getSlotDetailsConfigForAngular(slot: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimConfig> {
        __regObsToDomainObj(slot);
        return __regObsToDomainObj(await this.getSlotDetailsConfig(slot, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt5Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")) == null){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync((await __regObsToDomainObj(__regObsToStateVar(this.getRun(__regObsToDomainObj, __regObsToStateVar), "_run")).getSlotsList()))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: Array<SimMachine> = undefined;
    public getIt5IterableForAngular__ChangeDetection(): Array<SimMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSlotColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getSlotColumnRowGapForAngular__CachedResult: string = undefined;
    public getSlotColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotColumnRowGapForAngular__CachedResult === undefined) {
            this.getSlotColumnRowGapForAngular__CachedResult = null;
            this.getSlotColumnRowGapForAngular__update();
        }
        return this.getSlotColumnRowGapForAngular__CachedResult;
    }

    public getSlotColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSlotColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotColumnRowGapForAngular__update' + this.computeHash([]), () => this.getSlotColumnRowGapForAngular__update())
        )).then(__v => this.getSlotColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotColumnHeightForAngular__CachedResult: string = undefined;
    public getSlotColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotColumnHeightForAngular__CachedResult === undefined) {
            this.getSlotColumnHeightForAngular__CachedResult = null;
            this.getSlotColumnHeightForAngular__update();
        }
        return this.getSlotColumnHeightForAngular__CachedResult;
    }

    public getSlotColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotColumnHeightForAngular__update' + this.computeHash([]), () => this.getSlotColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotColumnHeightForAngular__update' + this.computeHash([]), () => this.getSlotColumnHeightForAngular__update())
        )).then(__v => this.getSlotColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getDetailsColumnRowGapForAngular__CachedResult: string = undefined;
    public getDetailsColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsColumnRowGapForAngular__CachedResult === undefined) {
            this.getDetailsColumnRowGapForAngular__CachedResult = null;
            this.getDetailsColumnRowGapForAngular__update();
        }
        return this.getDetailsColumnRowGapForAngular__CachedResult;
    }

    public getDetailsColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsColumnRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsColumnRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsColumnRowGapForAngular__update())
        )).then(__v => this.getDetailsColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsColumnHeightForAngular__CachedResult: string = undefined;
    public getDetailsColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsColumnHeightForAngular__CachedResult === undefined) {
            this.getDetailsColumnHeightForAngular__CachedResult = null;
            this.getDetailsColumnHeightForAngular__update();
        }
        return this.getDetailsColumnHeightForAngular__CachedResult;
    }

    public getDetailsColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsColumnHeightForAngular__update' + this.computeHash([]), () => this.getDetailsColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsColumnHeightForAngular__update' + this.computeHash([]), () => this.getDetailsColumnHeightForAngular__update())
        )).then(__v => this.getDetailsColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public initSlotDetailsConfig_2(slot: SimMachine) {
    }

    async initIt5Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync((await this.getRun().getSlotsList()))))));
            for(let index = 0; index < array.length; index++) {
                let slot = array[index];
                {
                    this.initSlotDetailsConfig_2(slot);
                }
            }
        }
    }

    public async initIt5Iterable_1() {
        if (!await this.getRun().containsObserver(this)){
            await this.getRun().addObserver(this);
        }
        await this.initIt5Iterable();
    }

    public async initExportRunConfig_0() {
        await this.initIt5Iterable_1();
    }

    async initRun() {
        if (!this._runSetExternally){
            if (this.gui_simulation_RunDetails_run_RoutingId != null){
                this.setRunInternal((await DtpsManager.getSimulationSure(this.gui_simulation_RunDetails_run_RoutingId)));
            } else {
                this.setRunInternal((await DtpsManager.simulationBuilder()));
            }
        }
        await this.initExportRunConfig_0();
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
RunDetailsTOP["__class"] = "gui.simulation.RunDetailsTOP";
RunDetailsTOP["__interfaces"] = ["dtps.SimulationObserver"];




