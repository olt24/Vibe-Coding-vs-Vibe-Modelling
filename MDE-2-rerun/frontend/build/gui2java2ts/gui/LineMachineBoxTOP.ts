/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { MachineState } from 'ftdt/MachineState';
import { SimPackage } from 'ftdt/SimPackage';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class LineMachineBoxTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = LineMachineBoxTOP.nextId++;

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
            let hash: number = LineMachineBoxTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.LineMachineBox" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.LineMachineBox" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machineName: string;

    _machineNameSetExternally: boolean;

    /*private*/ _state: MachineState;

    _stateSetExternally: boolean;

    /*private*/ _packages: Array<SimPackage>;

    _packagesSetExternally: boolean;

    public constructor() {
        if (this._machineName === undefined) { this._machineName = null; }
        this._machineNameSetExternally = false;
        if (this._state === undefined) { this._state = null; }
        this._stateSetExternally = false;
        if (this._packages === undefined) { this._packages = null; }
        this._packagesSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_machineName", "gui.LineMachineBox" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_state", "gui.LineMachineBox" + this.uniqueIdentifier);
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

    public getPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._packages;
    }

    private getPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesForAngular__CachedResult === undefined) {
            this.getPackagesForAngular__CachedResult = null;
            this.getPackagesForAngular__update();
        }
        return this.getPackagesForAngular__CachedResult;
    }

    public getPackagesForAngular__update(): void {
        
        Promise.resolve(this.getPackagesForAngular(
            this.createDomainObserverRegisterFunction('getPackagesForAngular__update' + this.computeHash([]), () => this.getPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesForAngular__update' + this.computeHash([]), () => this.getPackagesForAngular__update())
        )).then(__v => this.getPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))));
    }

    public notifyPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_packages", "gui.LineMachineBox" + this.uniqueIdentifier);
        this.getPackagesForAngular__update();
    }

    public setPackages(val: Array<SimPackage>) {
        this._packagesSetExternally = true;
        this._packages = val;
        this.notifyPackagesObservers();
    }

    setPackagesInternal(val: Array<SimPackage>) {
        this._packages = val;
    }

    public isIdle(val_$_$0: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getIdleNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getIdleNameValueForAngular__CachedResult: string = undefined;
    public getIdleNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleNameValueForAngular__CachedResult === undefined) {
            this.getIdleNameValueForAngular__CachedResult = null;
            this.getIdleNameValueForAngular__update();
        }
        return this.getIdleNameValueForAngular__CachedResult;
    }

    public getIdleNameValueForAngular__update(): void {
        
        Promise.resolve(this.getIdleNameValueForAngular(
            this.createDomainObserverRegisterFunction('getIdleNameValueForAngular__update' + this.computeHash([]), () => this.getIdleNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleNameValueForAngular__update' + this.computeHash([]), () => this.getIdleNameValueForAngular__update())
        )).then(__v => this.getIdleNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIdleNameWidthForAngular__CachedResult: string = undefined;
    public getIdleNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleNameWidthForAngular__CachedResult === undefined) {
            this.getIdleNameWidthForAngular__CachedResult = null;
            this.getIdleNameWidthForAngular__update();
        }
        return this.getIdleNameWidthForAngular__CachedResult;
    }

    public getIdleNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getIdleNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getIdleNameWidthForAngular__update' + this.computeHash([]), () => this.getIdleNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleNameWidthForAngular__update' + this.computeHash([]), () => this.getIdleNameWidthForAngular__update())
        )).then(__v => this.getIdleNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "IDLE";
        return val_$;
    }

    private getIdleStateValueForAngular__CachedResult: string = undefined;
    public getIdleStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleStateValueForAngular__CachedResult === undefined) {
            this.getIdleStateValueForAngular__CachedResult = null;
            this.getIdleStateValueForAngular__update();
        }
        return this.getIdleStateValueForAngular__CachedResult;
    }

    public getIdleStateValueForAngular__update(): void {
        
        Promise.resolve(this.getIdleStateValueForAngular(
            this.createDomainObserverRegisterFunction('getIdleStateValueForAngular__update' + this.computeHash([]), () => this.getIdleStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleStateValueForAngular__update' + this.computeHash([]), () => this.getIdleStateValueForAngular__update())
        )).then(__v => this.getIdleStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleStateWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIdleStateWidthForAngular__CachedResult: string = undefined;
    public getIdleStateWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleStateWidthForAngular__CachedResult === undefined) {
            this.getIdleStateWidthForAngular__CachedResult = null;
            this.getIdleStateWidthForAngular__update();
        }
        return this.getIdleStateWidthForAngular__CachedResult;
    }

    public getIdleStateWidthForAngular__update(): void {
        
        Promise.resolve(this.getIdleStateWidthForAngular(
            this.createDomainObserverRegisterFunction('getIdleStateWidthForAngular__update' + this.computeHash([]), () => this.getIdleStateWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleStateWidthForAngular__update' + this.computeHash([]), () => this.getIdleStateWidthForAngular__update())
        )).then(__v => this.getIdleStateWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleStateWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleStateWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getIdleBoxHeightForAngular__CachedResult: string = undefined;
    public getIdleBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleBoxHeightForAngular__CachedResult === undefined) {
            this.getIdleBoxHeightForAngular__CachedResult = null;
            this.getIdleBoxHeightForAngular__update();
        }
        return this.getIdleBoxHeightForAngular__CachedResult;
    }

    public getIdleBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getIdleBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getIdleBoxHeightForAngular__update' + this.computeHash([]), () => this.getIdleBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleBoxHeightForAngular__update' + this.computeHash([]), () => this.getIdleBoxHeightForAngular__update())
        )).then(__v => this.getIdleBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdleBoxHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getIdleBoxHAlignForAngular__CachedResult: string = undefined;
    public getIdleBoxHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleBoxHAlignForAngular__CachedResult === undefined) {
            this.getIdleBoxHAlignForAngular__CachedResult = null;
            this.getIdleBoxHAlignForAngular__update();
        }
        return this.getIdleBoxHAlignForAngular__CachedResult;
    }

    public getIdleBoxHAlignForAngular__update(): void {
        
        Promise.resolve(this.getIdleBoxHAlignForAngular(
            this.createDomainObserverRegisterFunction('getIdleBoxHAlignForAngular__update' + this.computeHash([]), () => this.getIdleBoxHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdleBoxHAlignForAngular__update' + this.computeHash([]), () => this.getIdleBoxHAlignForAngular__update())
        )).then(__v => this.getIdleBoxHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdleBoxHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdleBoxHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isIdle(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public isRunning(val_$_$0: MachineState, 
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

    public getRunningNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunningNameWidthForAngular__CachedResult: string = undefined;
    public getRunningNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningNameWidthForAngular__CachedResult === undefined) {
            this.getRunningNameWidthForAngular__CachedResult = null;
            this.getRunningNameWidthForAngular__update();
        }
        return this.getRunningNameWidthForAngular__CachedResult;
    }

    public getRunningNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getRunningNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getRunningNameWidthForAngular__update' + this.computeHash([]), () => this.getRunningNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningNameWidthForAngular__update' + this.computeHash([]), () => this.getRunningNameWidthForAngular__update())
        )).then(__v => this.getRunningNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "RUNNING";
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

    public getRunningStateWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunningStateWidthForAngular__CachedResult: string = undefined;
    public getRunningStateWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningStateWidthForAngular__CachedResult === undefined) {
            this.getRunningStateWidthForAngular__CachedResult = null;
            this.getRunningStateWidthForAngular__update();
        }
        return this.getRunningStateWidthForAngular__CachedResult;
    }

    public getRunningStateWidthForAngular__update(): void {
        
        Promise.resolve(this.getRunningStateWidthForAngular(
            this.createDomainObserverRegisterFunction('getRunningStateWidthForAngular__update' + this.computeHash([]), () => this.getRunningStateWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningStateWidthForAngular__update' + this.computeHash([]), () => this.getRunningStateWidthForAngular__update())
        )).then(__v => this.getRunningStateWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningStateWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningStateWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getRunningBoxHeightForAngular__CachedResult: string = undefined;
    public getRunningBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningBoxHeightForAngular__CachedResult === undefined) {
            this.getRunningBoxHeightForAngular__CachedResult = null;
            this.getRunningBoxHeightForAngular__update();
        }
        return this.getRunningBoxHeightForAngular__CachedResult;
    }

    public getRunningBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunningBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunningBoxHeightForAngular__update' + this.computeHash([]), () => this.getRunningBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningBoxHeightForAngular__update' + this.computeHash([]), () => this.getRunningBoxHeightForAngular__update())
        )).then(__v => this.getRunningBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunningBoxHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getRunningBoxHAlignForAngular__CachedResult: string = undefined;
    public getRunningBoxHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunningBoxHAlignForAngular__CachedResult === undefined) {
            this.getRunningBoxHAlignForAngular__CachedResult = null;
            this.getRunningBoxHAlignForAngular__update();
        }
        return this.getRunningBoxHAlignForAngular__CachedResult;
    }

    public getRunningBoxHAlignForAngular__update(): void {
        
        Promise.resolve(this.getRunningBoxHAlignForAngular(
            this.createDomainObserverRegisterFunction('getRunningBoxHAlignForAngular__update' + this.computeHash([]), () => this.getRunningBoxHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunningBoxHAlignForAngular__update' + this.computeHash([]), () => this.getRunningBoxHAlignForAngular__update())
        )).then(__v => this.getRunningBoxHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunningBoxHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunningBoxHAlign(__regObsToDomainObj, __regObsToStateVar);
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

    public isOverheated(val_$_$0: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getOverheatedNameValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName");
        return val_$;
    }

    private getOverheatedNameValueForAngular__CachedResult: string = undefined;
    public getOverheatedNameValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedNameValueForAngular__CachedResult === undefined) {
            this.getOverheatedNameValueForAngular__CachedResult = null;
            this.getOverheatedNameValueForAngular__update();
        }
        return this.getOverheatedNameValueForAngular__CachedResult;
    }

    public getOverheatedNameValueForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedNameValueForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedNameValueForAngular__update' + this.computeHash([]), () => this.getOverheatedNameValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedNameValueForAngular__update' + this.computeHash([]), () => this.getOverheatedNameValueForAngular__update())
        )).then(__v => this.getOverheatedNameValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedNameValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedNameValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedNameWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOverheatedNameWidthForAngular__CachedResult: string = undefined;
    public getOverheatedNameWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedNameWidthForAngular__CachedResult === undefined) {
            this.getOverheatedNameWidthForAngular__CachedResult = null;
            this.getOverheatedNameWidthForAngular__update();
        }
        return this.getOverheatedNameWidthForAngular__CachedResult;
    }

    public getOverheatedNameWidthForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedNameWidthForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedNameWidthForAngular__update' + this.computeHash([]), () => this.getOverheatedNameWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedNameWidthForAngular__update' + this.computeHash([]), () => this.getOverheatedNameWidthForAngular__update())
        )).then(__v => this.getOverheatedNameWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedNameWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedNameWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedStateValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "OVERHEATED";
        return val_$;
    }

    private getOverheatedStateValueForAngular__CachedResult: string = undefined;
    public getOverheatedStateValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedStateValueForAngular__CachedResult === undefined) {
            this.getOverheatedStateValueForAngular__CachedResult = null;
            this.getOverheatedStateValueForAngular__update();
        }
        return this.getOverheatedStateValueForAngular__CachedResult;
    }

    public getOverheatedStateValueForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedStateValueForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedStateValueForAngular__update' + this.computeHash([]), () => this.getOverheatedStateValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedStateValueForAngular__update' + this.computeHash([]), () => this.getOverheatedStateValueForAngular__update())
        )).then(__v => this.getOverheatedStateValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedStateValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedStateValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedStateWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOverheatedStateWidthForAngular__CachedResult: string = undefined;
    public getOverheatedStateWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedStateWidthForAngular__CachedResult === undefined) {
            this.getOverheatedStateWidthForAngular__CachedResult = null;
            this.getOverheatedStateWidthForAngular__update();
        }
        return this.getOverheatedStateWidthForAngular__CachedResult;
    }

    public getOverheatedStateWidthForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedStateWidthForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedStateWidthForAngular__update' + this.computeHash([]), () => this.getOverheatedStateWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedStateWidthForAngular__update' + this.computeHash([]), () => this.getOverheatedStateWidthForAngular__update())
        )).then(__v => this.getOverheatedStateWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedStateWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedStateWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedBoxHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getOverheatedBoxHeightForAngular__CachedResult: string = undefined;
    public getOverheatedBoxHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedBoxHeightForAngular__CachedResult === undefined) {
            this.getOverheatedBoxHeightForAngular__CachedResult = null;
            this.getOverheatedBoxHeightForAngular__update();
        }
        return this.getOverheatedBoxHeightForAngular__CachedResult;
    }

    public getOverheatedBoxHeightForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedBoxHeightForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedBoxHeightForAngular__update' + this.computeHash([]), () => this.getOverheatedBoxHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedBoxHeightForAngular__update' + this.computeHash([]), () => this.getOverheatedBoxHeightForAngular__update())
        )).then(__v => this.getOverheatedBoxHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedBoxHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedBoxHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatedBoxHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getOverheatedBoxHAlignForAngular__CachedResult: string = undefined;
    public getOverheatedBoxHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatedBoxHAlignForAngular__CachedResult === undefined) {
            this.getOverheatedBoxHAlignForAngular__CachedResult = null;
            this.getOverheatedBoxHAlignForAngular__update();
        }
        return this.getOverheatedBoxHAlignForAngular__CachedResult;
    }

    public getOverheatedBoxHAlignForAngular__update(): void {
        
        Promise.resolve(this.getOverheatedBoxHAlignForAngular(
            this.createDomainObserverRegisterFunction('getOverheatedBoxHAlignForAngular__update' + this.computeHash([]), () => this.getOverheatedBoxHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatedBoxHAlignForAngular__update' + this.computeHash([]), () => this.getOverheatedBoxHAlignForAngular__update())
        )).then(__v => this.getOverheatedBoxHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatedBoxHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatedBoxHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isOverheated(__regObsToStateVar(this.getState(__regObsToDomainObj, __regObsToStateVar), "_state"), __regObsToDomainObj, __regObsToStateVar);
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

    public async holdsRed(val_$_$0: Array<SimPackage>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getMarkerText(val_$_$0: Array<SimPackage>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getMarkerRedValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMarkerText((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerRedValueForAngular__CachedResult: string = undefined;
    public getMarkerRedValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerRedValueForAngular__CachedResult === undefined) {
            this.getMarkerRedValueForAngular__CachedResult = null;
            this.getMarkerRedValueForAngular__update();
        }
        return this.getMarkerRedValueForAngular__CachedResult;
    }

    public getMarkerRedValueForAngular__update(): void {
        
        Promise.resolve(this.getMarkerRedValueForAngular(
            this.createDomainObserverRegisterFunction('getMarkerRedValueForAngular__update' + this.computeHash([]), () => this.getMarkerRedValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerRedValueForAngular__update' + this.computeHash([]), () => this.getMarkerRedValueForAngular__update())
        )).then(__v => this.getMarkerRedValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMarkerRedValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerRedValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMarkerRedWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMarkerRedWidthForAngular__CachedResult: string = undefined;
    public getMarkerRedWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerRedWidthForAngular__CachedResult === undefined) {
            this.getMarkerRedWidthForAngular__CachedResult = null;
            this.getMarkerRedWidthForAngular__update();
        }
        return this.getMarkerRedWidthForAngular__CachedResult;
    }

    public getMarkerRedWidthForAngular__update(): void {
        
        Promise.resolve(this.getMarkerRedWidthForAngular(
            this.createDomainObserverRegisterFunction('getMarkerRedWidthForAngular__update' + this.computeHash([]), () => this.getMarkerRedWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerRedWidthForAngular__update' + this.computeHash([]), () => this.getMarkerRedWidthForAngular__update())
        )).then(__v => this.getMarkerRedWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMarkerRedWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMarkerRedWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.holdsRed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard3ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard3Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async holdsBlue(val_$_$0: Array<SimPackage>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getMarkerBlueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMarkerText((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerBlueValueForAngular__CachedResult: string = undefined;
    public getMarkerBlueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerBlueValueForAngular__CachedResult === undefined) {
            this.getMarkerBlueValueForAngular__CachedResult = null;
            this.getMarkerBlueValueForAngular__update();
        }
        return this.getMarkerBlueValueForAngular__CachedResult;
    }

    public getMarkerBlueValueForAngular__update(): void {
        
        Promise.resolve(this.getMarkerBlueValueForAngular(
            this.createDomainObserverRegisterFunction('getMarkerBlueValueForAngular__update' + this.computeHash([]), () => this.getMarkerBlueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerBlueValueForAngular__update' + this.computeHash([]), () => this.getMarkerBlueValueForAngular__update())
        )).then(__v => this.getMarkerBlueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMarkerBlueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerBlueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMarkerBlueWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMarkerBlueWidthForAngular__CachedResult: string = undefined;
    public getMarkerBlueWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerBlueWidthForAngular__CachedResult === undefined) {
            this.getMarkerBlueWidthForAngular__CachedResult = null;
            this.getMarkerBlueWidthForAngular__update();
        }
        return this.getMarkerBlueWidthForAngular__CachedResult;
    }

    public getMarkerBlueWidthForAngular__update(): void {
        
        Promise.resolve(this.getMarkerBlueWidthForAngular(
            this.createDomainObserverRegisterFunction('getMarkerBlueWidthForAngular__update' + this.computeHash([]), () => this.getMarkerBlueWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerBlueWidthForAngular__update' + this.computeHash([]), () => this.getMarkerBlueWidthForAngular__update())
        )).then(__v => this.getMarkerBlueWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMarkerBlueWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMarkerBlueWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard4Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.holdsBlue((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard4ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard4Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public async holdsWhite(val_$_$0: Array<SimPackage>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getMarkerWhiteValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getMarkerText((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMarkerWhiteValueForAngular__CachedResult: string = undefined;
    public getMarkerWhiteValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerWhiteValueForAngular__CachedResult === undefined) {
            this.getMarkerWhiteValueForAngular__CachedResult = null;
            this.getMarkerWhiteValueForAngular__update();
        }
        return this.getMarkerWhiteValueForAngular__CachedResult;
    }

    public getMarkerWhiteValueForAngular__update(): void {
        
        Promise.resolve(this.getMarkerWhiteValueForAngular(
            this.createDomainObserverRegisterFunction('getMarkerWhiteValueForAngular__update' + this.computeHash([]), () => this.getMarkerWhiteValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerWhiteValueForAngular__update' + this.computeHash([]), () => this.getMarkerWhiteValueForAngular__update())
        )).then(__v => this.getMarkerWhiteValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMarkerWhiteValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getMarkerWhiteValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMarkerWhiteWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMarkerWhiteWidthForAngular__CachedResult: string = undefined;
    public getMarkerWhiteWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMarkerWhiteWidthForAngular__CachedResult === undefined) {
            this.getMarkerWhiteWidthForAngular__CachedResult = null;
            this.getMarkerWhiteWidthForAngular__update();
        }
        return this.getMarkerWhiteWidthForAngular__CachedResult;
    }

    public getMarkerWhiteWidthForAngular__update(): void {
        
        Promise.resolve(this.getMarkerWhiteWidthForAngular(
            this.createDomainObserverRegisterFunction('getMarkerWhiteWidthForAngular__update' + this.computeHash([]), () => this.getMarkerWhiteWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMarkerWhiteWidthForAngular__update' + this.computeHash([]), () => this.getMarkerWhiteWidthForAngular__update())
        )).then(__v => this.getMarkerWhiteWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMarkerWhiteWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMarkerWhiteWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard5Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.holdsWhite((await GemListUtil.toArraySync(__regObsToStateVar((await this.getPackages(__regObsToDomainObj, __regObsToStateVar)), "_packages"))), __regObsToStateVar(this.getMachineName(__regObsToDomainObj, __regObsToStateVar), "_machineName"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard5ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard5Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBoxFrameHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBoxFrameHeightForAngular__CachedResult: string = undefined;
    public getBoxFrameHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBoxFrameHeightForAngular__CachedResult === undefined) {
            this.getBoxFrameHeightForAngular__CachedResult = null;
            this.getBoxFrameHeightForAngular__update();
        }
        return this.getBoxFrameHeightForAngular__CachedResult;
    }

    public getBoxFrameHeightForAngular__update(): void {
        
        Promise.resolve(this.getBoxFrameHeightForAngular(
            this.createDomainObserverRegisterFunction('getBoxFrameHeightForAngular__update' + this.computeHash([]), () => this.getBoxFrameHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBoxFrameHeightForAngular__update' + this.computeHash([]), () => this.getBoxFrameHeightForAngular__update())
        )).then(__v => this.getBoxFrameHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBoxFrameHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBoxFrameHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initPackages() {
        if (!this._packagesSetExternally){
            this.setPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
    }

    async initState() {
        if (!this._stateSetExternally){
        }
        await this.initPackages();
    }

    async initMachineName() {
        if (!this._machineNameSetExternally){
        }
        await this.initState();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachineName();
    }

    public destroy() {
    }
}
LineMachineBoxTOP["__class"] = "gui.LineMachineBoxTOP";



