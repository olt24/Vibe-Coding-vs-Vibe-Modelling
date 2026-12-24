/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class StateBadgeTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = StateBadgeTOP.nextId++;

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
            let hash: number = StateBadgeTOP.nextHash++;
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


    protected _router: Router;

    /*private*/ _state: string;

    _stateSetExternally: boolean;

    public constructor() {
        if (this._state === undefined) { this._state = null; }
        this._stateSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_state", "gui.common.StateBadge" + this.uniqueIdentifier);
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

    public getStoppedBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getStoppedBadgeValueForAngular__CachedResult: string = undefined;
    public getStoppedBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStoppedBadgeValueForAngular__CachedResult === undefined) {
            this.getStoppedBadgeValueForAngular__CachedResult = null;
            this.getStoppedBadgeValueForAngular__update();
        }
        return this.getStoppedBadgeValueForAngular__CachedResult;
    }

    public getStoppedBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getStoppedBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getStoppedBadgeValueForAngular__update' + this.computeHash([]), () => this.getStoppedBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStoppedBadgeValueForAngular__update' + this.computeHash([]), () => this.getStoppedBadgeValueForAngular__update())
        )).then(__v => this.getStoppedBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStoppedBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStoppedBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getRunningBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getRunningBadgeValueForAngular__CachedResult: string = undefined;
    public getRunningBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningBadgeValueForAngular__CachedResult === undefined) {
            this.getRunningBadgeValueForAngular__CachedResult = null;
            this.getRunningBadgeValueForAngular__update();
        }
        return this.getRunningBadgeValueForAngular__CachedResult;
    }

    public getRunningBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getRunningBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getRunningBadgeValueForAngular__update' + this.computeHash([]), () => this.getRunningBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningBadgeValueForAngular__update' + this.computeHash([]), () => this.getRunningBadgeValueForAngular__update())
        )).then(__v => this.getRunningBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getUninitializedIdleBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getUninitializedIdleBadgeValueForAngular__CachedResult: string = undefined;
    public getUninitializedIdleBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedIdleBadgeValueForAngular__CachedResult === undefined) {
            this.getUninitializedIdleBadgeValueForAngular__CachedResult = null;
            this.getUninitializedIdleBadgeValueForAngular__update();
        }
        return this.getUninitializedIdleBadgeValueForAngular__CachedResult;
    }

    public getUninitializedIdleBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedIdleBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedIdleBadgeValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedIdleBadgeValueForAngular__update' + this.computeHash([]), () => this.getUninitializedIdleBadgeValueForAngular__update())
        )).then(__v => this.getUninitializedIdleBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedIdleBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedIdleBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getInitializedIdleBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getInitializedIdleBadgeValueForAngular__CachedResult: string = undefined;
    public getInitializedIdleBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedIdleBadgeValueForAngular__CachedResult === undefined) {
            this.getInitializedIdleBadgeValueForAngular__CachedResult = null;
            this.getInitializedIdleBadgeValueForAngular__update();
        }
        return this.getInitializedIdleBadgeValueForAngular__CachedResult;
    }

    public getInitializedIdleBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedIdleBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedIdleBadgeValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedIdleBadgeValueForAngular__update' + this.computeHash([]), () => this.getInitializedIdleBadgeValueForAngular__update())
        )).then(__v => this.getInitializedIdleBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedIdleBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedIdleBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getUninitializedActiveBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getUninitializedActiveBadgeValueForAngular__CachedResult: string = undefined;
    public getUninitializedActiveBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUninitializedActiveBadgeValueForAngular__CachedResult === undefined) {
            this.getUninitializedActiveBadgeValueForAngular__CachedResult = null;
            this.getUninitializedActiveBadgeValueForAngular__update();
        }
        return this.getUninitializedActiveBadgeValueForAngular__CachedResult;
    }

    public getUninitializedActiveBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getUninitializedActiveBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getUninitializedActiveBadgeValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUninitializedActiveBadgeValueForAngular__update' + this.computeHash([]), () => this.getUninitializedActiveBadgeValueForAngular__update())
        )).then(__v => this.getUninitializedActiveBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUninitializedActiveBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUninitializedActiveBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getInitializedActiveBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getInitializedActiveBadgeValueForAngular__CachedResult: string = undefined;
    public getInitializedActiveBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getInitializedActiveBadgeValueForAngular__CachedResult === undefined) {
            this.getInitializedActiveBadgeValueForAngular__CachedResult = null;
            this.getInitializedActiveBadgeValueForAngular__update();
        }
        return this.getInitializedActiveBadgeValueForAngular__CachedResult;
    }

    public getInitializedActiveBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getInitializedActiveBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getInitializedActiveBadgeValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getInitializedActiveBadgeValueForAngular__update' + this.computeHash([]), () => this.getInitializedActiveBadgeValueForAngular__update())
        )).then(__v => this.getInitializedActiveBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getInitializedActiveBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getInitializedActiveBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getErrorBadgeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state");
        return val_$;
    }

    private getErrorBadgeValueForAngular__CachedResult: string = undefined;
    public getErrorBadgeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getErrorBadgeValueForAngular__CachedResult === undefined) {
            this.getErrorBadgeValueForAngular__CachedResult = null;
            this.getErrorBadgeValueForAngular__update();
        }
        return this.getErrorBadgeValueForAngular__CachedResult;
    }

    public getErrorBadgeValueForAngular__update(): void {
        
        Promise.resolve(this.getErrorBadgeValueForAngular(
            this.createDomainObserverRegisterFunction('getErrorBadgeValueForAngular__update' + this.computeHash([]), () => this.getErrorBadgeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getErrorBadgeValueForAngular__update' + this.computeHash([]), () => this.getErrorBadgeValueForAngular__update())
        )).then(__v => this.getErrorBadgeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getErrorBadgeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getErrorBadgeValue(__regObsToDomainObj, __regObsToStateVar);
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

    protected allVarsInited: boolean = false;
    public init() {
        this.initState();
    }

    public destroy() {
    }
}
StateBadgeTOP["__class"] = "gui.common.StateBadgeTOP";



