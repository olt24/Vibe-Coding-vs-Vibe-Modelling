/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimConfig } from 'dtps/SimConfig';
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class ComparedMachineTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = ComparedMachineTOP.nextId++;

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
            let hash: number = ComparedMachineTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.ComparedMachine" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.ComparedMachine" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _slot: SimMachine;

    _slotSetExternally: boolean;

    public gui_simulation_ComparedMachine_slot_RoutingId: number;

    /*private*/ _config: SimConfig;

    _configSetExternally: boolean;

    public gui_simulation_ComparedMachine_config_RoutingId: number;

    public constructor() {
        if (this._slot === undefined) { this._slot = null; }
        this._slotSetExternally = false;
        if (this.gui_simulation_ComparedMachine_slot_RoutingId === undefined) { this.gui_simulation_ComparedMachine_slot_RoutingId = null; }
        if (this._config === undefined) { this._config = null; }
        this._configSetExternally = false;
        if (this.gui_simulation_ComparedMachine_config_RoutingId === undefined) { this.gui_simulation_ComparedMachine_config_RoutingId = null; }
    }

    public getSlot(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        return this._slot;
    }

    private getSlotForAngular__CachedResult: SimMachine = undefined;
    public getSlotForAngular__ChangeDetection(): SimMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotForAngular__CachedResult === undefined) {
            this.getSlotForAngular__CachedResult = null;
            this.getSlotForAngular__update();
        }
        return this.getSlotForAngular__CachedResult;
    }

    public getSlotForAngular__update(): void {
        
        Promise.resolve(this.getSlotForAngular(
            this.createDomainObserverRegisterFunction('getSlotForAngular__update' + this.computeHash([]), () => this.getSlotForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotForAngular__update' + this.computeHash([]), () => this.getSlotForAngular__update())
        )).then(__v => this.getSlotForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimMachine {
        return __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot"));
    }

    public notifySlotObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_slot", "gui.simulation.ComparedMachine" + this.uniqueIdentifier);
        this.getSlotForAngular__update();
    }

    public setSlot(val: SimMachine) {
        this._slotSetExternally = true;
        this._slot = val;
        this.notifySlotObservers();
    }

    setSlotInternal(val: SimMachine) {
        this._slot = val;
    }

    public getConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        return this._config;
    }

    private getConfigForAngular__CachedResult: SimConfig = undefined;
    public getConfigForAngular__ChangeDetection(): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConfigForAngular__CachedResult === undefined) {
            this.getConfigForAngular__CachedResult = null;
            this.getConfigForAngular__update();
        }
        return this.getConfigForAngular__CachedResult;
    }

    public getConfigForAngular__update(): void {
        
        Promise.resolve(this.getConfigForAngular(
            this.createDomainObserverRegisterFunction('getConfigForAngular__update' + this.computeHash([]), () => this.getConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConfigForAngular__update' + this.computeHash([]), () => this.getConfigForAngular__update())
        )).then(__v => this.getConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        return __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config"));
    }

    public notifyConfigObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_config", "gui.simulation.ComparedMachine" + this.uniqueIdentifier);
        this.getConfigForAngular__update();
    }

    public setConfig(val: SimConfig) {
        this._configSetExternally = true;
        this._config = val;
        this.notifyConfigObservers();
    }

    setConfigInternal(val: SimConfig) {
        this._config = val;
    }

    public keyOf(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getMachineNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null){
            return null;
        }
        const val_$: string = this.keyOf(__regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getProcessName(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachineNameValueForAngular__CachedResult: string = undefined;
    public getMachineNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineNameValueForAngular__CachedResult === undefined) {
            this.getMachineNameValueForAngular__CachedResult = null;
            this.getMachineNameValueForAngular__update();
        }
        return this.getMachineNameValueForAngular__CachedResult;
    }

    public getMachineNameValueForAngular__update(): void {
        
        Promise.resolve(this.getMachineNameValueForAngular(
            this.createDomainObserverRegisterFunction('getMachineNameValueForAngular__update' + this.computeHash([]), () => this.getMachineNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineNameValueForAngular__update' + this.computeHash([]), () => this.getMachineNameValueForAngular__update())
        )).then(__v => this.getMachineNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineNameHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMachineNameHeightForAngular__CachedResult: string = undefined;
    public getMachineNameHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineNameHeightForAngular__CachedResult === undefined) {
            this.getMachineNameHeightForAngular__CachedResult = null;
            this.getMachineNameHeightForAngular__update();
        }
        return this.getMachineNameHeightForAngular__CachedResult;
    }

    public getMachineNameHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineNameHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineNameHeightForAngular__update' + this.computeHash([]), () => this.getMachineNameHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineNameHeightForAngular__update' + this.computeHash([]), () => this.getMachineNameHeightForAngular__update())
        )).then(__v => this.getMachineNameHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineNameHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineNameHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasResult(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getMachineResultResult(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimMachineResult> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")) == null){
            return null;
        }
        const val_$: SimMachineResult = __regObsToDomainObj(await __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")).getResult());
        return val_$;
    }

    private getMachineResultResultForAngular__CachedResult: SimMachineResult = undefined;
    public getMachineResultResultForAngular__ChangeDetection(): SimMachineResult {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineResultResultForAngular__CachedResult === undefined) {
            this.getMachineResultResultForAngular__CachedResult = null;
            this.getMachineResultResultForAngular__update();
        }
        return this.getMachineResultResultForAngular__CachedResult;
    }

    public getMachineResultResultForAngular__update(): void {
        
        Promise.resolve(this.getMachineResultResultForAngular(
            this.createDomainObserverRegisterFunction('getMachineResultResultForAngular__update' + this.computeHash([]), () => this.getMachineResultResultForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineResultResultForAngular__update' + this.computeHash([]), () => this.getMachineResultResultForAngular__update())
        )).then(__v => this.getMachineResultResultForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachineResultResultForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimMachineResult> {
        return __regObsToDomainObj(await this.getMachineResultResult(__regObsToDomainObj, __regObsToStateVar));
    }

    public getNoResultValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No result";
        return val_$;
    }

    private getNoResultValueForAngular__CachedResult: string = undefined;
    public getNoResultValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoResultValueForAngular__CachedResult === undefined) {
            this.getNoResultValueForAngular__CachedResult = null;
            this.getNoResultValueForAngular__update();
        }
        return this.getNoResultValueForAngular__CachedResult;
    }

    public getNoResultValueForAngular__update(): void {
        
        Promise.resolve(this.getNoResultValueForAngular(
            this.createDomainObserverRegisterFunction('getNoResultValueForAngular__update' + this.computeHash([]), () => this.getNoResultValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoResultValueForAngular__update' + this.computeHash([]), () => this.getNoResultValueForAngular__update())
        )).then(__v => this.getNoResultValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoResultValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoResultValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoResultHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getNoResultHeightForAngular__CachedResult: string = undefined;
    public getNoResultHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoResultHeightForAngular__CachedResult === undefined) {
            this.getNoResultHeightForAngular__CachedResult = null;
            this.getNoResultHeightForAngular__update();
        }
        return this.getNoResultHeightForAngular__CachedResult;
    }

    public getNoResultHeightForAngular__update(): void {
        
        Promise.resolve(this.getNoResultHeightForAngular(
            this.createDomainObserverRegisterFunction('getNoResultHeightForAngular__update' + this.computeHash([]), () => this.getNoResultHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoResultHeightForAngular__update' + this.computeHash([]), () => this.getNoResultHeightForAngular__update())
        )).then(__v => this.getNoResultHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoResultHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoResultHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasResult(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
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

    public getMachineBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getMachineBodyRowGapForAngular__CachedResult: string = undefined;
    public getMachineBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBodyRowGapForAngular__CachedResult === undefined) {
            this.getMachineBodyRowGapForAngular__CachedResult = null;
            this.getMachineBodyRowGapForAngular__update();
        }
        return this.getMachineBodyRowGapForAngular__CachedResult;
    }

    public getMachineBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMachineBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMachineBodyRowGapForAngular__update' + this.computeHash([]), () => this.getMachineBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBodyRowGapForAngular__update' + this.computeHash([]), () => this.getMachineBodyRowGapForAngular__update())
        )).then(__v => this.getMachineBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMachineBodyHeightForAngular__CachedResult: string = undefined;
    public getMachineBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineBodyHeightForAngular__CachedResult === undefined) {
            this.getMachineBodyHeightForAngular__CachedResult = null;
            this.getMachineBodyHeightForAngular__update();
        }
        return this.getMachineBodyHeightForAngular__CachedResult;
    }

    public getMachineBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getMachineBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getMachineBodyHeightForAngular__update' + this.computeHash([]), () => this.getMachineBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineBodyHeightForAngular__update' + this.computeHash([]), () => this.getMachineBodyHeightForAngular__update())
        )).then(__v => this.getMachineBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public initMachineResultResult_0() {
    }

    async initConfig() {
        if (!this._configSetExternally){
            if (this.gui_simulation_ComparedMachine_config_RoutingId != null){
                this.setConfigInternal((await DtpsManager.getSimConfigSure(this.gui_simulation_ComparedMachine_config_RoutingId)));
            } else {
                this.setConfigInternal((await DtpsManager.simConfigBuilder()));
            }
        }
        this.initMachineResultResult_0();
    }

    async initSlot() {
        if (!this._slotSetExternally){
            if (this.gui_simulation_ComparedMachine_slot_RoutingId != null){
                this.setSlotInternal((await DtpsManager.getSimMachineSure(this.gui_simulation_ComparedMachine_slot_RoutingId)));
            }
        }
        await this.initConfig();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSlot();
    }

    public destroy() {
    }
}
ComparedMachineTOP["__class"] = "gui.simulation.ComparedMachineTOP";



