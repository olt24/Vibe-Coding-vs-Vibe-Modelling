/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { MachineState } from 'dtps/MachineState';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export class StateBadge {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = StateBadge.nextId++;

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
            let hash: number = StateBadge.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.StateBadge" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.StateBadge" + this.uniqueIdentifier);
        }
    }

    public ngOnDestroy(): void {
        ComponentObserverManager.removeObservers("gui.common.StateBadge" + this.uniqueIdentifier);
    }


    protected _router: Router;

    /*private*/ _state: MachineState;

    _stateSetExternally: boolean;

    public constructor() {
        if (this._state === undefined) { this._state = null; }
        this._stateSetExternally = false;
    }

    public getState(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return this._state;
    }

    private getStateForAngular__CachedResult: MachineState = undefined;
    public getStateForAngular__ChangeDetection(): MachineState {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
    }

    public notifyStateObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_state", "gui.common.StateBadge" + this.uniqueIdentifier);
        this.getStateForAngular__update();
    }

    public setState(val: MachineState) {
        this._stateSetExternally = true;
        this._state = val;
        this.notifyStateObservers();
    }

    setStateInternal(val: MachineState) {
        this._state = val;
    }

    public getStateStoppedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "STOPPED";
        return val_$;
    }

    private getStateStoppedValueForAngular__CachedResult: string = undefined;
    public getStateStoppedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateStoppedValueForAngular__CachedResult === undefined) {
            this.getStateStoppedValueForAngular__CachedResult = null;
            this.getStateStoppedValueForAngular__update();
        }
        return this.getStateStoppedValueForAngular__CachedResult;
    }

    public getStateStoppedValueForAngular__update(): void {
        
        Promise.resolve(this.getStateStoppedValueForAngular(
            this.createDomainObserverRegisterFunction('getStateStoppedValueForAngular__update' + this.computeHash([]), () => this.getStateStoppedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateStoppedValueForAngular__update' + this.computeHash([]), () => this.getStateStoppedValueForAngular__update())
        )).then(__v => this.getStateStoppedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateStoppedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateStoppedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateStoppedWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateStoppedWidthForAngular__CachedResult: string = undefined;
    public getStateStoppedWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateStoppedWidthForAngular__CachedResult === undefined) {
            this.getStateStoppedWidthForAngular__CachedResult = null;
            this.getStateStoppedWidthForAngular__update();
        }
        return this.getStateStoppedWidthForAngular__CachedResult;
    }

    public getStateStoppedWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateStoppedWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateStoppedWidthForAngular__update' + this.computeHash([]), () => this.getStateStoppedWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateStoppedWidthForAngular__update' + this.computeHash([]), () => this.getStateStoppedWidthForAngular__update())
        )).then(__v => this.getStateStoppedWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateStoppedWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateStoppedWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateStoppedHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateStoppedHeightForAngular__CachedResult: string = undefined;
    public getStateStoppedHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateStoppedHeightForAngular__CachedResult === undefined) {
            this.getStateStoppedHeightForAngular__CachedResult = null;
            this.getStateStoppedHeightForAngular__update();
        }
        return this.getStateStoppedHeightForAngular__CachedResult;
    }

    public getStateStoppedHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateStoppedHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateStoppedHeightForAngular__update' + this.computeHash([]), () => this.getStateStoppedHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateStoppedHeightForAngular__update' + this.computeHash([]), () => this.getStateStoppedHeightForAngular__update())
        )).then(__v => this.getStateStoppedHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateStoppedHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateStoppedHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.STOPPED;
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

    public getStateRunningValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "RUNNING";
        return val_$;
    }

    private getStateRunningValueForAngular__CachedResult: string = undefined;
    public getStateRunningValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRunningValueForAngular__CachedResult === undefined) {
            this.getStateRunningValueForAngular__CachedResult = null;
            this.getStateRunningValueForAngular__update();
        }
        return this.getStateRunningValueForAngular__CachedResult;
    }

    public getStateRunningValueForAngular__update(): void {
        
        Promise.resolve(this.getStateRunningValueForAngular(
            this.createDomainObserverRegisterFunction('getStateRunningValueForAngular__update' + this.computeHash([]), () => this.getStateRunningValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRunningValueForAngular__update' + this.computeHash([]), () => this.getStateRunningValueForAngular__update())
        )).then(__v => this.getStateRunningValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRunningValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRunningValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRunningWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateRunningWidthForAngular__CachedResult: string = undefined;
    public getStateRunningWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRunningWidthForAngular__CachedResult === undefined) {
            this.getStateRunningWidthForAngular__CachedResult = null;
            this.getStateRunningWidthForAngular__update();
        }
        return this.getStateRunningWidthForAngular__CachedResult;
    }

    public getStateRunningWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateRunningWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateRunningWidthForAngular__update' + this.computeHash([]), () => this.getStateRunningWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRunningWidthForAngular__update' + this.computeHash([]), () => this.getStateRunningWidthForAngular__update())
        )).then(__v => this.getStateRunningWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRunningWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRunningWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateRunningHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateRunningHeightForAngular__CachedResult: string = undefined;
    public getStateRunningHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateRunningHeightForAngular__CachedResult === undefined) {
            this.getStateRunningHeightForAngular__CachedResult = null;
            this.getStateRunningHeightForAngular__update();
        }
        return this.getStateRunningHeightForAngular__CachedResult;
    }

    public getStateRunningHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateRunningHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateRunningHeightForAngular__update' + this.computeHash([]), () => this.getStateRunningHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateRunningHeightForAngular__update' + this.computeHash([]), () => this.getStateRunningHeightForAngular__update())
        )).then(__v => this.getStateRunningHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateRunningHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateRunningHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.RUNNING;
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

    public getStateUninitializedIdleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "UNINITIALIZED_IDLE";
        return val_$;
    }

    private getStateUninitializedIdleValueForAngular__CachedResult: string = undefined;
    public getStateUninitializedIdleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedIdleValueForAngular__CachedResult === undefined) {
            this.getStateUninitializedIdleValueForAngular__CachedResult = null;
            this.getStateUninitializedIdleValueForAngular__update();
        }
        return this.getStateUninitializedIdleValueForAngular__CachedResult;
    }

    public getStateUninitializedIdleValueForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedIdleValueForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleValueForAngular__update())
        )).then(__v => this.getStateUninitializedIdleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedIdleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedIdleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateUninitializedIdleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateUninitializedIdleWidthForAngular__CachedResult: string = undefined;
    public getStateUninitializedIdleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedIdleWidthForAngular__CachedResult === undefined) {
            this.getStateUninitializedIdleWidthForAngular__CachedResult = null;
            this.getStateUninitializedIdleWidthForAngular__update();
        }
        return this.getStateUninitializedIdleWidthForAngular__CachedResult;
    }

    public getStateUninitializedIdleWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedIdleWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleWidthForAngular__update())
        )).then(__v => this.getStateUninitializedIdleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedIdleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedIdleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateUninitializedIdleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateUninitializedIdleHeightForAngular__CachedResult: string = undefined;
    public getStateUninitializedIdleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedIdleHeightForAngular__CachedResult === undefined) {
            this.getStateUninitializedIdleHeightForAngular__CachedResult = null;
            this.getStateUninitializedIdleHeightForAngular__update();
        }
        return this.getStateUninitializedIdleHeightForAngular__CachedResult;
    }

    public getStateUninitializedIdleHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedIdleHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getStateUninitializedIdleHeightForAngular__update())
        )).then(__v => this.getStateUninitializedIdleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedIdleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedIdleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.UNINITIALIZED_IDLE;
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

    public getStateInitializedIdleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "INITIALIZED_IDLE";
        return val_$;
    }

    private getStateInitializedIdleValueForAngular__CachedResult: string = undefined;
    public getStateInitializedIdleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedIdleValueForAngular__CachedResult === undefined) {
            this.getStateInitializedIdleValueForAngular__CachedResult = null;
            this.getStateInitializedIdleValueForAngular__update();
        }
        return this.getStateInitializedIdleValueForAngular__CachedResult;
    }

    public getStateInitializedIdleValueForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedIdleValueForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleValueForAngular__update())
        )).then(__v => this.getStateInitializedIdleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedIdleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedIdleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateInitializedIdleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateInitializedIdleWidthForAngular__CachedResult: string = undefined;
    public getStateInitializedIdleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedIdleWidthForAngular__CachedResult === undefined) {
            this.getStateInitializedIdleWidthForAngular__CachedResult = null;
            this.getStateInitializedIdleWidthForAngular__update();
        }
        return this.getStateInitializedIdleWidthForAngular__CachedResult;
    }

    public getStateInitializedIdleWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedIdleWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleWidthForAngular__update())
        )).then(__v => this.getStateInitializedIdleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedIdleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedIdleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateInitializedIdleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateInitializedIdleHeightForAngular__CachedResult: string = undefined;
    public getStateInitializedIdleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedIdleHeightForAngular__CachedResult === undefined) {
            this.getStateInitializedIdleHeightForAngular__CachedResult = null;
            this.getStateInitializedIdleHeightForAngular__update();
        }
        return this.getStateInitializedIdleHeightForAngular__CachedResult;
    }

    public getStateInitializedIdleHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedIdleHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getStateInitializedIdleHeightForAngular__update())
        )).then(__v => this.getStateInitializedIdleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedIdleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedIdleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.INITIALIZED_IDLE;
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

    public getStateUninitializedActiveValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "UNINITIALIZED_ACTIVE";
        return val_$;
    }

    private getStateUninitializedActiveValueForAngular__CachedResult: string = undefined;
    public getStateUninitializedActiveValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedActiveValueForAngular__CachedResult === undefined) {
            this.getStateUninitializedActiveValueForAngular__CachedResult = null;
            this.getStateUninitializedActiveValueForAngular__update();
        }
        return this.getStateUninitializedActiveValueForAngular__CachedResult;
    }

    public getStateUninitializedActiveValueForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedActiveValueForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveValueForAngular__update())
        )).then(__v => this.getStateUninitializedActiveValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedActiveValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedActiveValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateUninitializedActiveWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateUninitializedActiveWidthForAngular__CachedResult: string = undefined;
    public getStateUninitializedActiveWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedActiveWidthForAngular__CachedResult === undefined) {
            this.getStateUninitializedActiveWidthForAngular__CachedResult = null;
            this.getStateUninitializedActiveWidthForAngular__update();
        }
        return this.getStateUninitializedActiveWidthForAngular__CachedResult;
    }

    public getStateUninitializedActiveWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedActiveWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveWidthForAngular__update())
        )).then(__v => this.getStateUninitializedActiveWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedActiveWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedActiveWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateUninitializedActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateUninitializedActiveHeightForAngular__CachedResult: string = undefined;
    public getStateUninitializedActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateUninitializedActiveHeightForAngular__CachedResult === undefined) {
            this.getStateUninitializedActiveHeightForAngular__CachedResult = null;
            this.getStateUninitializedActiveHeightForAngular__update();
        }
        return this.getStateUninitializedActiveHeightForAngular__CachedResult;
    }

    public getStateUninitializedActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateUninitializedActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateUninitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateUninitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getStateUninitializedActiveHeightForAngular__update())
        )).then(__v => this.getStateUninitializedActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateUninitializedActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateUninitializedActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.UNINITIALIZED_ACTIVE;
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

    public getStateInitializedActiveValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "INITIALIZED_ACTIVE";
        return val_$;
    }

    private getStateInitializedActiveValueForAngular__CachedResult: string = undefined;
    public getStateInitializedActiveValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedActiveValueForAngular__CachedResult === undefined) {
            this.getStateInitializedActiveValueForAngular__CachedResult = null;
            this.getStateInitializedActiveValueForAngular__update();
        }
        return this.getStateInitializedActiveValueForAngular__CachedResult;
    }

    public getStateInitializedActiveValueForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedActiveValueForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveValueForAngular__update())
        )).then(__v => this.getStateInitializedActiveValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedActiveValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedActiveValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateInitializedActiveWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateInitializedActiveWidthForAngular__CachedResult: string = undefined;
    public getStateInitializedActiveWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedActiveWidthForAngular__CachedResult === undefined) {
            this.getStateInitializedActiveWidthForAngular__CachedResult = null;
            this.getStateInitializedActiveWidthForAngular__update();
        }
        return this.getStateInitializedActiveWidthForAngular__CachedResult;
    }

    public getStateInitializedActiveWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedActiveWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveWidthForAngular__update())
        )).then(__v => this.getStateInitializedActiveWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedActiveWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedActiveWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateInitializedActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateInitializedActiveHeightForAngular__CachedResult: string = undefined;
    public getStateInitializedActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateInitializedActiveHeightForAngular__CachedResult === undefined) {
            this.getStateInitializedActiveHeightForAngular__CachedResult = null;
            this.getStateInitializedActiveHeightForAngular__update();
        }
        return this.getStateInitializedActiveHeightForAngular__CachedResult;
    }

    public getStateInitializedActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateInitializedActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateInitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateInitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getStateInitializedActiveHeightForAngular__update())
        )).then(__v => this.getStateInitializedActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateInitializedActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateInitializedActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.INITIALIZED_ACTIVE;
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

    public getStateErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ERROR";
        return val_$;
    }

    private getStateErrorValueForAngular__CachedResult: string = undefined;
    public getStateErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateErrorValueForAngular__CachedResult === undefined) {
            this.getStateErrorValueForAngular__CachedResult = null;
            this.getStateErrorValueForAngular__update();
        }
        return this.getStateErrorValueForAngular__CachedResult;
    }

    public getStateErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getStateErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getStateErrorValueForAngular__update' + this.computeHash([]), () => this.getStateErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateErrorValueForAngular__update' + this.computeHash([]), () => this.getStateErrorValueForAngular__update())
        )).then(__v => this.getStateErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateErrorWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateErrorWidthForAngular__CachedResult: string = undefined;
    public getStateErrorWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateErrorWidthForAngular__CachedResult === undefined) {
            this.getStateErrorWidthForAngular__CachedResult = null;
            this.getStateErrorWidthForAngular__update();
        }
        return this.getStateErrorWidthForAngular__CachedResult;
    }

    public getStateErrorWidthForAngular__update(): void {
        
        Promise.resolve(this.getStateErrorWidthForAngular(
            this.createDomainObserverRegisterFunction('getStateErrorWidthForAngular__update' + this.computeHash([]), () => this.getStateErrorWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateErrorWidthForAngular__update' + this.computeHash([]), () => this.getStateErrorWidthForAngular__update())
        )).then(__v => this.getStateErrorWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateErrorWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateErrorWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStateErrorHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStateErrorHeightForAngular__CachedResult: string = undefined;
    public getStateErrorHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateErrorHeightForAngular__CachedResult === undefined) {
            this.getStateErrorHeightForAngular__CachedResult = null;
            this.getStateErrorHeightForAngular__update();
        }
        return this.getStateErrorHeightForAngular__CachedResult;
    }

    public getStateErrorHeightForAngular__update(): void {
        
        Promise.resolve(this.getStateErrorHeightForAngular(
            this.createDomainObserverRegisterFunction('getStateErrorHeightForAngular__update' + this.computeHash([]), () => this.getStateErrorHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStateErrorHeightForAngular__update' + this.computeHash([]), () => this.getStateErrorHeightForAngular__update())
        )).then(__v => this.getStateErrorHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStateErrorHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStateErrorHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state") === MachineState.ERROR;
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

    public getBadgeWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeWidthForAngular__CachedResult: string = undefined;
    public getBadgeWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeWidthForAngular__CachedResult === undefined) {
            this.getBadgeWidthForAngular__CachedResult = null;
            this.getBadgeWidthForAngular__update();
        }
        return this.getBadgeWidthForAngular__CachedResult;
    }

    public getBadgeWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeWidthForAngular__update' + this.computeHash([]), () => this.getBadgeWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeWidthForAngular__update' + this.computeHash([]), () => this.getBadgeWidthForAngular__update())
        )).then(__v => this.getBadgeWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeHeightForAngular__CachedResult: string = undefined;
    public getBadgeHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeHeightForAngular__CachedResult === undefined) {
            this.getBadgeHeightForAngular__CachedResult = null;
            this.getBadgeHeightForAngular__update();
        }
        return this.getBadgeHeightForAngular__CachedResult;
    }

    public getBadgeHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeHeightForAngular__update' + this.computeHash([]), () => this.getBadgeHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeHeightForAngular__update' + this.computeHash([]), () => this.getBadgeHeightForAngular__update())
        )).then(__v => this.getBadgeHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initState() {
        if (!this._stateSetExternally){
        }
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initState();
    }

    public destroy() {
    }
}
StateBadge["__class"] = "gui.common.StateBadge";



