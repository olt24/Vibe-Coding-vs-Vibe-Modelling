/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationService } from 'ftdt/SimulationService';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunProgressTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunProgressTOP.nextId++;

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
            let hash: number = RunProgressTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.RunProgress" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.RunProgress" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
    }

    public getSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return this._simulationService;
    }

    private getSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationServiceForAngular__CachedResult === undefined) {
            this.getSimulationServiceForAngular__CachedResult = null;
            this.getSimulationServiceForAngular__update();
        }
        return this.getSimulationServiceForAngular__CachedResult;
    }

    public getSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getSimulationServiceForAngular__update' + this.computeHash([]), () => this.getSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationServiceForAngular__update' + this.computeHash([]), () => this.getSimulationServiceForAngular__update())
        )).then(__v => this.getSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
    }

    public notifySimulationServiceObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunProgress" + this.uniqueIdentifier);
        this.getSimulationServiceForAngular__update();
    }

    public setSimulationService(val: SimulationService) {
        this._simulationServiceSetExternally = true;
        this._simulationService = val;
        this.notifySimulationServiceObservers();
    }

    setSimulationServiceInternal(val: SimulationService) {
        this._simulationService = val;
    }

    public getTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getTimeTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getTimeText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getTimeTextValueForAngular__CachedResult: string = undefined;
    public getTimeTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimeTextValueForAngular__CachedResult === undefined) {
            this.getTimeTextValueForAngular__CachedResult = null;
            this.getTimeTextValueForAngular__update();
        }
        return this.getTimeTextValueForAngular__CachedResult;
    }

    public getTimeTextValueForAngular__update(): void {
        
        Promise.resolve(this.getTimeTextValueForAngular(
            this.createDomainObserverRegisterFunction('getTimeTextValueForAngular__update' + this.computeHash([]), () => this.getTimeTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimeTextValueForAngular__update' + this.computeHash([]), () => this.getTimeTextValueForAngular__update())
        )).then(__v => this.getTimeTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimeTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimeTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPercentText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getPercentTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getPercentText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPercentTextValueForAngular__CachedResult: string = undefined;
    public getPercentTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPercentTextValueForAngular__CachedResult === undefined) {
            this.getPercentTextValueForAngular__CachedResult = null;
            this.getPercentTextValueForAngular__update();
        }
        return this.getPercentTextValueForAngular__CachedResult;
    }

    public getPercentTextValueForAngular__update(): void {
        
        Promise.resolve(this.getPercentTextValueForAngular(
            this.createDomainObserverRegisterFunction('getPercentTextValueForAngular__update' + this.computeHash([]), () => this.getPercentTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPercentTextValueForAngular__update' + this.computeHash([]), () => this.getPercentTextValueForAngular__update())
        )).then(__v => this.getPercentTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPercentTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPercentTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getBarSegments(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public isFilled(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getGuard1Condition(segment: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isFilled(segment, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard1ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard1ConditionForAngular__ChangeDetection(segment: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard1ConditionForAngular__CachedResult.get([segment]) === undefined) {
            this.getGuard1ConditionForAngular__CachedResult.set([segment], null);
            this.getGuard1ConditionForAngular__update(segment);
        }
        return this.getGuard1ConditionForAngular__CachedResult.get([segment]);
    }

    public getGuard1ConditionForAngular__update(segment: string): void {
        
        Promise.resolve(this.getGuard1ConditionForAngular(segment,
            this.createDomainObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([segment]), () => this.getGuard1ConditionForAngular__update(segment)),
            this.createStateVarObserverRegisterFunction('getGuard1ConditionForAngular__update' + this.computeHash([segment]), () => this.getGuard1ConditionForAngular__update(segment))
        )).then(__v => this.getGuard1ConditionForAngular__CachedResult.set([segment], __v === undefined ? null : __v));
    }

    /*private*/ getGuard1ConditionForAngular(segment: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard1Condition(segment, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getBarSegments(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getBarRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBarRowHeightForAngular__CachedResult: string = undefined;
    public getBarRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBarRowHeightForAngular__CachedResult === undefined) {
            this.getBarRowHeightForAngular__CachedResult = null;
            this.getBarRowHeightForAngular__update();
        }
        return this.getBarRowHeightForAngular__CachedResult;
    }

    public getBarRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBarRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBarRowHeightForAngular__update' + this.computeHash([]), () => this.getBarRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBarRowHeightForAngular__update' + this.computeHash([]), () => this.getBarRowHeightForAngular__update())
        )).then(__v => this.getBarRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBarRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBarRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPackagesText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getPackagesTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getPackagesText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPackagesTextValueForAngular__CachedResult: string = undefined;
    public getPackagesTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackagesTextValueForAngular__CachedResult === undefined) {
            this.getPackagesTextValueForAngular__CachedResult = null;
            this.getPackagesTextValueForAngular__update();
        }
        return this.getPackagesTextValueForAngular__CachedResult;
    }

    public getPackagesTextValueForAngular__update(): void {
        
        Promise.resolve(this.getPackagesTextValueForAngular(
            this.createDomainObserverRegisterFunction('getPackagesTextValueForAngular__update' + this.computeHash([]), () => this.getPackagesTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackagesTextValueForAngular__update' + this.computeHash([]), () => this.getPackagesTextValueForAngular__update())
        )).then(__v => this.getPackagesTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackagesTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackagesTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverheatingText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getOverheatingTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getOverheatingText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getOverheatingTextValueForAngular__CachedResult: string = undefined;
    public getOverheatingTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverheatingTextValueForAngular__CachedResult === undefined) {
            this.getOverheatingTextValueForAngular__CachedResult = null;
            this.getOverheatingTextValueForAngular__update();
        }
        return this.getOverheatingTextValueForAngular__CachedResult;
    }

    public getOverheatingTextValueForAngular__update(): void {
        
        Promise.resolve(this.getOverheatingTextValueForAngular(
            this.createDomainObserverRegisterFunction('getOverheatingTextValueForAngular__update' + this.computeHash([]), () => this.getOverheatingTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverheatingTextValueForAngular__update' + this.computeHash([]), () => this.getOverheatingTextValueForAngular__update())
        )).then(__v => this.getOverheatingTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverheatingTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverheatingTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getProgressColumnHeightForAngular__CachedResult: string = undefined;
    public getProgressColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getProgressColumnHeightForAngular__CachedResult === undefined) {
            this.getProgressColumnHeightForAngular__CachedResult = null;
            this.getProgressColumnHeightForAngular__update();
        }
        return this.getProgressColumnHeightForAngular__CachedResult;
    }

    public getProgressColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getProgressColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getProgressColumnHeightForAngular__update' + this.computeHash([]), () => this.getProgressColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getProgressColumnHeightForAngular__update' + this.computeHash([]), () => this.getProgressColumnHeightForAngular__update())
        )).then(__v => this.getProgressColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getProgressColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getProgressColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getBarSegments()));
            for(let index = 0; index < array.length; index++) {
                let segment = array[index];
                {
                }
            }
        }
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initIt0Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public destroy() {
    }
}
RunProgressTOP["__class"] = "gui.RunProgressTOP";



