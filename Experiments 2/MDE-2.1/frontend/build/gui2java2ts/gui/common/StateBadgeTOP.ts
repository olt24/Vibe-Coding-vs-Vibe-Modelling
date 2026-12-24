/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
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

    /*private*/ _machine: MonitoringMachine;

    _machineSetExternally: boolean;

    public gui_common_StateBadge_machine_RoutingId: number;

    public constructor() {
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this.gui_common_StateBadge_machine_RoutingId === undefined) { this.gui_common_StateBadge_machine_RoutingId = null; }
    }

    public getMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return this._machine;
    }

    private getMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineForAngular__CachedResult === undefined) {
            this.getMachineForAngular__CachedResult = null;
            this.getMachineForAngular__update();
        }
        return this.getMachineForAngular__CachedResult;
    }

    public getMachineForAngular__update(): void {
        
        Promise.resolve(this.getMachineForAngular(
            this.createDomainObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update())
        )).then(__v => this.getMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
    }

    public notifyMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.common.StateBadge" + this.uniqueIdentifier);
        this.getMachineForAngular__update();
    }

    public setMachine(val: MonitoringMachine) {
        this._machineSetExternally = true;
        this._machine = val;
        this.notifyMachineObservers();
    }

    setMachineInternal(val: MonitoringMachine) {
        this._machine = val;
    }

    public showsStopped(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeStoppedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "STOPPED";
        return val_$;
    }

    private getBadgeStoppedValueForAngular__CachedResult: string = undefined;
    public getBadgeStoppedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeStoppedValueForAngular__CachedResult === undefined) {
            this.getBadgeStoppedValueForAngular__CachedResult = null;
            this.getBadgeStoppedValueForAngular__update();
        }
        return this.getBadgeStoppedValueForAngular__CachedResult;
    }

    public getBadgeStoppedValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeStoppedValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeStoppedValueForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeStoppedValueForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedValueForAngular__update())
        )).then(__v => this.getBadgeStoppedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeStoppedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeStoppedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeStoppedWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeStoppedWidthForAngular__CachedResult: string = undefined;
    public getBadgeStoppedWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeStoppedWidthForAngular__CachedResult === undefined) {
            this.getBadgeStoppedWidthForAngular__CachedResult = null;
            this.getBadgeStoppedWidthForAngular__update();
        }
        return this.getBadgeStoppedWidthForAngular__CachedResult;
    }

    public getBadgeStoppedWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeStoppedWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeStoppedWidthForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeStoppedWidthForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedWidthForAngular__update())
        )).then(__v => this.getBadgeStoppedWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeStoppedWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeStoppedWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeStoppedHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeStoppedHeightForAngular__CachedResult: string = undefined;
    public getBadgeStoppedHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeStoppedHeightForAngular__CachedResult === undefined) {
            this.getBadgeStoppedHeightForAngular__CachedResult = null;
            this.getBadgeStoppedHeightForAngular__update();
        }
        return this.getBadgeStoppedHeightForAngular__CachedResult;
    }

    public getBadgeStoppedHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeStoppedHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeStoppedHeightForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeStoppedHeightForAngular__update' + this.computeHash([]), () => this.getBadgeStoppedHeightForAngular__update())
        )).then(__v => this.getBadgeStoppedHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeStoppedHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeStoppedHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsStopped(__regObsToDomainObj, __regObsToStateVar);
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

    public showsRunning(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeRunningValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "RUNNING";
        return val_$;
    }

    private getBadgeRunningValueForAngular__CachedResult: string = undefined;
    public getBadgeRunningValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeRunningValueForAngular__CachedResult === undefined) {
            this.getBadgeRunningValueForAngular__CachedResult = null;
            this.getBadgeRunningValueForAngular__update();
        }
        return this.getBadgeRunningValueForAngular__CachedResult;
    }

    public getBadgeRunningValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeRunningValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeRunningValueForAngular__update' + this.computeHash([]), () => this.getBadgeRunningValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeRunningValueForAngular__update' + this.computeHash([]), () => this.getBadgeRunningValueForAngular__update())
        )).then(__v => this.getBadgeRunningValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeRunningValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeRunningValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeRunningWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeRunningWidthForAngular__CachedResult: string = undefined;
    public getBadgeRunningWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeRunningWidthForAngular__CachedResult === undefined) {
            this.getBadgeRunningWidthForAngular__CachedResult = null;
            this.getBadgeRunningWidthForAngular__update();
        }
        return this.getBadgeRunningWidthForAngular__CachedResult;
    }

    public getBadgeRunningWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeRunningWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeRunningWidthForAngular__update' + this.computeHash([]), () => this.getBadgeRunningWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeRunningWidthForAngular__update' + this.computeHash([]), () => this.getBadgeRunningWidthForAngular__update())
        )).then(__v => this.getBadgeRunningWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeRunningWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeRunningWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeRunningHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeRunningHeightForAngular__CachedResult: string = undefined;
    public getBadgeRunningHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeRunningHeightForAngular__CachedResult === undefined) {
            this.getBadgeRunningHeightForAngular__CachedResult = null;
            this.getBadgeRunningHeightForAngular__update();
        }
        return this.getBadgeRunningHeightForAngular__CachedResult;
    }

    public getBadgeRunningHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeRunningHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeRunningHeightForAngular__update' + this.computeHash([]), () => this.getBadgeRunningHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeRunningHeightForAngular__update' + this.computeHash([]), () => this.getBadgeRunningHeightForAngular__update())
        )).then(__v => this.getBadgeRunningHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeRunningHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeRunningHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsRunning(__regObsToDomainObj, __regObsToStateVar);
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

    public showsUninitializedIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeUninitializedIdleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "UNINITIALIZED_IDLE";
        return val_$;
    }

    private getBadgeUninitializedIdleValueForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedIdleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedIdleValueForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedIdleValueForAngular__CachedResult = null;
            this.getBadgeUninitializedIdleValueForAngular__update();
        }
        return this.getBadgeUninitializedIdleValueForAngular__CachedResult;
    }

    public getBadgeUninitializedIdleValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedIdleValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleValueForAngular__update())
        )).then(__v => this.getBadgeUninitializedIdleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedIdleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedIdleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeUninitializedIdleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeUninitializedIdleWidthForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedIdleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedIdleWidthForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedIdleWidthForAngular__CachedResult = null;
            this.getBadgeUninitializedIdleWidthForAngular__update();
        }
        return this.getBadgeUninitializedIdleWidthForAngular__CachedResult;
    }

    public getBadgeUninitializedIdleWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedIdleWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleWidthForAngular__update())
        )).then(__v => this.getBadgeUninitializedIdleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedIdleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedIdleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeUninitializedIdleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeUninitializedIdleHeightForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedIdleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedIdleHeightForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedIdleHeightForAngular__CachedResult = null;
            this.getBadgeUninitializedIdleHeightForAngular__update();
        }
        return this.getBadgeUninitializedIdleHeightForAngular__CachedResult;
    }

    public getBadgeUninitializedIdleHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedIdleHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedIdleHeightForAngular__update())
        )).then(__v => this.getBadgeUninitializedIdleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedIdleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedIdleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsUninitializedIdle(__regObsToDomainObj, __regObsToStateVar);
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

    public showsInitializedIdle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeInitializedIdleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "INITIALIZED_IDLE";
        return val_$;
    }

    private getBadgeInitializedIdleValueForAngular__CachedResult: string = undefined;
    public getBadgeInitializedIdleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedIdleValueForAngular__CachedResult === undefined) {
            this.getBadgeInitializedIdleValueForAngular__CachedResult = null;
            this.getBadgeInitializedIdleValueForAngular__update();
        }
        return this.getBadgeInitializedIdleValueForAngular__CachedResult;
    }

    public getBadgeInitializedIdleValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedIdleValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedIdleValueForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleValueForAngular__update())
        )).then(__v => this.getBadgeInitializedIdleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedIdleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedIdleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeInitializedIdleWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeInitializedIdleWidthForAngular__CachedResult: string = undefined;
    public getBadgeInitializedIdleWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedIdleWidthForAngular__CachedResult === undefined) {
            this.getBadgeInitializedIdleWidthForAngular__CachedResult = null;
            this.getBadgeInitializedIdleWidthForAngular__update();
        }
        return this.getBadgeInitializedIdleWidthForAngular__CachedResult;
    }

    public getBadgeInitializedIdleWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedIdleWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedIdleWidthForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleWidthForAngular__update())
        )).then(__v => this.getBadgeInitializedIdleWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedIdleWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedIdleWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeInitializedIdleHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeInitializedIdleHeightForAngular__CachedResult: string = undefined;
    public getBadgeInitializedIdleHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedIdleHeightForAngular__CachedResult === undefined) {
            this.getBadgeInitializedIdleHeightForAngular__CachedResult = null;
            this.getBadgeInitializedIdleHeightForAngular__update();
        }
        return this.getBadgeInitializedIdleHeightForAngular__CachedResult;
    }

    public getBadgeInitializedIdleHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedIdleHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedIdleHeightForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedIdleHeightForAngular__update())
        )).then(__v => this.getBadgeInitializedIdleHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedIdleHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedIdleHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsInitializedIdle(__regObsToDomainObj, __regObsToStateVar);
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

    public showsUninitializedActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeUninitializedActiveValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "UNINITIALIZED_ACTIVE";
        return val_$;
    }

    private getBadgeUninitializedActiveValueForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedActiveValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedActiveValueForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedActiveValueForAngular__CachedResult = null;
            this.getBadgeUninitializedActiveValueForAngular__update();
        }
        return this.getBadgeUninitializedActiveValueForAngular__CachedResult;
    }

    public getBadgeUninitializedActiveValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedActiveValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveValueForAngular__update())
        )).then(__v => this.getBadgeUninitializedActiveValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedActiveValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedActiveValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeUninitializedActiveWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeUninitializedActiveWidthForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedActiveWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedActiveWidthForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedActiveWidthForAngular__CachedResult = null;
            this.getBadgeUninitializedActiveWidthForAngular__update();
        }
        return this.getBadgeUninitializedActiveWidthForAngular__CachedResult;
    }

    public getBadgeUninitializedActiveWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedActiveWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveWidthForAngular__update())
        )).then(__v => this.getBadgeUninitializedActiveWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedActiveWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedActiveWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeUninitializedActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeUninitializedActiveHeightForAngular__CachedResult: string = undefined;
    public getBadgeUninitializedActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeUninitializedActiveHeightForAngular__CachedResult === undefined) {
            this.getBadgeUninitializedActiveHeightForAngular__CachedResult = null;
            this.getBadgeUninitializedActiveHeightForAngular__update();
        }
        return this.getBadgeUninitializedActiveHeightForAngular__CachedResult;
    }

    public getBadgeUninitializedActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeUninitializedActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeUninitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeUninitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getBadgeUninitializedActiveHeightForAngular__update())
        )).then(__v => this.getBadgeUninitializedActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeUninitializedActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeUninitializedActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsUninitializedActive(__regObsToDomainObj, __regObsToStateVar);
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

    public showsInitializedActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeInitializedActiveValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "INITIALIZED_ACTIVE";
        return val_$;
    }

    private getBadgeInitializedActiveValueForAngular__CachedResult: string = undefined;
    public getBadgeInitializedActiveValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedActiveValueForAngular__CachedResult === undefined) {
            this.getBadgeInitializedActiveValueForAngular__CachedResult = null;
            this.getBadgeInitializedActiveValueForAngular__update();
        }
        return this.getBadgeInitializedActiveValueForAngular__CachedResult;
    }

    public getBadgeInitializedActiveValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedActiveValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedActiveValueForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveValueForAngular__update())
        )).then(__v => this.getBadgeInitializedActiveValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedActiveValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedActiveValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeInitializedActiveWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeInitializedActiveWidthForAngular__CachedResult: string = undefined;
    public getBadgeInitializedActiveWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedActiveWidthForAngular__CachedResult === undefined) {
            this.getBadgeInitializedActiveWidthForAngular__CachedResult = null;
            this.getBadgeInitializedActiveWidthForAngular__update();
        }
        return this.getBadgeInitializedActiveWidthForAngular__CachedResult;
    }

    public getBadgeInitializedActiveWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedActiveWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedActiveWidthForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveWidthForAngular__update())
        )).then(__v => this.getBadgeInitializedActiveWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedActiveWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedActiveWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeInitializedActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeInitializedActiveHeightForAngular__CachedResult: string = undefined;
    public getBadgeInitializedActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeInitializedActiveHeightForAngular__CachedResult === undefined) {
            this.getBadgeInitializedActiveHeightForAngular__CachedResult = null;
            this.getBadgeInitializedActiveHeightForAngular__update();
        }
        return this.getBadgeInitializedActiveHeightForAngular__CachedResult;
    }

    public getBadgeInitializedActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeInitializedActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeInitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeInitializedActiveHeightForAngular__update' + this.computeHash([]), () => this.getBadgeInitializedActiveHeightForAngular__update())
        )).then(__v => this.getBadgeInitializedActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeInitializedActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeInitializedActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsInitializedActive(__regObsToDomainObj, __regObsToStateVar);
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

    public showsError(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getBadgeErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ERROR";
        return val_$;
    }

    private getBadgeErrorValueForAngular__CachedResult: string = undefined;
    public getBadgeErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeErrorValueForAngular__CachedResult === undefined) {
            this.getBadgeErrorValueForAngular__CachedResult = null;
            this.getBadgeErrorValueForAngular__update();
        }
        return this.getBadgeErrorValueForAngular__CachedResult;
    }

    public getBadgeErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getBadgeErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getBadgeErrorValueForAngular__update' + this.computeHash([]), () => this.getBadgeErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeErrorValueForAngular__update' + this.computeHash([]), () => this.getBadgeErrorValueForAngular__update())
        )).then(__v => this.getBadgeErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeErrorWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBadgeErrorWidthForAngular__CachedResult: string = undefined;
    public getBadgeErrorWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeErrorWidthForAngular__CachedResult === undefined) {
            this.getBadgeErrorWidthForAngular__CachedResult = null;
            this.getBadgeErrorWidthForAngular__update();
        }
        return this.getBadgeErrorWidthForAngular__CachedResult;
    }

    public getBadgeErrorWidthForAngular__update(): void {
        
        Promise.resolve(this.getBadgeErrorWidthForAngular(
            this.createDomainObserverRegisterFunction('getBadgeErrorWidthForAngular__update' + this.computeHash([]), () => this.getBadgeErrorWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeErrorWidthForAngular__update' + this.computeHash([]), () => this.getBadgeErrorWidthForAngular__update())
        )).then(__v => this.getBadgeErrorWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeErrorWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeErrorWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBadgeErrorHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBadgeErrorHeightForAngular__CachedResult: string = undefined;
    public getBadgeErrorHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBadgeErrorHeightForAngular__CachedResult === undefined) {
            this.getBadgeErrorHeightForAngular__CachedResult = null;
            this.getBadgeErrorHeightForAngular__update();
        }
        return this.getBadgeErrorHeightForAngular__CachedResult;
    }

    public getBadgeErrorHeightForAngular__update(): void {
        
        Promise.resolve(this.getBadgeErrorHeightForAngular(
            this.createDomainObserverRegisterFunction('getBadgeErrorHeightForAngular__update' + this.computeHash([]), () => this.getBadgeErrorHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBadgeErrorHeightForAngular__update' + this.computeHash([]), () => this.getBadgeErrorHeightForAngular__update())
        )).then(__v => this.getBadgeErrorHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBadgeErrorHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBadgeErrorHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard6Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.showsError(__regObsToDomainObj, __regObsToStateVar);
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

    async initMachine() {
        if (!this._machineSetExternally){
            if (this.gui_common_StateBadge_machine_RoutingId != null){
                this.setMachineInternal((await DtpsManager.getMonitoringMachineSure(this.gui_common_StateBadge_machine_RoutingId)));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
StateBadgeTOP["__class"] = "gui.common.StateBadgeTOP";



