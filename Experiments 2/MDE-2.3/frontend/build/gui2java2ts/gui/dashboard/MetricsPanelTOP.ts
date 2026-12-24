/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { GlobalStats } from 'dtps/GlobalStats';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class MetricsPanelTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = MetricsPanelTOP.nextId++;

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
            let hash: number = MetricsPanelTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.dashboard.MetricsPanel" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.dashboard.MetricsPanel" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _stats: GlobalStats;

    _statsSetExternally: boolean;

    public gui_dashboard_MetricsPanel_stats_RoutingId: number;

    public constructor() {
        if (this._stats === undefined) { this._stats = null; }
        this._statsSetExternally = false;
        if (this.gui_dashboard_MetricsPanel_stats_RoutingId === undefined) { this.gui_dashboard_MetricsPanel_stats_RoutingId = null; }
    }

    public getStats(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        return this._stats;
    }

    private getStatsForAngular__CachedResult: GlobalStats = undefined;
    public getStatsForAngular__ChangeDetection(): GlobalStats {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatsForAngular__CachedResult === undefined) {
            this.getStatsForAngular__CachedResult = null;
            this.getStatsForAngular__update();
        }
        return this.getStatsForAngular__CachedResult;
    }

    public getStatsForAngular__update(): void {
        
        Promise.resolve(this.getStatsForAngular(
            this.createDomainObserverRegisterFunction('getStatsForAngular__update' + this.computeHash([]), () => this.getStatsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatsForAngular__update' + this.computeHash([]), () => this.getStatsForAngular__update())
        )).then(__v => this.getStatsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        return __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats"));
    }

    public notifyStatsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_stats", "gui.dashboard.MetricsPanel" + this.uniqueIdentifier);
        this.getStatsForAngular__update();
    }

    public setStats(val: GlobalStats) {
        this._statsSetExternally = true;
        this._stats = val;
        this.notifyStatsObservers();
    }

    setStatsInternal(val: GlobalStats) {
        this._stats = val;
    }

    public getHealthTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Health score";
        return val_$;
    }

    private getHealthTitleValueForAngular__CachedResult: string = undefined;
    public getHealthTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthTitleValueForAngular__CachedResult === undefined) {
            this.getHealthTitleValueForAngular__CachedResult = null;
            this.getHealthTitleValueForAngular__update();
        }
        return this.getHealthTitleValueForAngular__CachedResult;
    }

    public getHealthTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthTitleValueForAngular__update' + this.computeHash([]), () => this.getHealthTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthTitleValueForAngular__update' + this.computeHash([]), () => this.getHealthTitleValueForAngular__update())
        )).then(__v => this.getHealthTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isUnknownHealth(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHealthText(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHealthUnknownValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getHealthText(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHealthUnknownValueForAngular__CachedResult: string = undefined;
    public getHealthUnknownValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthUnknownValueForAngular__CachedResult === undefined) {
            this.getHealthUnknownValueForAngular__CachedResult = null;
            this.getHealthUnknownValueForAngular__update();
        }
        return this.getHealthUnknownValueForAngular__CachedResult;
    }

    public getHealthUnknownValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthUnknownValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthUnknownValueForAngular__update' + this.computeHash([]), () => this.getHealthUnknownValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthUnknownValueForAngular__update' + this.computeHash([]), () => this.getHealthUnknownValueForAngular__update())
        )).then(__v => this.getHealthUnknownValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthUnknownValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthUnknownValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isUnknownHealth(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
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

    public isHighHealth(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHealthHighValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getHealthText(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHealthHighValueForAngular__CachedResult: string = undefined;
    public getHealthHighValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthHighValueForAngular__CachedResult === undefined) {
            this.getHealthHighValueForAngular__CachedResult = null;
            this.getHealthHighValueForAngular__update();
        }
        return this.getHealthHighValueForAngular__CachedResult;
    }

    public getHealthHighValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthHighValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthHighValueForAngular__update' + this.computeHash([]), () => this.getHealthHighValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthHighValueForAngular__update' + this.computeHash([]), () => this.getHealthHighValueForAngular__update())
        )).then(__v => this.getHealthHighValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthHighValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthHighValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isHighHealth(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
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

    public isMiddleHealth(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHealthMiddleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getHealthText(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHealthMiddleValueForAngular__CachedResult: string = undefined;
    public getHealthMiddleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthMiddleValueForAngular__CachedResult === undefined) {
            this.getHealthMiddleValueForAngular__CachedResult = null;
            this.getHealthMiddleValueForAngular__update();
        }
        return this.getHealthMiddleValueForAngular__CachedResult;
    }

    public getHealthMiddleValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthMiddleValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthMiddleValueForAngular__update' + this.computeHash([]), () => this.getHealthMiddleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthMiddleValueForAngular__update' + this.computeHash([]), () => this.getHealthMiddleValueForAngular__update())
        )).then(__v => this.getHealthMiddleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthMiddleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthMiddleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isMiddleHealth(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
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

    public isLowHealth(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getHealthLowValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getHealthText(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHealthLowValueForAngular__CachedResult: string = undefined;
    public getHealthLowValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthLowValueForAngular__CachedResult === undefined) {
            this.getHealthLowValueForAngular__CachedResult = null;
            this.getHealthLowValueForAngular__update();
        }
        return this.getHealthLowValueForAngular__CachedResult;
    }

    public getHealthLowValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthLowValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthLowValueForAngular__update' + this.computeHash([]), () => this.getHealthLowValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthLowValueForAngular__update' + this.computeHash([]), () => this.getHealthLowValueForAngular__update())
        )).then(__v => this.getHealthLowValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthLowValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthLowValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isLowHealth(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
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

    public getHealthAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthAreaHeightForAngular__CachedResult: string = undefined;
    public getHealthAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthAreaHeightForAngular__CachedResult === undefined) {
            this.getHealthAreaHeightForAngular__CachedResult = null;
            this.getHealthAreaHeightForAngular__update();
        }
        return this.getHealthAreaHeightForAngular__CachedResult;
    }

    public getHealthAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthAreaHeightForAngular__update' + this.computeHash([]), () => this.getHealthAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthAreaHeightForAngular__update' + this.computeHash([]), () => this.getHealthAreaHeightForAngular__update())
        )).then(__v => this.getHealthAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthTileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getHealthTileWidthForAngular__CachedResult: string = undefined;
    public getHealthTileWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthTileWidthForAngular__CachedResult === undefined) {
            this.getHealthTileWidthForAngular__CachedResult = null;
            this.getHealthTileWidthForAngular__update();
        }
        return this.getHealthTileWidthForAngular__CachedResult;
    }

    public getHealthTileWidthForAngular__update(): void {
        
        Promise.resolve(this.getHealthTileWidthForAngular(
            this.createDomainObserverRegisterFunction('getHealthTileWidthForAngular__update' + this.computeHash([]), () => this.getHealthTileWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthTileWidthForAngular__update' + this.computeHash([]), () => this.getHealthTileWidthForAngular__update())
        )).then(__v => this.getHealthTileWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthTileWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthTileWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthTileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthTileHeightForAngular__CachedResult: string = undefined;
    public getHealthTileHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthTileHeightForAngular__CachedResult === undefined) {
            this.getHealthTileHeightForAngular__CachedResult = null;
            this.getHealthTileHeightForAngular__update();
        }
        return this.getHealthTileHeightForAngular__CachedResult;
    }

    public getHealthTileHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthTileHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthTileHeightForAngular__update' + this.computeHash([]), () => this.getHealthTileHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthTileHeightForAngular__update' + this.computeHash([]), () => this.getHealthTileHeightForAngular__update())
        )).then(__v => this.getHealthTileHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthTileHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthTileHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2TitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "CO2 emissions";
        return val_$;
    }

    private getCo2TitleValueForAngular__CachedResult: string = undefined;
    public getCo2TitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2TitleValueForAngular__CachedResult === undefined) {
            this.getCo2TitleValueForAngular__CachedResult = null;
            this.getCo2TitleValueForAngular__update();
        }
        return this.getCo2TitleValueForAngular__CachedResult;
    }

    public getCo2TitleValueForAngular__update(): void {
        
        Promise.resolve(this.getCo2TitleValueForAngular(
            this.createDomainObserverRegisterFunction('getCo2TitleValueForAngular__update' + this.computeHash([]), () => this.getCo2TitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2TitleValueForAngular__update' + this.computeHash([]), () => this.getCo2TitleValueForAngular__update())
        )).then(__v => this.getCo2TitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2TitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2TitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2Text(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getCo2ValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getCo2Text(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getCo2ValueValueForAngular__CachedResult: string = undefined;
    public getCo2ValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2ValueValueForAngular__CachedResult === undefined) {
            this.getCo2ValueValueForAngular__CachedResult = null;
            this.getCo2ValueValueForAngular__update();
        }
        return this.getCo2ValueValueForAngular__CachedResult;
    }

    public getCo2ValueValueForAngular__update(): void {
        
        Promise.resolve(this.getCo2ValueValueForAngular(
            this.createDomainObserverRegisterFunction('getCo2ValueValueForAngular__update' + this.computeHash([]), () => this.getCo2ValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2ValueValueForAngular__update' + this.computeHash([]), () => this.getCo2ValueValueForAngular__update())
        )).then(__v => this.getCo2ValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2ValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2ValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2TileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getCo2TileWidthForAngular__CachedResult: string = undefined;
    public getCo2TileWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2TileWidthForAngular__CachedResult === undefined) {
            this.getCo2TileWidthForAngular__CachedResult = null;
            this.getCo2TileWidthForAngular__update();
        }
        return this.getCo2TileWidthForAngular__CachedResult;
    }

    public getCo2TileWidthForAngular__update(): void {
        
        Promise.resolve(this.getCo2TileWidthForAngular(
            this.createDomainObserverRegisterFunction('getCo2TileWidthForAngular__update' + this.computeHash([]), () => this.getCo2TileWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2TileWidthForAngular__update' + this.computeHash([]), () => this.getCo2TileWidthForAngular__update())
        )).then(__v => this.getCo2TileWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2TileWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2TileWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2TileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getCo2TileHeightForAngular__CachedResult: string = undefined;
    public getCo2TileHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2TileHeightForAngular__CachedResult === undefined) {
            this.getCo2TileHeightForAngular__CachedResult = null;
            this.getCo2TileHeightForAngular__update();
        }
        return this.getCo2TileHeightForAngular__CachedResult;
    }

    public getCo2TileHeightForAngular__update(): void {
        
        Promise.resolve(this.getCo2TileHeightForAngular(
            this.createDomainObserverRegisterFunction('getCo2TileHeightForAngular__update' + this.computeHash([]), () => this.getCo2TileHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2TileHeightForAngular__update' + this.computeHash([]), () => this.getCo2TileHeightForAngular__update())
        )).then(__v => this.getCo2TileHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2TileHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2TileHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy consumption";
        return val_$;
    }

    private getEnergyTitleValueForAngular__CachedResult: string = undefined;
    public getEnergyTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTitleValueForAngular__CachedResult === undefined) {
            this.getEnergyTitleValueForAngular__CachedResult = null;
            this.getEnergyTitleValueForAngular__update();
        }
        return this.getEnergyTitleValueForAngular__CachedResult;
    }

    public getEnergyTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getEnergyTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTitleValueForAngular__update' + this.computeHash([]), () => this.getEnergyTitleValueForAngular__update())
        )).then(__v => this.getEnergyTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyText(val_$_$0: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getEnergyValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getEnergyText(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getEnergyValueValueForAngular__CachedResult: string = undefined;
    public getEnergyValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyValueValueForAngular__CachedResult === undefined) {
            this.getEnergyValueValueForAngular__CachedResult = null;
            this.getEnergyValueValueForAngular__update();
        }
        return this.getEnergyValueValueForAngular__CachedResult;
    }

    public getEnergyValueValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyValueValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyValueValueForAngular__update' + this.computeHash([]), () => this.getEnergyValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyValueValueForAngular__update' + this.computeHash([]), () => this.getEnergyValueValueForAngular__update())
        )).then(__v => this.getEnergyValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getEnergyTileWidthForAngular__CachedResult: string = undefined;
    public getEnergyTileWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTileWidthForAngular__CachedResult === undefined) {
            this.getEnergyTileWidthForAngular__CachedResult = null;
            this.getEnergyTileWidthForAngular__update();
        }
        return this.getEnergyTileWidthForAngular__CachedResult;
    }

    public getEnergyTileWidthForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTileWidthForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTileWidthForAngular__update' + this.computeHash([]), () => this.getEnergyTileWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTileWidthForAngular__update' + this.computeHash([]), () => this.getEnergyTileWidthForAngular__update())
        )).then(__v => this.getEnergyTileWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTileWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTileWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getEnergyTileHeightForAngular__CachedResult: string = undefined;
    public getEnergyTileHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTileHeightForAngular__CachedResult === undefined) {
            this.getEnergyTileHeightForAngular__CachedResult = null;
            this.getEnergyTileHeightForAngular__update();
        }
        return this.getEnergyTileHeightForAngular__CachedResult;
    }

    public getEnergyTileHeightForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTileHeightForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTileHeightForAngular__update' + this.computeHash([]), () => this.getEnergyTileHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTileHeightForAngular__update' + this.computeHash([]), () => this.getEnergyTileHeightForAngular__update())
        )).then(__v => this.getEnergyTileHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTileHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTileHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMetricsRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMetricsRowHeightForAngular__CachedResult: string = undefined;
    public getMetricsRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsRowHeightForAngular__CachedResult === undefined) {
            this.getMetricsRowHeightForAngular__CachedResult = null;
            this.getMetricsRowHeightForAngular__update();
        }
        return this.getMetricsRowHeightForAngular__CachedResult;
    }

    public getMetricsRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getMetricsRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getMetricsRowHeightForAngular__update' + this.computeHash([]), () => this.getMetricsRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsRowHeightForAngular__update' + this.computeHash([]), () => this.getMetricsRowHeightForAngular__update())
        )).then(__v => this.getMetricsRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMetricsRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getMetricsRowWrapForAngular__CachedResult: string = undefined;
    public getMetricsRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsRowWrapForAngular__CachedResult === undefined) {
            this.getMetricsRowWrapForAngular__CachedResult = null;
            this.getMetricsRowWrapForAngular__update();
        }
        return this.getMetricsRowWrapForAngular__CachedResult;
    }

    public getMetricsRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getMetricsRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getMetricsRowWrapForAngular__update' + this.computeHash([]), () => this.getMetricsRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsRowWrapForAngular__update' + this.computeHash([]), () => this.getMetricsRowWrapForAngular__update())
        )).then(__v => this.getMetricsRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMetricsRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMetricsRowColGapForAngular__CachedResult: string = undefined;
    public getMetricsRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsRowColGapForAngular__CachedResult === undefined) {
            this.getMetricsRowColGapForAngular__CachedResult = null;
            this.getMetricsRowColGapForAngular__update();
        }
        return this.getMetricsRowColGapForAngular__CachedResult;
    }

    public getMetricsRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getMetricsRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getMetricsRowColGapForAngular__update' + this.computeHash([]), () => this.getMetricsRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsRowColGapForAngular__update' + this.computeHash([]), () => this.getMetricsRowColGapForAngular__update())
        )).then(__v => this.getMetricsRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMetricsRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getMetricsRowRowGapForAngular__CachedResult: string = undefined;
    public getMetricsRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsRowRowGapForAngular__CachedResult === undefined) {
            this.getMetricsRowRowGapForAngular__CachedResult = null;
            this.getMetricsRowRowGapForAngular__update();
        }
        return this.getMetricsRowRowGapForAngular__CachedResult;
    }

    public getMetricsRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getMetricsRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getMetricsRowRowGapForAngular__update' + this.computeHash([]), () => this.getMetricsRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsRowRowGapForAngular__update' + this.computeHash([]), () => this.getMetricsRowRowGapForAngular__update())
        )).then(__v => this.getMetricsRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initStats() {
        if (!this._statsSetExternally){
            if (this.gui_dashboard_MetricsPanel_stats_RoutingId != null){
                this.setStatsInternal((await DtpsManager.getGlobalStatsSure(this.gui_dashboard_MetricsPanel_stats_RoutingId)));
            } else {
                this.setStatsInternal((await DtpsManager.globalStatsBuilder()));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initStats();
    }

    public destroy() {
    }
}
MetricsPanelTOP["__class"] = "gui.dashboard.MetricsPanelTOP";



