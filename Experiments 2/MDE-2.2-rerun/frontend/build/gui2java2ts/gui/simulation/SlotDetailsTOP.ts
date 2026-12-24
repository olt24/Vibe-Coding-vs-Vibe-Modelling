/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { SimConfig } from 'dtps/SimConfig';
import { SimMachine } from 'dtps/SimMachine';
import { SimMachineResult } from 'dtps/SimMachineResult';
import { SimSlotState } from 'dtps/SimSlotState';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SlotDetailsTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SlotDetailsTOP.nextId++;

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
            let hash: number = SlotDetailsTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SlotDetails" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SlotDetails" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _slot: SimMachine;

    _slotSetExternally: boolean;

    public gui_simulation_SlotDetails_slot_RoutingId: number;

    /*private*/ _config: SimConfig;

    _configSetExternally: boolean;

    public gui_simulation_SlotDetails_config_RoutingId: number;

    /*private*/ _logOpen: boolean;

    _logOpenSetExternally: boolean;

    public constructor() {
        if (this._slot === undefined) { this._slot = null; }
        this._slotSetExternally = false;
        if (this.gui_simulation_SlotDetails_slot_RoutingId === undefined) { this.gui_simulation_SlotDetails_slot_RoutingId = null; }
        if (this._config === undefined) { this._config = null; }
        this._configSetExternally = false;
        if (this.gui_simulation_SlotDetails_config_RoutingId === undefined) { this.gui_simulation_SlotDetails_config_RoutingId = null; }
        if (this._logOpen === undefined) { this._logOpen = null; }
        this._logOpenSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_slot", "gui.simulation.SlotDetails" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_config", "gui.simulation.SlotDetails" + this.uniqueIdentifier);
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

    public isLogOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._logOpen;
    }

    private isLogOpenForAngular__CachedResult: boolean = undefined;
    public isLogOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isLogOpenForAngular__CachedResult === undefined) {
            this.isLogOpenForAngular__CachedResult = null;
            this.isLogOpenForAngular__update();
        }
        return this.isLogOpenForAngular__CachedResult;
    }

    public isLogOpenForAngular__update(): void {
        
        Promise.resolve(this.isLogOpenForAngular(
            this.createDomainObserverRegisterFunction('isLogOpenForAngular__update' + this.computeHash([]), () => this.isLogOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isLogOpenForAngular__update' + this.computeHash([]), () => this.isLogOpenForAngular__update())
        )).then(__v => this.isLogOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isLogOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen");
    }

    public notifyLogOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_logOpen", "gui.simulation.SlotDetails" + this.uniqueIdentifier);
        this.isLogOpenForAngular__update();
    }

    public setLogOpen(val: boolean) {
        this._logOpenSetExternally = true;
        this._logOpen = val;
        this.notifyLogOpenObservers();
    }

    setLogOpenInternal(val: boolean) {
        this._logOpen = val;
    }

    public keyOf(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getGemText0Value(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "State";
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

    public getGemText0Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGemText0WidthForAngular__CachedResult: string = undefined;
    public getGemText0WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0WidthForAngular__CachedResult === undefined) {
            this.getGemText0WidthForAngular__CachedResult = null;
            this.getGemText0WidthForAngular__update();
        }
        return this.getGemText0WidthForAngular__CachedResult;
    }

    public getGemText0WidthForAngular__update(): void {
        
        Promise.resolve(this.getGemText0WidthForAngular(
            this.createDomainObserverRegisterFunction('getGemText0WidthForAngular__update' + this.computeHash([]), () => this.getGemText0WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0WidthForAngular__update' + this.computeHash([]), () => this.getGemText0WidthForAngular__update())
        )).then(__v => this.getGemText0WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemText0Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGemText0HeightForAngular__CachedResult: string = undefined;
    public getGemText0HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText0HeightForAngular__CachedResult === undefined) {
            this.getGemText0HeightForAngular__CachedResult = null;
            this.getGemText0HeightForAngular__update();
        }
        return this.getGemText0HeightForAngular__CachedResult;
    }

    public getGemText0HeightForAngular__update(): void {
        
        Promise.resolve(this.getGemText0HeightForAngular(
            this.createDomainObserverRegisterFunction('getGemText0HeightForAngular__update' + this.computeHash([]), () => this.getGemText0HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemText0HeightForAngular__update' + this.computeHash([]), () => this.getGemText0HeightForAngular__update())
        )).then(__v => this.getGemText0HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemText0HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemText0Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public stateName(val_$_$0: SimSlotState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getStateValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")) == null){
            return null;
        }
        const val_$: string = this.stateName(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")).getCurrentState(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateValueValueForAngular__CachedResult: string = undefined;
    public getStateValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateValueValueForAngular__CachedResult === undefined) {
            this.getStateValueValueForAngular__CachedResult = null;
            this.getStateValueValueForAngular__update();
        }
        return this.getStateValueValueForAngular__CachedResult;
    }

    public getStateValueValueForAngular__update(): void {
        
        Promise.resolve(this.getStateValueValueForAngular(
            this.createDomainObserverRegisterFunction('getStateValueValueForAngular__update' + this.computeHash([]), () => this.getStateValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateValueValueForAngular__update' + this.computeHash([]), () => this.getStateValueValueForAngular__update())
        )).then(__v => this.getStateValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateValueWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateValueWidthForAngular__CachedResult: string = undefined;
    public getStateValueWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateValueWidthForAngular__CachedResult === undefined) {
            this.getStateValueWidthForAngular__CachedResult = null;
            this.getStateValueWidthForAngular__update();
        }
        return this.getStateValueWidthForAngular__CachedResult;
    }

    public getStateValueWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateValueWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateValueWidthForAngular__update' + this.computeHash([]), () => this.getStateValueWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateValueWidthForAngular__update' + this.computeHash([]), () => this.getStateValueWidthForAngular__update())
        )).then(__v => this.getStateValueWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateValueWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateValueWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateValueHeightForAngular__CachedResult: string = undefined;
    public getStateValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateValueHeightForAngular__CachedResult === undefined) {
            this.getStateValueHeightForAngular__CachedResult = null;
            this.getStateValueHeightForAngular__update();
        }
        return this.getStateValueHeightForAngular__CachedResult;
    }

    public getStateValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateValueHeightForAngular__update' + this.computeHash([]), () => this.getStateValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateValueHeightForAngular__update' + this.computeHash([]), () => this.getStateValueHeightForAngular__update())
        )).then(__v => this.getStateValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getStateRowColGapForAngular__CachedResult: string = undefined;
    public getStateRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowColGapForAngular__CachedResult === undefined) {
            this.getStateRowColGapForAngular__CachedResult = null;
            this.getStateRowColGapForAngular__update();
        }
        return this.getStateRowColGapForAngular__CachedResult;
    }

    public getStateRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getStateRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getStateRowColGapForAngular__update' + this.computeHash([]), () => this.getStateRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowColGapForAngular__update' + this.computeHash([]), () => this.getStateRowColGapForAngular__update())
        )).then(__v => this.getStateRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStateRowHeightForAngular__CachedResult: string = undefined;
    public getStateRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRowHeightForAngular__CachedResult === undefined) {
            this.getStateRowHeightForAngular__CachedResult = null;
            this.getStateRowHeightForAngular__update();
        }
        return this.getStateRowHeightForAngular__CachedResult;
    }

    public getStateRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateRowHeightForAngular__update' + this.computeHash([]), () => this.getStateRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRowHeightForAngular__update' + this.computeHash([]), () => this.getStateRowHeightForAngular__update())
        )).then(__v => this.getStateRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public hasResult(val_$_$0: SimMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public async getResultsResult(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimMachineResult> {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")) == null){
            return null;
        }
        const val_$: SimMachineResult = __regObsToDomainObj(await __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")).getResult());
        return val_$;
    }

    private getResultsResultForAngular__CachedResult: SimMachineResult = undefined;
    public getResultsResultForAngular__ChangeDetection(): SimMachineResult {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsResultForAngular__CachedResult === undefined) {
            this.getResultsResultForAngular__CachedResult = null;
            this.getResultsResultForAngular__update();
        }
        return this.getResultsResultForAngular__CachedResult;
    }

    public getResultsResultForAngular__update(): void {
        
        Promise.resolve(this.getResultsResultForAngular(
            this.createDomainObserverRegisterFunction('getResultsResultForAngular__update' + this.computeHash([]), () => this.getResultsResultForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsResultForAngular__update' + this.computeHash([]), () => this.getResultsResultForAngular__update())
        )).then(__v => this.getResultsResultForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getResultsResultForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<SimMachineResult> {
        return __regObsToDomainObj(await this.getResultsResult(__regObsToDomainObj, __regObsToStateVar));
    }

    public getResultsConfig(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        if (false){
            return null;
        }
        const val_$: SimConfig = __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config"));
        return val_$;
    }

    private getResultsConfigForAngular__CachedResult: SimConfig = undefined;
    public getResultsConfigForAngular__ChangeDetection(): SimConfig {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsConfigForAngular__CachedResult === undefined) {
            this.getResultsConfigForAngular__CachedResult = null;
            this.getResultsConfigForAngular__update();
        }
        return this.getResultsConfigForAngular__CachedResult;
    }

    public getResultsConfigForAngular__update(): void {
        
        Promise.resolve(this.getResultsConfigForAngular(
            this.createDomainObserverRegisterFunction('getResultsConfigForAngular__update' + this.computeHash([]), () => this.getResultsConfigForAngular__update()),
            this.createStateVarObserverRegisterFunction('getResultsConfigForAngular__update' + this.computeHash([]), () => this.getResultsConfigForAngular__update())
        )).then(__v => this.getResultsConfigForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getResultsConfigForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimConfig {
        return __regObsToDomainObj(this.getResultsConfig(__regObsToDomainObj, __regObsToStateVar));
    }

    public nothingProcessed(val_$_$0: number, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getWaitingValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null){
            return null;
        }
        const val_$: string = this.nothingProcessed(__regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getRedPackagesCount(), __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getBluePackagesCount(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getWaitingValueValueForAngular__CachedResult: string = undefined;
    public getWaitingValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWaitingValueValueForAngular__CachedResult === undefined) {
            this.getWaitingValueValueForAngular__CachedResult = null;
            this.getWaitingValueValueForAngular__update();
        }
        return this.getWaitingValueValueForAngular__CachedResult;
    }

    public getWaitingValueValueForAngular__update(): void {
        
        Promise.resolve(this.getWaitingValueValueForAngular(
            this.createDomainObserverRegisterFunction('getWaitingValueValueForAngular__update' + this.computeHash([]), () => this.getWaitingValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWaitingValueValueForAngular__update' + this.computeHash([]), () => this.getWaitingValueValueForAngular__update())
        )).then(__v => this.getWaitingValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWaitingValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWaitingValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getWaitingValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getWaitingValueHeightForAngular__CachedResult: string = undefined;
    public getWaitingValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getWaitingValueHeightForAngular__CachedResult === undefined) {
            this.getWaitingValueHeightForAngular__CachedResult = null;
            this.getWaitingValueHeightForAngular__update();
        }
        return this.getWaitingValueHeightForAngular__CachedResult;
    }

    public getWaitingValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getWaitingValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getWaitingValueHeightForAngular__update' + this.computeHash([]), () => this.getWaitingValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getWaitingValueHeightForAngular__update' + this.computeHash([]), () => this.getWaitingValueHeightForAngular__update())
        )).then(__v => this.getWaitingValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getWaitingValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getWaitingValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasResult(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")), __regObsToDomainObj, __regObsToStateVar);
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

    public logLabel(val_$_$0: boolean, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public toggleLog(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getLogButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.logLabel(__regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogButtonLabelForAngular__CachedResult: string = undefined;
    public getLogButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogButtonLabelForAngular__CachedResult === undefined) {
            this.getLogButtonLabelForAngular__CachedResult = null;
            this.getLogButtonLabelForAngular__update();
        }
        return this.getLogButtonLabelForAngular__CachedResult;
    }

    public getLogButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getLogButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getLogButtonLabelForAngular__update' + this.computeHash([]), () => this.getLogButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLogButtonLabelForAngular__update' + this.computeHash([]), () => this.getLogButtonLabelForAngular__update())
        )).then(__v => this.getLogButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLogButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLogButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public logButtonLeftClick(event_$: void) {
        if (this.toggleLog() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.toggleLog());
        }
    }

    public shownLog(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLogTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")) == null){
            return null;
        }
        const val_$: string = this.shownLog(__regObsToDomainObj(__regObsToStateVar(this.getSlot(__regObsToDomainObj, __regObsToStateVar), "_slot")).getActionLog(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLogTextValueForAngular__CachedResult: string = undefined;
    public getLogTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogTextValueForAngular__CachedResult === undefined) {
            this.getLogTextValueForAngular__CachedResult = null;
            this.getLogTextValueForAngular__update();
        }
        return this.getLogTextValueForAngular__CachedResult;
    }

    public getLogTextValueForAngular__update(): void {
        
        Promise.resolve(this.getLogTextValueForAngular(
            this.createDomainObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([]), () => this.getLogTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLogTextValueForAngular__update' + this.computeHash([]), () => this.getLogTextValueForAngular__update())
        )).then(__v => this.getLogTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLogTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLogTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLogTextHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLogTextHeightForAngular__CachedResult: string = undefined;
    public getLogTextHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLogTextHeightForAngular__CachedResult === undefined) {
            this.getLogTextHeightForAngular__CachedResult = null;
            this.getLogTextHeightForAngular__update();
        }
        return this.getLogTextHeightForAngular__CachedResult;
    }

    public getLogTextHeightForAngular__update(): void {
        
        Promise.resolve(this.getLogTextHeightForAngular(
            this.createDomainObserverRegisterFunction('getLogTextHeightForAngular__update' + this.computeHash([]), () => this.getLogTextHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLogTextHeightForAngular__update' + this.computeHash([]), () => this.getLogTextHeightForAngular__update())
        )).then(__v => this.getLogTextHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLogTextHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLogTextHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.isLogOpen(__regObsToDomainObj, __regObsToStateVar), "_logOpen");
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

    public getSlotBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getSlotBodyRowGapForAngular__CachedResult: string = undefined;
    public getSlotBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBodyRowGapForAngular__CachedResult === undefined) {
            this.getSlotBodyRowGapForAngular__CachedResult = null;
            this.getSlotBodyRowGapForAngular__update();
        }
        return this.getSlotBodyRowGapForAngular__CachedResult;
    }

    public getSlotBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getSlotBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getSlotBodyRowGapForAngular__update' + this.computeHash([]), () => this.getSlotBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotBodyRowGapForAngular__update' + this.computeHash([]), () => this.getSlotBodyRowGapForAngular__update())
        )).then(__v => this.getSlotBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSlotBodyHeightForAngular__CachedResult: string = undefined;
    public getSlotBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotBodyHeightForAngular__CachedResult === undefined) {
            this.getSlotBodyHeightForAngular__CachedResult = null;
            this.getSlotBodyHeightForAngular__update();
        }
        return this.getSlotBodyHeightForAngular__CachedResult;
    }

    public getSlotBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getSlotBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getSlotBodyHeightForAngular__update' + this.computeHash([]), () => this.getSlotBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotBodyHeightForAngular__update' + this.computeHash([]), () => this.getSlotBodyHeightForAngular__update())
        )).then(__v => this.getSlotBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSlotCardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")) == null){
            return null;
        }
        const val_$: string = this.keyOf(__regObsToDomainObj(__regObsToStateVar(this.getConfig(__regObsToDomainObj, __regObsToStateVar), "_config")).getProcessName(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getSlotCardTitleForAngular__CachedResult: string = undefined;
    public getSlotCardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSlotCardTitleForAngular__CachedResult === undefined) {
            this.getSlotCardTitleForAngular__CachedResult = null;
            this.getSlotCardTitleForAngular__update();
        }
        return this.getSlotCardTitleForAngular__CachedResult;
    }

    public getSlotCardTitleForAngular__update(): void {
        
        Promise.resolve(this.getSlotCardTitleForAngular(
            this.createDomainObserverRegisterFunction('getSlotCardTitleForAngular__update' + this.computeHash([]), () => this.getSlotCardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSlotCardTitleForAngular__update' + this.computeHash([]), () => this.getSlotCardTitleForAngular__update())
        )).then(__v => this.getSlotCardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSlotCardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSlotCardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public initResultsResult_0() {
    }

    initLogOpen() {
        if (!this._logOpenSetExternally){
            this.setLogOpen(false);
        }
        this.initResultsResult_0();
    }

    async initConfig() {
        if (!this._configSetExternally){
            if (this.gui_simulation_SlotDetails_config_RoutingId != null){
                this.setConfigInternal((await DtpsManager.getSimConfigSure(this.gui_simulation_SlotDetails_config_RoutingId)));
            } else {
                this.setConfigInternal((await DtpsManager.simConfigBuilder()));
            }
        }
        this.initLogOpen();
    }

    async initSlot() {
        if (!this._slotSetExternally){
            if (this.gui_simulation_SlotDetails_slot_RoutingId != null){
                this.setSlotInternal((await DtpsManager.getSimMachineSure(this.gui_simulation_SlotDetails_slot_RoutingId)));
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
SlotDetailsTOP["__class"] = "gui.simulation.SlotDetailsTOP";



