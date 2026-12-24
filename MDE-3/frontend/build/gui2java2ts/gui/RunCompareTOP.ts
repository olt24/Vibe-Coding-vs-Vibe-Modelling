/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationRun } from 'ftdt/SimulationRun';
import { SimulationService } from 'ftdt/SimulationService';
import { SimulationRun_subscribeManagerEvents } from 'ftdt/commands/SimulationRun_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunCompareTOP extends EmptyFtdtObserver {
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _shownRuns: Array<SimulationRun>;

    _shownRunsSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._shownRuns === undefined) { this._shownRuns = null; }
        this._shownRunsSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.RunCompare" + this.uniqueIdentifier);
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

    public getShownRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this._shownRuns;
    }

    private getShownRunsForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getShownRunsForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownRunsForAngular__CachedResult === undefined) {
            this.getShownRunsForAngular__CachedResult = null;
            this.getShownRunsForAngular__update();
        }
        return this.getShownRunsForAngular__CachedResult;
    }

    public getShownRunsForAngular__update(): void {
        
        Promise.resolve(this.getShownRunsForAngular(
            this.createDomainObserverRegisterFunction('getShownRunsForAngular__update' + this.computeHash([]), () => this.getShownRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getShownRunsForAngular__update' + this.computeHash([]), () => this.getShownRunsForAngular__update())
        )).then(__v => this.getShownRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getShownRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getShownRuns(__regObsToDomainObj, __regObsToStateVar)), "_shownRuns"))));
    }

    public notifyShownRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_shownRuns", "gui.RunCompare" + this.uniqueIdentifier);
        this.getShownRunsForAngular__update();
    }

    public setShownRuns(val: Array<SimulationRun>) {
        this._shownRunsSetExternally = true;
        this._shownRuns = val;
        this.notifyShownRunsObservers();
    }

    setShownRunsInternal(val: Array<SimulationRun>) {
        this._shownRuns = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare the newest runs";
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

    public async hasColumns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getColumns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return null;
    }

    public getNameOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRunNameValue(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = this.getNameOf(r, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRunNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunNameValueForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunNameValueForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getRunNameValueForAngular__CachedResult.set([r.getGemId()], null);
            this.getRunNameValueForAngular__update(r);
        }
        return this.getRunNameValueForAngular__CachedResult.get([r.getGemId()]);
    }

    public getRunNameValueForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getRunNameValueForAngular(r,
            this.createDomainObserverRegisterFunction('getRunNameValueForAngular__update' + this.computeHash([r]), () => this.getRunNameValueForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getRunNameValueForAngular__update' + this.computeHash([r]), () => this.getRunNameValueForAngular__update(r))
        )).then(__v => this.getRunNameValueForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunNameValueForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getRunNameValue(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getLinesOf(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText4Value(line: string, r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText4ValueForAngular__ChangeDetection(line: string, r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult.get([line, r.getGemId()]) === undefined) {
            this.getGemText4ValueForAngular__CachedResult.set([line, r.getGemId()], null);
            this.getGemText4ValueForAngular__update(line, r);
        }
        return this.getGemText4ValueForAngular__CachedResult.get([line, r.getGemId()]);
    }

    public getGemText4ValueForAngular__update(line: string, r: SimulationRun): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(line, r,
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([line, r]), () => this.getGemText4ValueForAngular__update(line, r)),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([line, r]), () => this.getGemText4ValueForAngular__update(line, r))
        )).then(__v => this.getGemText4ValueForAngular__CachedResult.set([line, r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText4ValueForAngular(line: string, r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getGemText4Value(line, r, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getLinesOf(r, __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: ManyKeysMap<any, Array<string>> = new ManyKeysMap()
    public getIt3IterableForAngular__ChangeDetection(r: SimulationRun): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt3IterableForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getIt3IterableForAngular__CachedResult.set([r.getGemId()], null);
            this.getIt3IterableForAngular__update(r);
        }
        return this.getIt3IterableForAngular__CachedResult.get([r.getGemId()]);
    }

    public getIt3IterableForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getIt3IterableForAngular(r,
            this.createDomainObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([r]), () => this.getIt3IterableForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([r]), () => this.getIt3IterableForAngular__update(r))
        )).then(__v => this.getIt3IterableForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getIt3IterableForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(r);
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(r, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLineColumnHeight(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLineColumnHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLineColumnHeightForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLineColumnHeightForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getLineColumnHeightForAngular__CachedResult.set([r.getGemId()], null);
            this.getLineColumnHeightForAngular__update(r);
        }
        return this.getLineColumnHeightForAngular__CachedResult.get([r.getGemId()]);
    }

    public getLineColumnHeightForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getLineColumnHeightForAngular(r,
            this.createDomainObserverRegisterFunction('getLineColumnHeightForAngular__update' + this.computeHash([r]), () => this.getLineColumnHeightForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getLineColumnHeightForAngular__update' + this.computeHash([r]), () => this.getLineColumnHeightForAngular__update(r))
        )).then(__v => this.getLineColumnHeightForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getLineColumnHeightForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getLineColumnHeight(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunColumnHeight(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunColumnHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunColumnHeightForAngular__ChangeDetection(r: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunColumnHeightForAngular__CachedResult.get([r.getGemId()]) === undefined) {
            this.getRunColumnHeightForAngular__CachedResult.set([r.getGemId()], null);
            this.getRunColumnHeightForAngular__update(r);
        }
        return this.getRunColumnHeightForAngular__CachedResult.get([r.getGemId()]);
    }

    public getRunColumnHeightForAngular__update(r: SimulationRun): void {
        
        Promise.resolve(this.getRunColumnHeightForAngular(r,
            this.createDomainObserverRegisterFunction('getRunColumnHeightForAngular__update' + this.computeHash([r]), () => this.getRunColumnHeightForAngular__update(r)),
            this.createStateVarObserverRegisterFunction('getRunColumnHeightForAngular__update' + this.computeHash([r]), () => this.getRunColumnHeightForAngular__update(r))
        )).then(__v => this.getRunColumnHeightForAngular__CachedResult.set([r.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunColumnHeightForAngular(r: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(r);
        return this.getRunColumnHeight(r, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getColumns(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt2IterableForAngular__CachedResult === undefined) {
            this.getIt2IterableForAngular__CachedResult = null;
            this.getIt2IterableForAngular__update();
        }
        return this.getIt2IterableForAngular__CachedResult;
    }

    public getIt2IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt2IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt2IterableForAngular__update' + this.computeHash([]), () => this.getIt2IterableForAngular__update())
        )).then(__v => this.getIt2IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt2IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getCompareRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCompareRowHeightForAngular__CachedResult: string = undefined;
    public getCompareRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareRowHeightForAngular__CachedResult === undefined) {
            this.getCompareRowHeightForAngular__CachedResult = null;
            this.getCompareRowHeightForAngular__update();
        }
        return this.getCompareRowHeightForAngular__CachedResult;
    }

    public getCompareRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getCompareRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getCompareRowHeightForAngular__update' + this.computeHash([]), () => this.getCompareRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareRowHeightForAngular__update' + this.computeHash([]), () => this.getCompareRowHeightForAngular__update())
        )).then(__v => this.getCompareRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCompareRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getCompareRowWrapForAngular__CachedResult: string = undefined;
    public getCompareRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareRowWrapForAngular__CachedResult === undefined) {
            this.getCompareRowWrapForAngular__CachedResult = null;
            this.getCompareRowWrapForAngular__update();
        }
        return this.getCompareRowWrapForAngular__CachedResult;
    }

    public getCompareRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getCompareRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getCompareRowWrapForAngular__update' + this.computeHash([]), () => this.getCompareRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareRowWrapForAngular__update' + this.computeHash([]), () => this.getCompareRowWrapForAngular__update())
        )).then(__v => this.getCompareRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEmptyText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getNoRunsTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEmptyText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNoRunsTextValueForAngular__CachedResult: string = undefined;
    public getNoRunsTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunsTextValueForAngular__CachedResult === undefined) {
            this.getNoRunsTextValueForAngular__CachedResult = null;
            this.getNoRunsTextValueForAngular__update();
        }
        return this.getNoRunsTextValueForAngular__CachedResult;
    }

    public getNoRunsTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunsTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunsTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunsTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunsTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunsTextValueForAngular__update())
        )).then(__v => this.getNoRunsTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunsTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunsTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.hasColumns(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard1ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard1Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public openRunList(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getBackButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Back to runs";
        return val_$;
    }

    private getBackButtonLabelForAngular__CachedResult: string = undefined;
    public getBackButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBackButtonLabelForAngular__CachedResult === undefined) {
            this.getBackButtonLabelForAngular__CachedResult = null;
            this.getBackButtonLabelForAngular__update();
        }
        return this.getBackButtonLabelForAngular__CachedResult;
    }

    public getBackButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getBackButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getBackButtonLabelForAngular__update' + this.computeHash([]), () => this.getBackButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBackButtonLabelForAngular__update' + this.computeHash([]), () => this.getBackButtonLabelForAngular__update())
        )).then(__v => this.getBackButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBackButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBackButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public backButtonLeftClick(event_$: void) {
        if (this.openRunList() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openRunList());
        }
    }

    public getCompareColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCompareColumnHeightForAngular__CachedResult: string = undefined;
    public getCompareColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareColumnHeightForAngular__CachedResult === undefined) {
            this.getCompareColumnHeightForAngular__CachedResult = null;
            this.getCompareColumnHeightForAngular__update();
        }
        return this.getCompareColumnHeightForAngular__CachedResult;
    }

    public getCompareColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getCompareColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getCompareColumnHeightForAngular__update' + this.computeHash([]), () => this.getCompareColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareColumnHeightForAngular__update' + this.computeHash([]), () => this.getCompareColumnHeightForAngular__update())
        )).then(__v => this.getCompareColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavContainer0SimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getNavContainer0SimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getNavContainer0SimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0SimulationServiceForAngular__CachedResult === undefined) {
            this.getNavContainer0SimulationServiceForAngular__CachedResult = null;
            this.getNavContainer0SimulationServiceForAngular__update();
        }
        return this.getNavContainer0SimulationServiceForAngular__CachedResult;
    }

    public getNavContainer0SimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0SimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0SimulationServiceForAngular__update' + this.computeHash([]), () => this.getNavContainer0SimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0SimulationServiceForAngular__update' + this.computeHash([]), () => this.getNavContainer0SimulationServiceForAngular__update())
        )).then(__v => this.getNavContainer0SimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0SimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getNavContainer0SimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    async initIt3Iterable(r: SimulationRun) {
        {
            let array = (await GemListUtil.toArraySync(await this.getLinesOf(r)));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getColumns()));
            for(let index = 0; index < array.length; index++) {
                let r = array[index];
                {
                    await this.initIt3Iterable(r);
                }
            }
        }
    }

    async initShownRuns() {
        if (!this._shownRunsSetExternally){
            this.setShownRunsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulationRunList()))));
        }
        await this.initIt2Iterable();
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initShownRuns();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimulationRun_subscribeManagerEvents());
        await this.initSimulationService();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimulationRunDeleted(gemId_$: number) {
        this.notifyShownRunsObservers();
    }

    public async notifySimulationRunAdded(val_$: SimulationRun) {
        this.notifyShownRunsObservers();
    }
}
RunCompareTOP["__class"] = "gui.RunCompareTOP";
RunCompareTOP["__interfaces"] = ["ftdt.FtdtObserver"];




