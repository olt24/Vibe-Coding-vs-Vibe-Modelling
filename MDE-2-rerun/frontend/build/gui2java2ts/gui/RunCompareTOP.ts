/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { SimulationRun } from 'ftdt/SimulationRun';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunCompareTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunCompareTOP.nextId++;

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
            let hash: number = RunCompareTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunCompare" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunCompare" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _loads: number;

    _loadsSetExternally: boolean;

    public constructor() {
        if (this._loads === undefined) { this._loads = null; }
        this._loadsSetExternally = false;
    }

    public getLoads(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._loads;
    }

    private getLoadsForAngular__CachedResult: number = undefined;
    public getLoadsForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLoadsForAngular__CachedResult === undefined) {
            this.getLoadsForAngular__CachedResult = null;
            this.getLoadsForAngular__update();
        }
        return this.getLoadsForAngular__CachedResult;
    }

    public getLoadsForAngular__update(): void {
        
        Promise.resolve(this.getLoadsForAngular(
            this.createDomainObserverRegisterFunction('getLoadsForAngular__update' + this.computeHash([]), () => this.getLoadsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLoadsForAngular__update' + this.computeHash([]), () => this.getLoadsForAngular__update())
        )).then(__v => this.getLoadsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLoadsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads");
    }

    public notifyLoadsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_loads", "gui.RunCompare" + this.uniqueIdentifier);
        this.getLoadsForAngular__update();
    }

    public setLoads(val: number) {
        this._loadsSetExternally = true;
        this._loads = val;
        this.notifyLoadsObservers();
    }

    setLoadsInternal(val: number) {
        this._loads = val;
    }

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare runs";
        return val_$;
    }

    private getTitleValueForAngular__CachedResult: string = undefined;
    public getTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleValueForAngular__CachedResult === undefined) {
            this.getTitleValueForAngular__CachedResult = null;
            this.getTitleValueForAngular__update();
        }
        return this.getTitleValueForAngular__CachedResult;
    }

    public getTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleValueForAngular__update' + this.computeHash([]), () => this.getTitleValueForAngular__update())
        )).then(__v => this.getTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTitleSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getTitleSizeForAngular__CachedResult: string = undefined;
    public getTitleSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTitleSizeForAngular__CachedResult === undefined) {
            this.getTitleSizeForAngular__CachedResult = null;
            this.getTitleSizeForAngular__update();
        }
        return this.getTitleSizeForAngular__CachedResult;
    }

    public getTitleSizeForAngular__update(): void {
        
        Promise.resolve(this.getTitleSizeForAngular(
            this.createDomainObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTitleSizeForAngular__update' + this.computeHash([]), () => this.getTitleSizeForAngular__update())
        )).then(__v => this.getTitleSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTitleSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTitleSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getHintText(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getHintTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getHintText(__regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads"), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHintTextValueForAngular__CachedResult: string = undefined;
    public getHintTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHintTextValueForAngular__CachedResult === undefined) {
            this.getHintTextValueForAngular__CachedResult = null;
            this.getHintTextValueForAngular__update();
        }
        return this.getHintTextValueForAngular__CachedResult;
    }

    public getHintTextValueForAngular__update(): void {
        
        Promise.resolve(this.getHintTextValueForAngular(
            this.createDomainObserverRegisterFunction('getHintTextValueForAngular__update' + this.computeHash([]), () => this.getHintTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHintTextValueForAngular__update' + this.computeHash([]), () => this.getHintTextValueForAngular__update())
        )).then(__v => this.getHintTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHintTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getHintTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getComparedRuns(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return null;
    }

    public getRunName(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStartText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStartTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getStartText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStartTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStartTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStartTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getStartTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getStartTextValueForAngular__update(compared);
        }
        return this.getStartTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getStartTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getStartTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getStartTextValueForAngular__update' + this.computeHash([compared]), () => this.getStartTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getStartTextValueForAngular__update' + this.computeHash([compared]), () => this.getStartTextValueForAngular__update(compared))
        )).then(__v => this.getStartTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStartTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getStartTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getDurationTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDurationTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getDurationTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getDurationTextValueForAngular__update(compared);
        }
        return this.getDurationTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getDurationTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getDurationTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([compared]), () => this.getDurationTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getDurationTextValueForAngular__update' + this.computeHash([compared]), () => this.getDurationTextValueForAngular__update(compared))
        )).then(__v => this.getDurationTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDurationTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getDurationTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getThroughputTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getThroughputText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getThroughputTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getThroughputTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getThroughputTextValueForAngular__update(compared);
        }
        return this.getThroughputTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getThroughputTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getThroughputTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getThroughputTextValueForAngular__update' + this.computeHash([compared]), () => this.getThroughputTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getThroughputTextValueForAngular__update' + this.computeHash([compared]), () => this.getThroughputTextValueForAngular__update(compared))
        )).then(__v => this.getThroughputTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getThroughputTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getThroughputTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getEnergyTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getEnergyText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getEnergyTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getEnergyTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getEnergyTextValueForAngular__update(compared);
        }
        return this.getEnergyTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getEnergyTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getEnergyTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getEnergyTextValueForAngular__update' + this.computeHash([compared]), () => this.getEnergyTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getEnergyTextValueForAngular__update' + this.computeHash([compared]), () => this.getEnergyTextValueForAngular__update(compared))
        )).then(__v => this.getEnergyTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getEnergyTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getEnergyTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getExpectedText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getExpectedTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getExpectedText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getExpectedTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getExpectedTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getExpectedTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getExpectedTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getExpectedTextValueForAngular__update(compared);
        }
        return this.getExpectedTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getExpectedTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getExpectedTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getExpectedTextValueForAngular__update' + this.computeHash([compared]), () => this.getExpectedTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getExpectedTextValueForAngular__update' + this.computeHash([compared]), () => this.getExpectedTextValueForAngular__update(compared))
        )).then(__v => this.getExpectedTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getExpectedTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getExpectedTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGeneratedText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGeneratedTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getGeneratedText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGeneratedTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGeneratedTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGeneratedTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getGeneratedTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getGeneratedTextValueForAngular__update(compared);
        }
        return this.getGeneratedTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getGeneratedTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getGeneratedTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getGeneratedTextValueForAngular__update' + this.computeHash([compared]), () => this.getGeneratedTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getGeneratedTextValueForAngular__update' + this.computeHash([compared]), () => this.getGeneratedTextValueForAngular__update(compared))
        )).then(__v => this.getGeneratedTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGeneratedTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getGeneratedTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDifferenceText(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getDifferenceTextValue(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getDifferenceText(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDifferenceTextValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDifferenceTextValueForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDifferenceTextValueForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getDifferenceTextValueForAngular__CachedResult.set([compared.getGemId()], null);
            this.getDifferenceTextValueForAngular__update(compared);
        }
        return this.getDifferenceTextValueForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getDifferenceTextValueForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getDifferenceTextValueForAngular(compared,
            this.createDomainObserverRegisterFunction('getDifferenceTextValueForAngular__update' + this.computeHash([compared]), () => this.getDifferenceTextValueForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getDifferenceTextValueForAngular__update' + this.computeHash([compared]), () => this.getDifferenceTextValueForAngular__update(compared))
        )).then(__v => this.getDifferenceTextValueForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDifferenceTextValueForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getDifferenceTextValue(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public openRun(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getResultsButtonLabel(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = "Open results";
        return val_$;
    }

    private getResultsButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getResultsButtonLabelForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getResultsButtonLabelForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getResultsButtonLabelForAngular__CachedResult.set([compared.getGemId()], null);
            this.getResultsButtonLabelForAngular__update(compared);
        }
        return this.getResultsButtonLabelForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getResultsButtonLabelForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getResultsButtonLabelForAngular(compared,
            this.createDomainObserverRegisterFunction('getResultsButtonLabelForAngular__update' + this.computeHash([compared]), () => this.getResultsButtonLabelForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getResultsButtonLabelForAngular__update' + this.computeHash([compared]), () => this.getResultsButtonLabelForAngular__update(compared))
        )).then(__v => this.getResultsButtonLabelForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getResultsButtonLabelForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getResultsButtonLabel(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public resultsButtonLeftClick(event_$: void, compared: SimulationRun) {
        if (this.openRun(compared) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRun(compared));
        }
    }

    public getGemColumn2RowGap(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getGemColumn2RowGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemColumn2RowGapForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn2RowGapForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getGemColumn2RowGapForAngular__CachedResult.set([compared.getGemId()], null);
            this.getGemColumn2RowGapForAngular__update(compared);
        }
        return this.getGemColumn2RowGapForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getGemColumn2RowGapForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getGemColumn2RowGapForAngular(compared,
            this.createDomainObserverRegisterFunction('getGemColumn2RowGapForAngular__update' + this.computeHash([compared]), () => this.getGemColumn2RowGapForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getGemColumn2RowGapForAngular__update' + this.computeHash([compared]), () => this.getGemColumn2RowGapForAngular__update(compared))
        )).then(__v => this.getGemColumn2RowGapForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemColumn2RowGapForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getGemColumn2RowGap(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunColumnTitle(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = this.getRunName(compared, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunColumnTitleForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunColumnTitleForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunColumnTitleForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getRunColumnTitleForAngular__CachedResult.set([compared.getGemId()], null);
            this.getRunColumnTitleForAngular__update(compared);
        }
        return this.getRunColumnTitleForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getRunColumnTitleForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getRunColumnTitleForAngular(compared,
            this.createDomainObserverRegisterFunction('getRunColumnTitleForAngular__update' + this.computeHash([compared]), () => this.getRunColumnTitleForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getRunColumnTitleForAngular__update' + this.computeHash([compared]), () => this.getRunColumnTitleForAngular__update(compared))
        )).then(__v => this.getRunColumnTitleForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunColumnTitleForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getRunColumnTitle(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunColumnWidth(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        if (false){
            return null;
        }
        const val_$: string = "20rem";
        return val_$;
    }

    private getRunColumnWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunColumnWidthForAngular__ChangeDetection(compared: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunColumnWidthForAngular__CachedResult.get([compared.getGemId()]) === undefined) {
            this.getRunColumnWidthForAngular__CachedResult.set([compared.getGemId()], null);
            this.getRunColumnWidthForAngular__update(compared);
        }
        return this.getRunColumnWidthForAngular__CachedResult.get([compared.getGemId()]);
    }

    public getRunColumnWidthForAngular__update(compared: SimulationRun): void {
        
        Promise.resolve(this.getRunColumnWidthForAngular(compared,
            this.createDomainObserverRegisterFunction('getRunColumnWidthForAngular__update' + this.computeHash([compared]), () => this.getRunColumnWidthForAngular__update(compared)),
            this.createStateVarObserverRegisterFunction('getRunColumnWidthForAngular__update' + this.computeHash([compared]), () => this.getRunColumnWidthForAngular__update(compared))
        )).then(__v => this.getRunColumnWidthForAngular__CachedResult.set([compared.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunColumnWidthForAngular(compared: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(compared);
        return this.getRunColumnWidth(compared, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getComparedRuns(__regObsToStateVar(this.getLoads(__regObsToDomainObj, __regObsToStateVar), "_loads"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult === undefined) {
            this.getIt1IterableForAngular__CachedResult = null;
            this.getIt1IterableForAngular__update();
        }
        return this.getIt1IterableForAngular__CachedResult;
    }

    public getIt1IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt1IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([]), () => this.getIt1IterableForAngular__update())
        )).then(__v => this.getIt1IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt1IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getColumnsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getColumnsHeightForAngular__CachedResult: string = undefined;
    public getColumnsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColumnsHeightForAngular__CachedResult === undefined) {
            this.getColumnsHeightForAngular__CachedResult = null;
            this.getColumnsHeightForAngular__update();
        }
        return this.getColumnsHeightForAngular__CachedResult;
    }

    public getColumnsHeightForAngular__update(): void {
        
        Promise.resolve(this.getColumnsHeightForAngular(
            this.createDomainObserverRegisterFunction('getColumnsHeightForAngular__update' + this.computeHash([]), () => this.getColumnsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColumnsHeightForAngular__update' + this.computeHash([]), () => this.getColumnsHeightForAngular__update())
        )).then(__v => this.getColumnsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColumnsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColumnsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getColumnsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getColumnsWrapForAngular__CachedResult: string = undefined;
    public getColumnsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColumnsWrapForAngular__CachedResult === undefined) {
            this.getColumnsWrapForAngular__CachedResult = null;
            this.getColumnsWrapForAngular__update();
        }
        return this.getColumnsWrapForAngular__CachedResult;
    }

    public getColumnsWrapForAngular__update(): void {
        
        Promise.resolve(this.getColumnsWrapForAngular(
            this.createDomainObserverRegisterFunction('getColumnsWrapForAngular__update' + this.computeHash([]), () => this.getColumnsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColumnsWrapForAngular__update' + this.computeHash([]), () => this.getColumnsWrapForAngular__update())
        )).then(__v => this.getColumnsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColumnsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColumnsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getColumnsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getColumnsColGapForAngular__CachedResult: string = undefined;
    public getColumnsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColumnsColGapForAngular__CachedResult === undefined) {
            this.getColumnsColGapForAngular__CachedResult = null;
            this.getColumnsColGapForAngular__update();
        }
        return this.getColumnsColGapForAngular__CachedResult;
    }

    public getColumnsColGapForAngular__update(): void {
        
        Promise.resolve(this.getColumnsColGapForAngular(
            this.createDomainObserverRegisterFunction('getColumnsColGapForAngular__update' + this.computeHash([]), () => this.getColumnsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColumnsColGapForAngular__update' + this.computeHash([]), () => this.getColumnsColGapForAngular__update())
        )).then(__v => this.getColumnsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColumnsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColumnsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getColumnsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getColumnsRowGapForAngular__CachedResult: string = undefined;
    public getColumnsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColumnsRowGapForAngular__CachedResult === undefined) {
            this.getColumnsRowGapForAngular__CachedResult = null;
            this.getColumnsRowGapForAngular__update();
        }
        return this.getColumnsRowGapForAngular__CachedResult;
    }

    public getColumnsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getColumnsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getColumnsRowGapForAngular__update' + this.computeHash([]), () => this.getColumnsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColumnsRowGapForAngular__update' + this.computeHash([]), () => this.getColumnsRowGapForAngular__update())
        )).then(__v => this.getColumnsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColumnsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColumnsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getComparedRuns(this.getLoads())));
            for(let index = 0; index < array.length; index++) {
                let compared = array[index];
                {
                }
            }
        }
    }

    async initLoads() {
        if (!this._loadsSetExternally){
            this.setLoads(0);
        }
        await this.initIt1Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initLoads();
    }

    public destroy() {
    }
}
RunCompareTOP["__class"] = "gui.RunCompareTOP";



