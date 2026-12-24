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

    /*private*/ _runs: Array<SimulationRun>;

    _runsSetExternally: boolean;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    public constructor() {
        super();
        if (this._runs === undefined) { this._runs = null; }
        this._runsSetExternally = false;
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
    }

    public getRuns(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimulationRun> {
        return this._runs;
    }

    private getRunsForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getRunsForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsForAngular__CachedResult === undefined) {
            this.getRunsForAngular__CachedResult = null;
            this.getRunsForAngular__update();
        }
        return this.getRunsForAngular__CachedResult;
    }

    public getRunsForAngular__update(): void {
        
        Promise.resolve(this.getRunsForAngular(
            this.createDomainObserverRegisterFunction('getRunsForAngular__update' + this.computeHash([]), () => this.getRunsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsForAngular__update' + this.computeHash([]), () => this.getRunsForAngular__update())
        )).then(__v => this.getRunsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getRunsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))));
    }

    public notifyRunsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_runs", "gui.RunCompare" + this.uniqueIdentifier);
        this.getRunsForAngular__update();
    }

    public setRuns(val: Array<SimulationRun>) {
        this._runsSetExternally = true;
        this._runs = val;
        this.notifyRunsObservers();
    }

    setRunsInternal(val: Array<SimulationRun>) {
        this._runs = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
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

    public getCompareTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare the three most recent runs";
        return val_$;
    }

    private getCompareTitleValueForAngular__CachedResult: string = undefined;
    public getCompareTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareTitleValueForAngular__CachedResult === undefined) {
            this.getCompareTitleValueForAngular__CachedResult = null;
            this.getCompareTitleValueForAngular__update();
        }
        return this.getCompareTitleValueForAngular__CachedResult;
    }

    public getCompareTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getCompareTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getCompareTitleValueForAngular__update' + this.computeHash([]), () => this.getCompareTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCompareTitleValueForAngular__update' + this.computeHash([]), () => this.getCompareTitleValueForAngular__update())
        )).then(__v => this.getCompareTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCompareTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCompareTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isCompareEmpty(val_$_$0: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getNoRunsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No runs stored yet";
        return val_$;
    }

    private getNoRunsValueForAngular__CachedResult: string = undefined;
    public getNoRunsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunsValueForAngular__CachedResult === undefined) {
            this.getNoRunsValueForAngular__CachedResult = null;
            this.getNoRunsValueForAngular__update();
        }
        return this.getNoRunsValueForAngular__CachedResult;
    }

    public getNoRunsValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunsValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunsValueForAngular__update' + this.computeHash([]), () => this.getNoRunsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunsValueForAngular__update' + this.computeHash([]), () => this.getNoRunsValueForAngular__update())
        )).then(__v => this.getNoRunsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return this.isCompareEmpty((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return await this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEmptyHintHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEmptyHintHeightForAngular__CachedResult: string = undefined;
    public getEmptyHintHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEmptyHintHeightForAngular__CachedResult === undefined) {
            this.getEmptyHintHeightForAngular__CachedResult = null;
            this.getEmptyHintHeightForAngular__update();
        }
        return this.getEmptyHintHeightForAngular__CachedResult;
    }

    public getEmptyHintHeightForAngular__update(): void {
        
        Promise.resolve(this.getEmptyHintHeightForAngular(
            this.createDomainObserverRegisterFunction('getEmptyHintHeightForAngular__update' + this.computeHash([]), () => this.getEmptyHintHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEmptyHintHeightForAngular__update' + this.computeHash([]), () => this.getEmptyHintHeightForAngular__update())
        )).then(__v => this.getEmptyHintHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEmptyHintHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEmptyHintHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async rowLabels(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public getLabelLineValue(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = label;
        return val_$;
    }

    private getLabelLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getLabelLineValueForAngular__ChangeDetection(label: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelLineValueForAngular__CachedResult.get([label]) === undefined) {
            this.getLabelLineValueForAngular__CachedResult.set([label], null);
            this.getLabelLineValueForAngular__update(label);
        }
        return this.getLabelLineValueForAngular__CachedResult.get([label]);
    }

    public getLabelLineValueForAngular__update(label: string): void {
        
        Promise.resolve(this.getLabelLineValueForAngular(label,
            this.createDomainObserverRegisterFunction('getLabelLineValueForAngular__update' + this.computeHash([label]), () => this.getLabelLineValueForAngular__update(label)),
            this.createStateVarObserverRegisterFunction('getLabelLineValueForAngular__update' + this.computeHash([label]), () => this.getLabelLineValueForAngular__update(label))
        )).then(__v => this.getLabelLineValueForAngular__CachedResult.set([label], __v === undefined ? null : __v));
    }

    /*private*/ getLabelLineValueForAngular(label: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelLineValue(label, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.rowLabels(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt3IterableForAngular__CachedResult === undefined) {
            this.getIt3IterableForAngular__CachedResult = null;
            this.getIt3IterableForAngular__update();
        }
        return this.getIt3IterableForAngular__CachedResult;
    }

    public getIt3IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt3IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt3IterableForAngular__update' + this.computeHash([]), () => this.getIt3IterableForAngular__update())
        )).then(__v => this.getIt3IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt3IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getLabelColumnWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "22ch";
        return val_$;
    }

    private getLabelColumnWidthForAngular__CachedResult: string = undefined;
    public getLabelColumnWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelColumnWidthForAngular__CachedResult === undefined) {
            this.getLabelColumnWidthForAngular__CachedResult = null;
            this.getLabelColumnWidthForAngular__update();
        }
        return this.getLabelColumnWidthForAngular__CachedResult;
    }

    public getLabelColumnWidthForAngular__update(): void {
        
        Promise.resolve(this.getLabelColumnWidthForAngular(
            this.createDomainObserverRegisterFunction('getLabelColumnWidthForAngular__update' + this.computeHash([]), () => this.getLabelColumnWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelColumnWidthForAngular__update' + this.computeHash([]), () => this.getLabelColumnWidthForAngular__update())
        )).then(__v => this.getLabelColumnWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelColumnWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelColumnWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLabelColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLabelColumnHeightForAngular__CachedResult: string = undefined;
    public getLabelColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLabelColumnHeightForAngular__CachedResult === undefined) {
            this.getLabelColumnHeightForAngular__CachedResult = null;
            this.getLabelColumnHeightForAngular__update();
        }
        return this.getLabelColumnHeightForAngular__CachedResult;
    }

    public getLabelColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getLabelColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getLabelColumnHeightForAngular__update' + this.computeHash([]), () => this.getLabelColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLabelColumnHeightForAngular__update' + this.computeHash([]), () => this.getLabelColumnHeightForAngular__update())
        )).then(__v => this.getLabelColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLabelColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLabelColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async newestFirst(val_$_$0: Array<SimulationRun>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return null;
    }

    public async compareLines(val_$_$0: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCompareLineValue(line: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = line;
        return val_$;
    }

    private getCompareLineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getCompareLineValueForAngular__ChangeDetection(line: string, run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCompareLineValueForAngular__CachedResult.get([line, run.getGemId()]) === undefined) {
            this.getCompareLineValueForAngular__CachedResult.set([line, run.getGemId()], null);
            this.getCompareLineValueForAngular__update(line, run);
        }
        return this.getCompareLineValueForAngular__CachedResult.get([line, run.getGemId()]);
    }

    public getCompareLineValueForAngular__update(line: string, run: SimulationRun): void {
        
        Promise.resolve(this.getCompareLineValueForAngular(line, run,
            this.createDomainObserverRegisterFunction('getCompareLineValueForAngular__update' + this.computeHash([line, run]), () => this.getCompareLineValueForAngular__update(line, run)),
            this.createStateVarObserverRegisterFunction('getCompareLineValueForAngular__update' + this.computeHash([line, run]), () => this.getCompareLineValueForAngular__update(line, run))
        )).then(__v => this.getCompareLineValueForAngular__CachedResult.set([line, run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getCompareLineValueForAngular(line: string, run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getCompareLineValue(line, run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt5Iterable(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.compareLines(run, __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt5IterableForAngular__CachedResult: ManyKeysMap<any, Array<string>> = new ManyKeysMap()
    public getIt5IterableForAngular__ChangeDetection(run: SimulationRun): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt5IterableForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getIt5IterableForAngular__CachedResult.set([run.getGemId()], null);
            this.getIt5IterableForAngular__update(run);
        }
        return this.getIt5IterableForAngular__CachedResult.get([run.getGemId()]);
    }

    public getIt5IterableForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getIt5IterableForAngular(run,
            this.createDomainObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([run]), () => this.getIt5IterableForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getIt5IterableForAngular__update' + this.computeHash([run]), () => this.getIt5IterableForAngular__update(run))
        )).then(__v => this.getIt5IterableForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ async getIt5IterableForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        __regObsToDomainObj(run);
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt5Iterable(run, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunColumnWidth(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "28ch";
        return val_$;
    }

    private getRunColumnWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunColumnWidthForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunColumnWidthForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunColumnWidthForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunColumnWidthForAngular__update(run);
        }
        return this.getRunColumnWidthForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunColumnWidthForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRunColumnWidthForAngular(run,
            this.createDomainObserverRegisterFunction('getRunColumnWidthForAngular__update' + this.computeHash([run]), () => this.getRunColumnWidthForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunColumnWidthForAngular__update' + this.computeHash([run]), () => this.getRunColumnWidthForAngular__update(run))
        )).then(__v => this.getRunColumnWidthForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunColumnWidthForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunColumnWidth(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunColumnHeight(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunColumnHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunColumnHeightForAngular__ChangeDetection(run: SimulationRun): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunColumnHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunColumnHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunColumnHeightForAngular__update(run);
        }
        return this.getRunColumnHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunColumnHeightForAngular__update(run: SimulationRun): void {
        
        Promise.resolve(this.getRunColumnHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getRunColumnHeightForAngular__update' + this.computeHash([run]), () => this.getRunColumnHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunColumnHeightForAngular__update' + this.computeHash([run]), () => this.getRunColumnHeightForAngular__update(run))
        )).then(__v => this.getRunColumnHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunColumnHeightForAngular(run: SimulationRun, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunColumnHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync(__regObsToStateVar((await this.getRuns(__regObsToDomainObj, __regObsToStateVar)), "_runs"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<SimulationRun> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<SimulationRun> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt4IterableForAngular__CachedResult === undefined) {
            this.getIt4IterableForAngular__CachedResult = null;
            this.getIt4IterableForAngular__update();
        }
        return this.getIt4IterableForAngular__CachedResult;
    }

    public getIt4IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt4IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt4IterableForAngular__update' + this.computeHash([]), () => this.getIt4IterableForAngular__update())
        )).then(__v => this.getIt4IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt4IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimulationRun>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunsRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunsRowHeightForAngular__CachedResult: string = undefined;
    public getRunsRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunsRowHeightForAngular__CachedResult === undefined) {
            this.getRunsRowHeightForAngular__CachedResult = null;
            this.getRunsRowHeightForAngular__update();
        }
        return this.getRunsRowHeightForAngular__CachedResult;
    }

    public getRunsRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunsRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunsRowHeightForAngular__update' + this.computeHash([]), () => this.getRunsRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunsRowHeightForAngular__update' + this.computeHash([]), () => this.getRunsRowHeightForAngular__update())
        )).then(__v => this.getRunsRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunsRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunsRowHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.rowLabels()));
            for(let index = 0; index < array.length; index++) {
                let label = array[index];
                {
                }
            }
        }
    }

    async initIt5Iterable(run: SimulationRun) {
        {
            let array = (await GemListUtil.toArraySync(await this.compareLines(run)));
            for(let index = 0; index < array.length; index++) {
                let line = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync((await this.getRuns()))))));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                    await this.initIt5Iterable(run);
                }
            }
        }
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initIt3Iterable();
        await this.initIt4Iterable();
    }

    async initRuns() {
        if (!this._runsSetExternally){
            this.setRunsInternal((await GemListUtil.toArraySync((await FtdtManager.getSimulationRunList()))));
        }
        await this.initSimulationService();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimulationRun_subscribeManagerEvents());
        await this.initRuns();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimulationRunDeleted(gemId_$: number) {
        this.notifyRunsObservers();
    }

    public async notifySimulationRunAdded(val_$: SimulationRun) {
        this.notifyRunsObservers();
    }
}
RunCompareTOP["__class"] = "gui.RunCompareTOP";
RunCompareTOP["__interfaces"] = ["ftdt.FtdtObserver"];




