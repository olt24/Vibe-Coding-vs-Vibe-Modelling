/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class FlowNodeTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = FlowNodeTOP.nextId++;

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
            let hash: number = FlowNodeTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.monitoring.FlowNode" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.monitoring.FlowNode" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machineName: string;

    _machineNameSetExternally: boolean;

    /*private*/ _state: string;

    _stateSetExternally: boolean;

    public constructor() {
        if (this._machineName === undefined) { this._machineName = null; }
        this._machineNameSetExternally = false;
        if (this._state === undefined) { this._state = null; }
        this._stateSetExternally = false;
    }

    public getMachineName(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._machineName;
    }

    private getMachineNameForAngular__CachedResult: string = undefined;
    public getMachineNameForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineNameForAngular__CachedResult === undefined) {
            this.getMachineNameForAngular__CachedResult = null;
            this.getMachineNameForAngular__update();
        }
        return this.getMachineNameForAngular__CachedResult;
    }

    public getMachineNameForAngular__update(): void {
        
        Promise.resolve(this.getMachineNameForAngular(
            this.createDomainObserverRegisterFunction('getMachineNameForAngular__update' + this.computeHash([]), () => this.getMachineNameForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineNameForAngular__update' + this.computeHash([]), () => this.getMachineNameForAngular__update())
        )).then(__v => this.getMachineNameForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineNameForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
    }

    public notifyMachineNameObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machineName", "gui.monitoring.FlowNode" + this.uniqueIdentifier);
        this.getMachineNameForAngular__update();
    }

    public setMachineName(val: string) {
        this._machineNameSetExternally = true;
        this._machineName = val;
        this.notifyMachineNameObservers();
    }

    setMachineNameInternal(val: string) {
        this._machineName = val;
    }

    public getState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._state;
    }

    private getStateForAngular__CachedResult: string = undefined;
    public getStateForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateForAngular__CachedResult === undefined) {
            this.getStateForAngular__CachedResult = null;
            this.getStateForAngular__update();
        }
        return this.getStateForAngular__CachedResult;
    }

    public getStateForAngular__update(): void {
        
        Promise.resolve(this.getStateForAngular(
            this.createDomainObserverRegisterFunction('getStateForAngular__update' + this.computeHash([]), () => this.getStateForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateForAngular__update' + this.computeHash([]), () => this.getStateForAngular__update())
        )).then(__v => this.getStateForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
    }

    public notifyStateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_state", "gui.monitoring.FlowNode" + this.uniqueIdentifier);
        this.getStateForAngular__update();
    }

    public setState(val: string) {
        this._stateSetExternally = true;
        this._state = val;
        this.notifyStateObservers();
    }

    setStateInternal(val: string) {
        this._state = val;
    }

    public isStopped(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getStoppedNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getStoppedNameValueForAngular__CachedResult: string = undefined;
    public getStoppedNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedNameValueForAngular__CachedResult === undefined) {
            this.getStoppedNameValueForAngular__CachedResult = null;
            this.getStoppedNameValueForAngular__update();
        }
        return this.getStoppedNameValueForAngular__CachedResult;
    }

    public getStoppedNameValueForAngular__update(): void {
        
        Promise.resolve(this.getStoppedNameValueForAngular(
            this.createDomainObserverRegisterFunction('getStoppedNameValueForAngular__update' + this.computeHash([]), () => this.getStoppedNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedNameValueForAngular__update' + this.computeHash([]), () => this.getStoppedNameValueForAngular__update())
        )).then(__v => this.getStoppedNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStoppedStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getStoppedStateValueForAngular__CachedResult: string = undefined;
    public getStoppedStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedStateValueForAngular__CachedResult === undefined) {
            this.getStoppedStateValueForAngular__CachedResult = null;
            this.getStoppedStateValueForAngular__update();
        }
        return this.getStoppedStateValueForAngular__CachedResult;
    }

    public getStoppedStateValueForAngular__update(): void {
        
        Promise.resolve(this.getStoppedStateValueForAngular(
            this.createDomainObserverRegisterFunction('getStoppedStateValueForAngular__update' + this.computeHash([]), () => this.getStoppedStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedStateValueForAngular__update' + this.computeHash([]), () => this.getStoppedStateValueForAngular__update())
        )).then(__v => this.getStoppedStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStoppedNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStoppedNodeHeightForAngular__CachedResult: string = undefined;
    public getStoppedNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedNodeHeightForAngular__CachedResult === undefined) {
            this.getStoppedNodeHeightForAngular__CachedResult = null;
            this.getStoppedNodeHeightForAngular__update();
        }
        return this.getStoppedNodeHeightForAngular__CachedResult;
    }

    public getStoppedNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getStoppedNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getStoppedNodeHeightForAngular__update' + this.computeHash([]), () => this.getStoppedNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedNodeHeightForAngular__update' + this.computeHash([]), () => this.getStoppedNodeHeightForAngular__update())
        )).then(__v => this.getStoppedNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStoppedNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getStoppedNodeHAlignForAngular__CachedResult: string = undefined;
    public getStoppedNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedNodeHAlignForAngular__CachedResult === undefined) {
            this.getStoppedNodeHAlignForAngular__CachedResult = null;
            this.getStoppedNodeHAlignForAngular__update();
        }
        return this.getStoppedNodeHAlignForAngular__CachedResult;
    }

    public getStoppedNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getStoppedNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getStoppedNodeHAlignForAngular__update' + this.computeHash([]), () => this.getStoppedNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedNodeHAlignForAngular__update' + this.computeHash([]), () => this.getStoppedNodeHAlignForAngular__update())
        )).then(__v => this.getStoppedNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStoppedNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getStoppedNodeVAlignForAngular__CachedResult: string = undefined;
    public getStoppedNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedNodeVAlignForAngular__CachedResult === undefined) {
            this.getStoppedNodeVAlignForAngular__CachedResult = null;
            this.getStoppedNodeVAlignForAngular__update();
        }
        return this.getStoppedNodeVAlignForAngular__CachedResult;
    }

    public getStoppedNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getStoppedNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getStoppedNodeVAlignForAngular__update' + this.computeHash([]), () => this.getStoppedNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedNodeVAlignForAngular__update' + this.computeHash([]), () => this.getStoppedNodeVAlignForAngular__update())
        )).then(__v => this.getStoppedNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStoppedNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getStoppedNodeRowGapForAngular__CachedResult: string = undefined;
    public getStoppedNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedNodeRowGapForAngular__CachedResult === undefined) {
            this.getStoppedNodeRowGapForAngular__CachedResult = null;
            this.getStoppedNodeRowGapForAngular__update();
        }
        return this.getStoppedNodeRowGapForAngular__CachedResult;
    }

    public getStoppedNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getStoppedNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getStoppedNodeRowGapForAngular__update' + this.computeHash([]), () => this.getStoppedNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedNodeRowGapForAngular__update' + this.computeHash([]), () => this.getStoppedNodeRowGapForAngular__update())
        )).then(__v => this.getStoppedNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isStopped(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isRunning(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getRunningNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getRunningNameValueForAngular__CachedResult: string = undefined;
    public getRunningNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNameValueForAngular__CachedResult === undefined) {
            this.getRunningNameValueForAngular__CachedResult = null;
            this.getRunningNameValueForAngular__update();
        }
        return this.getRunningNameValueForAngular__CachedResult;
    }

    public getRunningNameValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningNameValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningNameValueForAngular__update' + this.computeHash([]), () => this.getRunningNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNameValueForAngular__update' + this.computeHash([]), () => this.getRunningNameValueForAngular__update())
        )).then(__v => this.getRunningNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getRunningStateValueForAngular__CachedResult: string = undefined;
    public getRunningStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningStateValueForAngular__CachedResult === undefined) {
            this.getRunningStateValueForAngular__CachedResult = null;
            this.getRunningStateValueForAngular__update();
        }
        return this.getRunningStateValueForAngular__CachedResult;
    }

    public getRunningStateValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningStateValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningStateValueForAngular__update' + this.computeHash([]), () => this.getRunningStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningStateValueForAngular__update' + this.computeHash([]), () => this.getRunningStateValueForAngular__update())
        )).then(__v => this.getRunningStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunningNodeHeightForAngular__CachedResult: string = undefined;
    public getRunningNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNodeHeightForAngular__CachedResult === undefined) {
            this.getRunningNodeHeightForAngular__CachedResult = null;
            this.getRunningNodeHeightForAngular__update();
        }
        return this.getRunningNodeHeightForAngular__CachedResult;
    }

    public getRunningNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunningNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunningNodeHeightForAngular__update' + this.computeHash([]), () => this.getRunningNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNodeHeightForAngular__update' + this.computeHash([]), () => this.getRunningNodeHeightForAngular__update())
        )).then(__v => this.getRunningNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getRunningNodeHAlignForAngular__CachedResult: string = undefined;
    public getRunningNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNodeHAlignForAngular__CachedResult === undefined) {
            this.getRunningNodeHAlignForAngular__CachedResult = null;
            this.getRunningNodeHAlignForAngular__update();
        }
        return this.getRunningNodeHAlignForAngular__CachedResult;
    }

    public getRunningNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getRunningNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getRunningNodeHAlignForAngular__update' + this.computeHash([]), () => this.getRunningNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNodeHAlignForAngular__update' + this.computeHash([]), () => this.getRunningNodeHAlignForAngular__update())
        )).then(__v => this.getRunningNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getRunningNodeVAlignForAngular__CachedResult: string = undefined;
    public getRunningNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNodeVAlignForAngular__CachedResult === undefined) {
            this.getRunningNodeVAlignForAngular__CachedResult = null;
            this.getRunningNodeVAlignForAngular__update();
        }
        return this.getRunningNodeVAlignForAngular__CachedResult;
    }

    public getRunningNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getRunningNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getRunningNodeVAlignForAngular__update' + this.computeHash([]), () => this.getRunningNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNodeVAlignForAngular__update' + this.computeHash([]), () => this.getRunningNodeVAlignForAngular__update())
        )).then(__v => this.getRunningNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getRunningNodeRowGapForAngular__CachedResult: string = undefined;
    public getRunningNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNodeRowGapForAngular__CachedResult === undefined) {
            this.getRunningNodeRowGapForAngular__CachedResult = null;
            this.getRunningNodeRowGapForAngular__update();
        }
        return this.getRunningNodeRowGapForAngular__CachedResult;
    }

    public getRunningNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunningNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunningNodeRowGapForAngular__update' + this.computeHash([]), () => this.getRunningNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNodeRowGapForAngular__update' + this.computeHash([]), () => this.getRunningNodeRowGapForAngular__update())
        )).then(__v => this.getRunningNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunning(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isUninitializedIdle(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getUninitializedIdleNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getUninitializedIdleNameValueForAngular__CachedResult: string = undefined;
    public getUninitializedIdleNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleNameValueForAngular__CachedResult === undefined) {
            this.getUninitializedIdleNameValueForAngular__CachedResult = null;
            this.getUninitializedIdleNameValueForAngular__update();
        }
        return this.getUninitializedIdleNameValueForAngular__CachedResult;
    }

    public getUninitializedIdleNameValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleNameValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleNameValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleNameValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNameValueForAngular__update())
        )).then(__v => this.getUninitializedIdleNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedIdleStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getUninitializedIdleStateValueForAngular__CachedResult: string = undefined;
    public getUninitializedIdleStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleStateValueForAngular__CachedResult === undefined) {
            this.getUninitializedIdleStateValueForAngular__CachedResult = null;
            this.getUninitializedIdleStateValueForAngular__update();
        }
        return this.getUninitializedIdleStateValueForAngular__CachedResult;
    }

    public getUninitializedIdleStateValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleStateValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleStateValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleStateValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleStateValueForAngular__update())
        )).then(__v => this.getUninitializedIdleStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedIdleNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUninitializedIdleNodeHeightForAngular__CachedResult: string = undefined;
    public getUninitializedIdleNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleNodeHeightForAngular__CachedResult === undefined) {
            this.getUninitializedIdleNodeHeightForAngular__CachedResult = null;
            this.getUninitializedIdleNodeHeightForAngular__update();
        }
        return this.getUninitializedIdleNodeHeightForAngular__CachedResult;
    }

    public getUninitializedIdleNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleNodeHeightForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleNodeHeightForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeHeightForAngular__update())
        )).then(__v => this.getUninitializedIdleNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedIdleNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getUninitializedIdleNodeHAlignForAngular__CachedResult: string = undefined;
    public getUninitializedIdleNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleNodeHAlignForAngular__CachedResult === undefined) {
            this.getUninitializedIdleNodeHAlignForAngular__CachedResult = null;
            this.getUninitializedIdleNodeHAlignForAngular__update();
        }
        return this.getUninitializedIdleNodeHAlignForAngular__CachedResult;
    }

    public getUninitializedIdleNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleNodeHAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleNodeHAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeHAlignForAngular__update())
        )).then(__v => this.getUninitializedIdleNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedIdleNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getUninitializedIdleNodeVAlignForAngular__CachedResult: string = undefined;
    public getUninitializedIdleNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleNodeVAlignForAngular__CachedResult === undefined) {
            this.getUninitializedIdleNodeVAlignForAngular__CachedResult = null;
            this.getUninitializedIdleNodeVAlignForAngular__update();
        }
        return this.getUninitializedIdleNodeVAlignForAngular__CachedResult;
    }

    public getUninitializedIdleNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleNodeVAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleNodeVAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeVAlignForAngular__update())
        )).then(__v => this.getUninitializedIdleNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedIdleNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getUninitializedIdleNodeRowGapForAngular__CachedResult: string = undefined;
    public getUninitializedIdleNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleNodeRowGapForAngular__CachedResult === undefined) {
            this.getUninitializedIdleNodeRowGapForAngular__CachedResult = null;
            this.getUninitializedIdleNodeRowGapForAngular__update();
        }
        return this.getUninitializedIdleNodeRowGapForAngular__CachedResult;
    }

    public getUninitializedIdleNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleNodeRowGapForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleNodeRowGapForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleNodeRowGapForAngular__update())
        )).then(__v => this.getUninitializedIdleNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isUninitializedIdle(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isInitializedIdle(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getInitializedIdleNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getInitializedIdleNameValueForAngular__CachedResult: string = undefined;
    public getInitializedIdleNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleNameValueForAngular__CachedResult === undefined) {
            this.getInitializedIdleNameValueForAngular__CachedResult = null;
            this.getInitializedIdleNameValueForAngular__update();
        }
        return this.getInitializedIdleNameValueForAngular__CachedResult;
    }

    public getInitializedIdleNameValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleNameValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleNameValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleNameValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNameValueForAngular__update())
        )).then(__v => this.getInitializedIdleNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedIdleStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getInitializedIdleStateValueForAngular__CachedResult: string = undefined;
    public getInitializedIdleStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleStateValueForAngular__CachedResult === undefined) {
            this.getInitializedIdleStateValueForAngular__CachedResult = null;
            this.getInitializedIdleStateValueForAngular__update();
        }
        return this.getInitializedIdleStateValueForAngular__CachedResult;
    }

    public getInitializedIdleStateValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleStateValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleStateValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleStateValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleStateValueForAngular__update())
        )).then(__v => this.getInitializedIdleStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedIdleNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getInitializedIdleNodeHeightForAngular__CachedResult: string = undefined;
    public getInitializedIdleNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleNodeHeightForAngular__CachedResult === undefined) {
            this.getInitializedIdleNodeHeightForAngular__CachedResult = null;
            this.getInitializedIdleNodeHeightForAngular__update();
        }
        return this.getInitializedIdleNodeHeightForAngular__CachedResult;
    }

    public getInitializedIdleNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleNodeHeightForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleNodeHeightForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeHeightForAngular__update())
        )).then(__v => this.getInitializedIdleNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedIdleNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getInitializedIdleNodeHAlignForAngular__CachedResult: string = undefined;
    public getInitializedIdleNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleNodeHAlignForAngular__CachedResult === undefined) {
            this.getInitializedIdleNodeHAlignForAngular__CachedResult = null;
            this.getInitializedIdleNodeHAlignForAngular__update();
        }
        return this.getInitializedIdleNodeHAlignForAngular__CachedResult;
    }

    public getInitializedIdleNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleNodeHAlignForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleNodeHAlignForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeHAlignForAngular__update())
        )).then(__v => this.getInitializedIdleNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedIdleNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getInitializedIdleNodeVAlignForAngular__CachedResult: string = undefined;
    public getInitializedIdleNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleNodeVAlignForAngular__CachedResult === undefined) {
            this.getInitializedIdleNodeVAlignForAngular__CachedResult = null;
            this.getInitializedIdleNodeVAlignForAngular__update();
        }
        return this.getInitializedIdleNodeVAlignForAngular__CachedResult;
    }

    public getInitializedIdleNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleNodeVAlignForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleNodeVAlignForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeVAlignForAngular__update())
        )).then(__v => this.getInitializedIdleNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedIdleNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getInitializedIdleNodeRowGapForAngular__CachedResult: string = undefined;
    public getInitializedIdleNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleNodeRowGapForAngular__CachedResult === undefined) {
            this.getInitializedIdleNodeRowGapForAngular__CachedResult = null;
            this.getInitializedIdleNodeRowGapForAngular__update();
        }
        return this.getInitializedIdleNodeRowGapForAngular__CachedResult;
    }

    public getInitializedIdleNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleNodeRowGapForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleNodeRowGapForAngular__update' + this.computeHash([]), () => this.getInitializedIdleNodeRowGapForAngular__update())
        )).then(__v => this.getInitializedIdleNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isInitializedIdle(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isUninitializedActive(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getUninitializedActiveNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getUninitializedActiveNameValueForAngular__CachedResult: string = undefined;
    public getUninitializedActiveNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveNameValueForAngular__CachedResult === undefined) {
            this.getUninitializedActiveNameValueForAngular__CachedResult = null;
            this.getUninitializedActiveNameValueForAngular__update();
        }
        return this.getUninitializedActiveNameValueForAngular__CachedResult;
    }

    public getUninitializedActiveNameValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveNameValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveNameValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveNameValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNameValueForAngular__update())
        )).then(__v => this.getUninitializedActiveNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedActiveStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getUninitializedActiveStateValueForAngular__CachedResult: string = undefined;
    public getUninitializedActiveStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveStateValueForAngular__CachedResult === undefined) {
            this.getUninitializedActiveStateValueForAngular__CachedResult = null;
            this.getUninitializedActiveStateValueForAngular__update();
        }
        return this.getUninitializedActiveStateValueForAngular__CachedResult;
    }

    public getUninitializedActiveStateValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveStateValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveStateValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveStateValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveStateValueForAngular__update())
        )).then(__v => this.getUninitializedActiveStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedActiveNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getUninitializedActiveNodeHeightForAngular__CachedResult: string = undefined;
    public getUninitializedActiveNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveNodeHeightForAngular__CachedResult === undefined) {
            this.getUninitializedActiveNodeHeightForAngular__CachedResult = null;
            this.getUninitializedActiveNodeHeightForAngular__update();
        }
        return this.getUninitializedActiveNodeHeightForAngular__CachedResult;
    }

    public getUninitializedActiveNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveNodeHeightForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveNodeHeightForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeHeightForAngular__update())
        )).then(__v => this.getUninitializedActiveNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedActiveNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getUninitializedActiveNodeHAlignForAngular__CachedResult: string = undefined;
    public getUninitializedActiveNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveNodeHAlignForAngular__CachedResult === undefined) {
            this.getUninitializedActiveNodeHAlignForAngular__CachedResult = null;
            this.getUninitializedActiveNodeHAlignForAngular__update();
        }
        return this.getUninitializedActiveNodeHAlignForAngular__CachedResult;
    }

    public getUninitializedActiveNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveNodeHAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveNodeHAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeHAlignForAngular__update())
        )).then(__v => this.getUninitializedActiveNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedActiveNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getUninitializedActiveNodeVAlignForAngular__CachedResult: string = undefined;
    public getUninitializedActiveNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveNodeVAlignForAngular__CachedResult === undefined) {
            this.getUninitializedActiveNodeVAlignForAngular__CachedResult = null;
            this.getUninitializedActiveNodeVAlignForAngular__update();
        }
        return this.getUninitializedActiveNodeVAlignForAngular__CachedResult;
    }

    public getUninitializedActiveNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveNodeVAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveNodeVAlignForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeVAlignForAngular__update())
        )).then(__v => this.getUninitializedActiveNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUninitializedActiveNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getUninitializedActiveNodeRowGapForAngular__CachedResult: string = undefined;
    public getUninitializedActiveNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveNodeRowGapForAngular__CachedResult === undefined) {
            this.getUninitializedActiveNodeRowGapForAngular__CachedResult = null;
            this.getUninitializedActiveNodeRowGapForAngular__update();
        }
        return this.getUninitializedActiveNodeRowGapForAngular__CachedResult;
    }

    public getUninitializedActiveNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveNodeRowGapForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveNodeRowGapForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveNodeRowGapForAngular__update())
        )).then(__v => this.getUninitializedActiveNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isUninitializedActive(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isInitializedActive(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getInitializedActiveNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getInitializedActiveNameValueForAngular__CachedResult: string = undefined;
    public getInitializedActiveNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveNameValueForAngular__CachedResult === undefined) {
            this.getInitializedActiveNameValueForAngular__CachedResult = null;
            this.getInitializedActiveNameValueForAngular__update();
        }
        return this.getInitializedActiveNameValueForAngular__CachedResult;
    }

    public getInitializedActiveNameValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveNameValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveNameValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveNameValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNameValueForAngular__update())
        )).then(__v => this.getInitializedActiveNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedActiveStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getInitializedActiveStateValueForAngular__CachedResult: string = undefined;
    public getInitializedActiveStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveStateValueForAngular__CachedResult === undefined) {
            this.getInitializedActiveStateValueForAngular__CachedResult = null;
            this.getInitializedActiveStateValueForAngular__update();
        }
        return this.getInitializedActiveStateValueForAngular__CachedResult;
    }

    public getInitializedActiveStateValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveStateValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveStateValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveStateValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveStateValueForAngular__update())
        )).then(__v => this.getInitializedActiveStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedActiveNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getInitializedActiveNodeHeightForAngular__CachedResult: string = undefined;
    public getInitializedActiveNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveNodeHeightForAngular__CachedResult === undefined) {
            this.getInitializedActiveNodeHeightForAngular__CachedResult = null;
            this.getInitializedActiveNodeHeightForAngular__update();
        }
        return this.getInitializedActiveNodeHeightForAngular__CachedResult;
    }

    public getInitializedActiveNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveNodeHeightForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveNodeHeightForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeHeightForAngular__update())
        )).then(__v => this.getInitializedActiveNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedActiveNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getInitializedActiveNodeHAlignForAngular__CachedResult: string = undefined;
    public getInitializedActiveNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveNodeHAlignForAngular__CachedResult === undefined) {
            this.getInitializedActiveNodeHAlignForAngular__CachedResult = null;
            this.getInitializedActiveNodeHAlignForAngular__update();
        }
        return this.getInitializedActiveNodeHAlignForAngular__CachedResult;
    }

    public getInitializedActiveNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveNodeHAlignForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveNodeHAlignForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeHAlignForAngular__update())
        )).then(__v => this.getInitializedActiveNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedActiveNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getInitializedActiveNodeVAlignForAngular__CachedResult: string = undefined;
    public getInitializedActiveNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveNodeVAlignForAngular__CachedResult === undefined) {
            this.getInitializedActiveNodeVAlignForAngular__CachedResult = null;
            this.getInitializedActiveNodeVAlignForAngular__update();
        }
        return this.getInitializedActiveNodeVAlignForAngular__CachedResult;
    }

    public getInitializedActiveNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveNodeVAlignForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveNodeVAlignForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeVAlignForAngular__update())
        )).then(__v => this.getInitializedActiveNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getInitializedActiveNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getInitializedActiveNodeRowGapForAngular__CachedResult: string = undefined;
    public getInitializedActiveNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveNodeRowGapForAngular__CachedResult === undefined) {
            this.getInitializedActiveNodeRowGapForAngular__CachedResult = null;
            this.getInitializedActiveNodeRowGapForAngular__update();
        }
        return this.getInitializedActiveNodeRowGapForAngular__CachedResult;
    }

    public getInitializedActiveNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveNodeRowGapForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveNodeRowGapForAngular__update' + this.computeHash([]), () => this.getInitializedActiveNodeRowGapForAngular__update())
        )).then(__v => this.getInitializedActiveNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isInitializedActive(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isError(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getErrorNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getErrorNameValueForAngular__CachedResult: string = undefined;
    public getErrorNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorNameValueForAngular__CachedResult === undefined) {
            this.getErrorNameValueForAngular__CachedResult = null;
            this.getErrorNameValueForAngular__update();
        }
        return this.getErrorNameValueForAngular__CachedResult;
    }

    public getErrorNameValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorNameValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorNameValueForAngular__update' + this.computeHash([]), () => this.getErrorNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorNameValueForAngular__update' + this.computeHash([]), () => this.getErrorNameValueForAngular__update())
        )).then(__v => this.getErrorNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getErrorStateValueForAngular__CachedResult: string = undefined;
    public getErrorStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorStateValueForAngular__CachedResult === undefined) {
            this.getErrorStateValueForAngular__CachedResult = null;
            this.getErrorStateValueForAngular__update();
        }
        return this.getErrorStateValueForAngular__CachedResult;
    }

    public getErrorStateValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorStateValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorStateValueForAngular__update' + this.computeHash([]), () => this.getErrorStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorStateValueForAngular__update' + this.computeHash([]), () => this.getErrorStateValueForAngular__update())
        )).then(__v => this.getErrorStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorNodeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getErrorNodeHeightForAngular__CachedResult: string = undefined;
    public getErrorNodeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorNodeHeightForAngular__CachedResult === undefined) {
            this.getErrorNodeHeightForAngular__CachedResult = null;
            this.getErrorNodeHeightForAngular__update();
        }
        return this.getErrorNodeHeightForAngular__CachedResult;
    }

    public getErrorNodeHeightForAngular__update(): void {
        
        Promise.resolve(this.getErrorNodeHeightForAngular(
            this.createDomainObserverRegisterFunction('getErrorNodeHeightForAngular__update' + this.computeHash([]), () => this.getErrorNodeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorNodeHeightForAngular__update' + this.computeHash([]), () => this.getErrorNodeHeightForAngular__update())
        )).then(__v => this.getErrorNodeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorNodeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorNodeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorNodeHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getErrorNodeHAlignForAngular__CachedResult: string = undefined;
    public getErrorNodeHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorNodeHAlignForAngular__CachedResult === undefined) {
            this.getErrorNodeHAlignForAngular__CachedResult = null;
            this.getErrorNodeHAlignForAngular__update();
        }
        return this.getErrorNodeHAlignForAngular__CachedResult;
    }

    public getErrorNodeHAlignForAngular__update(): void {
        
        Promise.resolve(this.getErrorNodeHAlignForAngular(
            this.createDomainObserverRegisterFunction('getErrorNodeHAlignForAngular__update' + this.computeHash([]), () => this.getErrorNodeHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorNodeHAlignForAngular__update' + this.computeHash([]), () => this.getErrorNodeHAlignForAngular__update())
        )).then(__v => this.getErrorNodeHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorNodeHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorNodeHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorNodeVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getErrorNodeVAlignForAngular__CachedResult: string = undefined;
    public getErrorNodeVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorNodeVAlignForAngular__CachedResult === undefined) {
            this.getErrorNodeVAlignForAngular__CachedResult = null;
            this.getErrorNodeVAlignForAngular__update();
        }
        return this.getErrorNodeVAlignForAngular__CachedResult;
    }

    public getErrorNodeVAlignForAngular__update(): void {
        
        Promise.resolve(this.getErrorNodeVAlignForAngular(
            this.createDomainObserverRegisterFunction('getErrorNodeVAlignForAngular__update' + this.computeHash([]), () => this.getErrorNodeVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorNodeVAlignForAngular__update' + this.computeHash([]), () => this.getErrorNodeVAlignForAngular__update())
        )).then(__v => this.getErrorNodeVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorNodeVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorNodeVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getErrorNodeRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.35rem";
        return val_$;
    }

    private getErrorNodeRowGapForAngular__CachedResult: string = undefined;
    public getErrorNodeRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorNodeRowGapForAngular__CachedResult === undefined) {
            this.getErrorNodeRowGapForAngular__CachedResult = null;
            this.getErrorNodeRowGapForAngular__update();
        }
        return this.getErrorNodeRowGapForAngular__CachedResult;
    }

    public getErrorNodeRowGapForAngular__update(): void {
        
        Promise.resolve(this.getErrorNodeRowGapForAngular(
            this.createDomainObserverRegisterFunction('getErrorNodeRowGapForAngular__update' + this.computeHash([]), () => this.getErrorNodeRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorNodeRowGapForAngular__update' + this.computeHash([]), () => this.getErrorNodeRowGapForAngular__update())
        )).then(__v => this.getErrorNodeRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorNodeRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorNodeRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isError(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    initState() {
        if (!this._stateSetExternally){
        }
    }

    initMachineName() {
        if (!this._machineNameSetExternally){
        }
        this.initState();
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initMachineName();
    }

    public destroy() {
    }
}
FlowNodeTOP["__class"] = "gui.monitoring.FlowNodeTOP";



