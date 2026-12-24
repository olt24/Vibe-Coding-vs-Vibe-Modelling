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
export abstract class StatisticsPanelTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = StatisticsPanelTOP.nextId++;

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
            let hash: number = StatisticsPanelTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.dashboard.StatisticsPanel" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.dashboard.StatisticsPanel" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _stats: GlobalStats;

    _statsSetExternally: boolean;

    public gui_dashboard_StatisticsPanel_stats_RoutingId: number;

    public constructor() {
        if (this._stats === undefined) { this._stats = null; }
        this._statsSetExternally = false;
        if (this.gui_dashboard_StatisticsPanel_stats_RoutingId === undefined) { this.gui_dashboard_StatisticsPanel_stats_RoutingId = null; }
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
        
        ComponentObserverManager.callStateVariableObserver("_stats", "gui.dashboard.StatisticsPanel" + this.uniqueIdentifier);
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

    public getHealthLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Health score";
        return val_$;
    }

    private getHealthLabelValueForAngular__CachedResult: string = undefined;
    public getHealthLabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthLabelValueForAngular__CachedResult === undefined) {
            this.getHealthLabelValueForAngular__CachedResult = null;
            this.getHealthLabelValueForAngular__update();
        }
        return this.getHealthLabelValueForAngular__CachedResult;
    }

    public getHealthLabelValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthLabelValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthLabelValueForAngular__update' + this.computeHash([]), () => this.getHealthLabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthLabelValueForAngular__update' + this.computeHash([]), () => this.getHealthLabelValueForAngular__update())
        )).then(__v => this.getHealthLabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthLabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthLabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthLabelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getHealthLabelHeightForAngular__CachedResult: string = undefined;
    public getHealthLabelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthLabelHeightForAngular__CachedResult === undefined) {
            this.getHealthLabelHeightForAngular__CachedResult = null;
            this.getHealthLabelHeightForAngular__update();
        }
        return this.getHealthLabelHeightForAngular__CachedResult;
    }

    public getHealthLabelHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthLabelHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthLabelHeightForAngular__update' + this.computeHash([]), () => this.getHealthLabelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthLabelHeightForAngular__update' + this.computeHash([]), () => this.getHealthLabelHeightForAngular__update())
        )).then(__v => this.getHealthLabelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthLabelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthLabelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isUnknown(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getUnknownValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "N/A";
        return val_$;
    }

    private getUnknownValueValueForAngular__CachedResult: string = undefined;
    public getUnknownValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnknownValueValueForAngular__CachedResult === undefined) {
            this.getUnknownValueValueForAngular__CachedResult = null;
            this.getUnknownValueValueForAngular__update();
        }
        return this.getUnknownValueValueForAngular__CachedResult;
    }

    public getUnknownValueValueForAngular__update(): void {
        
        Promise.resolve(this.getUnknownValueValueForAngular(
            this.createDomainObserverRegisterFunction('getUnknownValueValueForAngular__update' + this.computeHash([]), () => this.getUnknownValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnknownValueValueForAngular__update' + this.computeHash([]), () => this.getUnknownValueValueForAngular__update())
        )).then(__v => this.getUnknownValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnknownValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnknownValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getUnknownValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getUnknownValueHeightForAngular__CachedResult: string = undefined;
    public getUnknownValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getUnknownValueHeightForAngular__CachedResult === undefined) {
            this.getUnknownValueHeightForAngular__CachedResult = null;
            this.getUnknownValueHeightForAngular__update();
        }
        return this.getUnknownValueHeightForAngular__CachedResult;
    }

    public getUnknownValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getUnknownValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getUnknownValueHeightForAngular__update' + this.computeHash([]), () => this.getUnknownValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getUnknownValueHeightForAngular__update' + this.computeHash([]), () => this.getUnknownValueHeightForAngular__update())
        )).then(__v => this.getUnknownValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getUnknownValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getUnknownValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthUnknownHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthUnknownHeightForAngular__CachedResult: string = undefined;
    public getHealthUnknownHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthUnknownHeightForAngular__CachedResult === undefined) {
            this.getHealthUnknownHeightForAngular__CachedResult = null;
            this.getHealthUnknownHeightForAngular__update();
        }
        return this.getHealthUnknownHeightForAngular__CachedResult;
    }

    public getHealthUnknownHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthUnknownHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthUnknownHeightForAngular__update' + this.computeHash([]), () => this.getHealthUnknownHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthUnknownHeightForAngular__update' + this.computeHash([]), () => this.getHealthUnknownHeightForAngular__update())
        )).then(__v => this.getHealthUnknownHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthUnknownHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthUnknownHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        return this.isUnknown(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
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

    public isGood(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public percent(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getGoodValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        const val_$: string = this.percent(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGoodValueValueForAngular__CachedResult: string = undefined;
    public getGoodValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoodValueValueForAngular__CachedResult === undefined) {
            this.getGoodValueValueForAngular__CachedResult = null;
            this.getGoodValueValueForAngular__update();
        }
        return this.getGoodValueValueForAngular__CachedResult;
    }

    public getGoodValueValueForAngular__update(): void {
        
        Promise.resolve(this.getGoodValueValueForAngular(
            this.createDomainObserverRegisterFunction('getGoodValueValueForAngular__update' + this.computeHash([]), () => this.getGoodValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoodValueValueForAngular__update' + this.computeHash([]), () => this.getGoodValueValueForAngular__update())
        )).then(__v => this.getGoodValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoodValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoodValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoodValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGoodValueHeightForAngular__CachedResult: string = undefined;
    public getGoodValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoodValueHeightForAngular__CachedResult === undefined) {
            this.getGoodValueHeightForAngular__CachedResult = null;
            this.getGoodValueHeightForAngular__update();
        }
        return this.getGoodValueHeightForAngular__CachedResult;
    }

    public getGoodValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getGoodValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getGoodValueHeightForAngular__update' + this.computeHash([]), () => this.getGoodValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoodValueHeightForAngular__update' + this.computeHash([]), () => this.getGoodValueHeightForAngular__update())
        )).then(__v => this.getGoodValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoodValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoodValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoodBandValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Good (80 % and above)";
        return val_$;
    }

    private getGoodBandValueForAngular__CachedResult: string = undefined;
    public getGoodBandValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoodBandValueForAngular__CachedResult === undefined) {
            this.getGoodBandValueForAngular__CachedResult = null;
            this.getGoodBandValueForAngular__update();
        }
        return this.getGoodBandValueForAngular__CachedResult;
    }

    public getGoodBandValueForAngular__update(): void {
        
        Promise.resolve(this.getGoodBandValueForAngular(
            this.createDomainObserverRegisterFunction('getGoodBandValueForAngular__update' + this.computeHash([]), () => this.getGoodBandValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoodBandValueForAngular__update' + this.computeHash([]), () => this.getGoodBandValueForAngular__update())
        )).then(__v => this.getGoodBandValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoodBandValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoodBandValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGoodBandHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getGoodBandHeightForAngular__CachedResult: string = undefined;
    public getGoodBandHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGoodBandHeightForAngular__CachedResult === undefined) {
            this.getGoodBandHeightForAngular__CachedResult = null;
            this.getGoodBandHeightForAngular__update();
        }
        return this.getGoodBandHeightForAngular__CachedResult;
    }

    public getGoodBandHeightForAngular__update(): void {
        
        Promise.resolve(this.getGoodBandHeightForAngular(
            this.createDomainObserverRegisterFunction('getGoodBandHeightForAngular__update' + this.computeHash([]), () => this.getGoodBandHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGoodBandHeightForAngular__update' + this.computeHash([]), () => this.getGoodBandHeightForAngular__update())
        )).then(__v => this.getGoodBandHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGoodBandHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGoodBandHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthGoodHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthGoodHeightForAngular__CachedResult: string = undefined;
    public getHealthGoodHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthGoodHeightForAngular__CachedResult === undefined) {
            this.getHealthGoodHeightForAngular__CachedResult = null;
            this.getHealthGoodHeightForAngular__update();
        }
        return this.getHealthGoodHeightForAngular__CachedResult;
    }

    public getHealthGoodHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthGoodHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthGoodHeightForAngular__update' + this.computeHash([]), () => this.getHealthGoodHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthGoodHeightForAngular__update' + this.computeHash([]), () => this.getHealthGoodHeightForAngular__update())
        )).then(__v => this.getHealthGoodHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthGoodHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthGoodHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        return this.isGood(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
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

    public isFair(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getFairValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        const val_$: string = this.percent(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getFairValueValueForAngular__CachedResult: string = undefined;
    public getFairValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFairValueValueForAngular__CachedResult === undefined) {
            this.getFairValueValueForAngular__CachedResult = null;
            this.getFairValueValueForAngular__update();
        }
        return this.getFairValueValueForAngular__CachedResult;
    }

    public getFairValueValueForAngular__update(): void {
        
        Promise.resolve(this.getFairValueValueForAngular(
            this.createDomainObserverRegisterFunction('getFairValueValueForAngular__update' + this.computeHash([]), () => this.getFairValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFairValueValueForAngular__update' + this.computeHash([]), () => this.getFairValueValueForAngular__update())
        )).then(__v => this.getFairValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFairValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFairValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFairValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getFairValueHeightForAngular__CachedResult: string = undefined;
    public getFairValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFairValueHeightForAngular__CachedResult === undefined) {
            this.getFairValueHeightForAngular__CachedResult = null;
            this.getFairValueHeightForAngular__update();
        }
        return this.getFairValueHeightForAngular__CachedResult;
    }

    public getFairValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getFairValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getFairValueHeightForAngular__update' + this.computeHash([]), () => this.getFairValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFairValueHeightForAngular__update' + this.computeHash([]), () => this.getFairValueHeightForAngular__update())
        )).then(__v => this.getFairValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFairValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFairValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFairBandValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Fair (50 to 79 %)";
        return val_$;
    }

    private getFairBandValueForAngular__CachedResult: string = undefined;
    public getFairBandValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFairBandValueForAngular__CachedResult === undefined) {
            this.getFairBandValueForAngular__CachedResult = null;
            this.getFairBandValueForAngular__update();
        }
        return this.getFairBandValueForAngular__CachedResult;
    }

    public getFairBandValueForAngular__update(): void {
        
        Promise.resolve(this.getFairBandValueForAngular(
            this.createDomainObserverRegisterFunction('getFairBandValueForAngular__update' + this.computeHash([]), () => this.getFairBandValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFairBandValueForAngular__update' + this.computeHash([]), () => this.getFairBandValueForAngular__update())
        )).then(__v => this.getFairBandValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFairBandValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFairBandValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFairBandHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getFairBandHeightForAngular__CachedResult: string = undefined;
    public getFairBandHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFairBandHeightForAngular__CachedResult === undefined) {
            this.getFairBandHeightForAngular__CachedResult = null;
            this.getFairBandHeightForAngular__update();
        }
        return this.getFairBandHeightForAngular__CachedResult;
    }

    public getFairBandHeightForAngular__update(): void {
        
        Promise.resolve(this.getFairBandHeightForAngular(
            this.createDomainObserverRegisterFunction('getFairBandHeightForAngular__update' + this.computeHash([]), () => this.getFairBandHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFairBandHeightForAngular__update' + this.computeHash([]), () => this.getFairBandHeightForAngular__update())
        )).then(__v => this.getFairBandHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFairBandHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFairBandHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthFairHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthFairHeightForAngular__CachedResult: string = undefined;
    public getHealthFairHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthFairHeightForAngular__CachedResult === undefined) {
            this.getHealthFairHeightForAngular__CachedResult = null;
            this.getHealthFairHeightForAngular__update();
        }
        return this.getHealthFairHeightForAngular__CachedResult;
    }

    public getHealthFairHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthFairHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthFairHeightForAngular__update' + this.computeHash([]), () => this.getHealthFairHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthFairHeightForAngular__update' + this.computeHash([]), () => this.getHealthFairHeightForAngular__update())
        )).then(__v => this.getHealthFairHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthFairHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthFairHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        return this.isFair(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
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

    public isPoor(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getPoorValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        const val_$: string = this.percent(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPoorValueValueForAngular__CachedResult: string = undefined;
    public getPoorValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPoorValueValueForAngular__CachedResult === undefined) {
            this.getPoorValueValueForAngular__CachedResult = null;
            this.getPoorValueValueForAngular__update();
        }
        return this.getPoorValueValueForAngular__CachedResult;
    }

    public getPoorValueValueForAngular__update(): void {
        
        Promise.resolve(this.getPoorValueValueForAngular(
            this.createDomainObserverRegisterFunction('getPoorValueValueForAngular__update' + this.computeHash([]), () => this.getPoorValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPoorValueValueForAngular__update' + this.computeHash([]), () => this.getPoorValueValueForAngular__update())
        )).then(__v => this.getPoorValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPoorValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPoorValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPoorValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPoorValueHeightForAngular__CachedResult: string = undefined;
    public getPoorValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPoorValueHeightForAngular__CachedResult === undefined) {
            this.getPoorValueHeightForAngular__CachedResult = null;
            this.getPoorValueHeightForAngular__update();
        }
        return this.getPoorValueHeightForAngular__CachedResult;
    }

    public getPoorValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getPoorValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getPoorValueHeightForAngular__update' + this.computeHash([]), () => this.getPoorValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPoorValueHeightForAngular__update' + this.computeHash([]), () => this.getPoorValueHeightForAngular__update())
        )).then(__v => this.getPoorValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPoorValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPoorValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPoorBandValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Poor (below 50 %)";
        return val_$;
    }

    private getPoorBandValueForAngular__CachedResult: string = undefined;
    public getPoorBandValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPoorBandValueForAngular__CachedResult === undefined) {
            this.getPoorBandValueForAngular__CachedResult = null;
            this.getPoorBandValueForAngular__update();
        }
        return this.getPoorBandValueForAngular__CachedResult;
    }

    public getPoorBandValueForAngular__update(): void {
        
        Promise.resolve(this.getPoorBandValueForAngular(
            this.createDomainObserverRegisterFunction('getPoorBandValueForAngular__update' + this.computeHash([]), () => this.getPoorBandValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPoorBandValueForAngular__update' + this.computeHash([]), () => this.getPoorBandValueForAngular__update())
        )).then(__v => this.getPoorBandValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPoorBandValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPoorBandValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPoorBandHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPoorBandHeightForAngular__CachedResult: string = undefined;
    public getPoorBandHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPoorBandHeightForAngular__CachedResult === undefined) {
            this.getPoorBandHeightForAngular__CachedResult = null;
            this.getPoorBandHeightForAngular__update();
        }
        return this.getPoorBandHeightForAngular__CachedResult;
    }

    public getPoorBandHeightForAngular__update(): void {
        
        Promise.resolve(this.getPoorBandHeightForAngular(
            this.createDomainObserverRegisterFunction('getPoorBandHeightForAngular__update' + this.computeHash([]), () => this.getPoorBandHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPoorBandHeightForAngular__update' + this.computeHash([]), () => this.getPoorBandHeightForAngular__update())
        )).then(__v => this.getPoorBandHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPoorBandHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPoorBandHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthPoorHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthPoorHeightForAngular__CachedResult: string = undefined;
    public getHealthPoorHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthPoorHeightForAngular__CachedResult === undefined) {
            this.getHealthPoorHeightForAngular__CachedResult = null;
            this.getHealthPoorHeightForAngular__update();
        }
        return this.getHealthPoorHeightForAngular__CachedResult;
    }

    public getHealthPoorHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthPoorHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthPoorHeightForAngular__update' + this.computeHash([]), () => this.getHealthPoorHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthPoorHeightForAngular__update' + this.computeHash([]), () => this.getHealthPoorHeightForAngular__update())
        )).then(__v => this.getHealthPoorHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthPoorHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthPoorHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        return this.isPoor(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getHealthScore(), __regObsToDomainObj, __regObsToStateVar);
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

    public getHealthTileRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getHealthTileRowGapForAngular__CachedResult: string = undefined;
    public getHealthTileRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthTileRowGapForAngular__CachedResult === undefined) {
            this.getHealthTileRowGapForAngular__CachedResult = null;
            this.getHealthTileRowGapForAngular__update();
        }
        return this.getHealthTileRowGapForAngular__CachedResult;
    }

    public getHealthTileRowGapForAngular__update(): void {
        
        Promise.resolve(this.getHealthTileRowGapForAngular(
            this.createDomainObserverRegisterFunction('getHealthTileRowGapForAngular__update' + this.computeHash([]), () => this.getHealthTileRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthTileRowGapForAngular__update' + this.computeHash([]), () => this.getHealthTileRowGapForAngular__update())
        )).then(__v => this.getHealthTileRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthTileRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthTileRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthTileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getCo2LabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "CO2 total";
        return val_$;
    }

    private getCo2LabelValueForAngular__CachedResult: string = undefined;
    public getCo2LabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2LabelValueForAngular__CachedResult === undefined) {
            this.getCo2LabelValueForAngular__CachedResult = null;
            this.getCo2LabelValueForAngular__update();
        }
        return this.getCo2LabelValueForAngular__CachedResult;
    }

    public getCo2LabelValueForAngular__update(): void {
        
        Promise.resolve(this.getCo2LabelValueForAngular(
            this.createDomainObserverRegisterFunction('getCo2LabelValueForAngular__update' + this.computeHash([]), () => this.getCo2LabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2LabelValueForAngular__update' + this.computeHash([]), () => this.getCo2LabelValueForAngular__update())
        )).then(__v => this.getCo2LabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2LabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2LabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2LabelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getCo2LabelHeightForAngular__CachedResult: string = undefined;
    public getCo2LabelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2LabelHeightForAngular__CachedResult === undefined) {
            this.getCo2LabelHeightForAngular__CachedResult = null;
            this.getCo2LabelHeightForAngular__update();
        }
        return this.getCo2LabelHeightForAngular__CachedResult;
    }

    public getCo2LabelHeightForAngular__update(): void {
        
        Promise.resolve(this.getCo2LabelHeightForAngular(
            this.createDomainObserverRegisterFunction('getCo2LabelHeightForAngular__update' + this.computeHash([]), () => this.getCo2LabelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2LabelHeightForAngular__update' + this.computeHash([]), () => this.getCo2LabelHeightForAngular__update())
        )).then(__v => this.getCo2LabelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2LabelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2LabelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public grams(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getCo2ValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        const val_$: string = this.grams(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getTotalCo2Emissions(), __regObsToDomainObj, __regObsToStateVar);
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

    public getCo2ValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getCo2ValueHeightForAngular__CachedResult: string = undefined;
    public getCo2ValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2ValueHeightForAngular__CachedResult === undefined) {
            this.getCo2ValueHeightForAngular__CachedResult = null;
            this.getCo2ValueHeightForAngular__update();
        }
        return this.getCo2ValueHeightForAngular__CachedResult;
    }

    public getCo2ValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getCo2ValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getCo2ValueHeightForAngular__update' + this.computeHash([]), () => this.getCo2ValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2ValueHeightForAngular__update' + this.computeHash([]), () => this.getCo2ValueHeightForAngular__update())
        )).then(__v => this.getCo2ValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2ValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2ValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2TileRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getCo2TileRowGapForAngular__CachedResult: string = undefined;
    public getCo2TileRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2TileRowGapForAngular__CachedResult === undefined) {
            this.getCo2TileRowGapForAngular__CachedResult = null;
            this.getCo2TileRowGapForAngular__update();
        }
        return this.getCo2TileRowGapForAngular__CachedResult;
    }

    public getCo2TileRowGapForAngular__update(): void {
        
        Promise.resolve(this.getCo2TileRowGapForAngular(
            this.createDomainObserverRegisterFunction('getCo2TileRowGapForAngular__update' + this.computeHash([]), () => this.getCo2TileRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2TileRowGapForAngular__update' + this.computeHash([]), () => this.getCo2TileRowGapForAngular__update())
        )).then(__v => this.getCo2TileRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2TileRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2TileRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2TileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getEnergyLabelValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Energy total";
        return val_$;
    }

    private getEnergyLabelValueForAngular__CachedResult: string = undefined;
    public getEnergyLabelValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyLabelValueForAngular__CachedResult === undefined) {
            this.getEnergyLabelValueForAngular__CachedResult = null;
            this.getEnergyLabelValueForAngular__update();
        }
        return this.getEnergyLabelValueForAngular__CachedResult;
    }

    public getEnergyLabelValueForAngular__update(): void {
        
        Promise.resolve(this.getEnergyLabelValueForAngular(
            this.createDomainObserverRegisterFunction('getEnergyLabelValueForAngular__update' + this.computeHash([]), () => this.getEnergyLabelValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyLabelValueForAngular__update' + this.computeHash([]), () => this.getEnergyLabelValueForAngular__update())
        )).then(__v => this.getEnergyLabelValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyLabelValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyLabelValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyLabelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEnergyLabelHeightForAngular__CachedResult: string = undefined;
    public getEnergyLabelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyLabelHeightForAngular__CachedResult === undefined) {
            this.getEnergyLabelHeightForAngular__CachedResult = null;
            this.getEnergyLabelHeightForAngular__update();
        }
        return this.getEnergyLabelHeightForAngular__CachedResult;
    }

    public getEnergyLabelHeightForAngular__update(): void {
        
        Promise.resolve(this.getEnergyLabelHeightForAngular(
            this.createDomainObserverRegisterFunction('getEnergyLabelHeightForAngular__update' + this.computeHash([]), () => this.getEnergyLabelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyLabelHeightForAngular__update' + this.computeHash([]), () => this.getEnergyLabelHeightForAngular__update())
        )).then(__v => this.getEnergyLabelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyLabelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyLabelHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public kilowattHours(val_$_$0: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getEnergyValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")) == null){
            return null;
        }
        const val_$: string = this.kilowattHours(__regObsToDomainObj(__regObsToStateVar(this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")).getTotalEnergyConsumption(), __regObsToDomainObj, __regObsToStateVar);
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

    public getEnergyValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getEnergyValueHeightForAngular__CachedResult: string = undefined;
    public getEnergyValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyValueHeightForAngular__CachedResult === undefined) {
            this.getEnergyValueHeightForAngular__CachedResult = null;
            this.getEnergyValueHeightForAngular__update();
        }
        return this.getEnergyValueHeightForAngular__CachedResult;
    }

    public getEnergyValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getEnergyValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getEnergyValueHeightForAngular__update' + this.computeHash([]), () => this.getEnergyValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyValueHeightForAngular__update' + this.computeHash([]), () => this.getEnergyValueHeightForAngular__update())
        )).then(__v => this.getEnergyValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTileRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getEnergyTileRowGapForAngular__CachedResult: string = undefined;
    public getEnergyTileRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyTileRowGapForAngular__CachedResult === undefined) {
            this.getEnergyTileRowGapForAngular__CachedResult = null;
            this.getEnergyTileRowGapForAngular__update();
        }
        return this.getEnergyTileRowGapForAngular__CachedResult;
    }

    public getEnergyTileRowGapForAngular__update(): void {
        
        Promise.resolve(this.getEnergyTileRowGapForAngular(
            this.createDomainObserverRegisterFunction('getEnergyTileRowGapForAngular__update' + this.computeHash([]), () => this.getEnergyTileRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyTileRowGapForAngular__update' + this.computeHash([]), () => this.getEnergyTileRowGapForAngular__update())
        )).then(__v => this.getEnergyTileRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyTileRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyTileRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyTileWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public getStatisticsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getStatisticsWrapForAngular__CachedResult: string = undefined;
    public getStatisticsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsWrapForAngular__CachedResult === undefined) {
            this.getStatisticsWrapForAngular__CachedResult = null;
            this.getStatisticsWrapForAngular__update();
        }
        return this.getStatisticsWrapForAngular__CachedResult;
    }

    public getStatisticsWrapForAngular__update(): void {
        
        Promise.resolve(this.getStatisticsWrapForAngular(
            this.createDomainObserverRegisterFunction('getStatisticsWrapForAngular__update' + this.computeHash([]), () => this.getStatisticsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatisticsWrapForAngular__update' + this.computeHash([]), () => this.getStatisticsWrapForAngular__update())
        )).then(__v => this.getStatisticsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatisticsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatisticsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatisticsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getStatisticsColGapForAngular__CachedResult: string = undefined;
    public getStatisticsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsColGapForAngular__CachedResult === undefined) {
            this.getStatisticsColGapForAngular__CachedResult = null;
            this.getStatisticsColGapForAngular__update();
        }
        return this.getStatisticsColGapForAngular__CachedResult;
    }

    public getStatisticsColGapForAngular__update(): void {
        
        Promise.resolve(this.getStatisticsColGapForAngular(
            this.createDomainObserverRegisterFunction('getStatisticsColGapForAngular__update' + this.computeHash([]), () => this.getStatisticsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatisticsColGapForAngular__update' + this.computeHash([]), () => this.getStatisticsColGapForAngular__update())
        )).then(__v => this.getStatisticsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatisticsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatisticsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatisticsRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getStatisticsRowGapForAngular__CachedResult: string = undefined;
    public getStatisticsRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsRowGapForAngular__CachedResult === undefined) {
            this.getStatisticsRowGapForAngular__CachedResult = null;
            this.getStatisticsRowGapForAngular__update();
        }
        return this.getStatisticsRowGapForAngular__CachedResult;
    }

    public getStatisticsRowGapForAngular__update(): void {
        
        Promise.resolve(this.getStatisticsRowGapForAngular(
            this.createDomainObserverRegisterFunction('getStatisticsRowGapForAngular__update' + this.computeHash([]), () => this.getStatisticsRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatisticsRowGapForAngular__update' + this.computeHash([]), () => this.getStatisticsRowGapForAngular__update())
        )).then(__v => this.getStatisticsRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatisticsRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatisticsRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatisticsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStatisticsHeightForAngular__CachedResult: string = undefined;
    public getStatisticsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsHeightForAngular__CachedResult === undefined) {
            this.getStatisticsHeightForAngular__CachedResult = null;
            this.getStatisticsHeightForAngular__update();
        }
        return this.getStatisticsHeightForAngular__CachedResult;
    }

    public getStatisticsHeightForAngular__update(): void {
        
        Promise.resolve(this.getStatisticsHeightForAngular(
            this.createDomainObserverRegisterFunction('getStatisticsHeightForAngular__update' + this.computeHash([]), () => this.getStatisticsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatisticsHeightForAngular__update' + this.computeHash([]), () => this.getStatisticsHeightForAngular__update())
        )).then(__v => this.getStatisticsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatisticsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatisticsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initStats() {
        if (!this._statsSetExternally){
            if (this.gui_dashboard_StatisticsPanel_stats_RoutingId != null){
                this.setStatsInternal((await DtpsManager.getGlobalStatsSure(this.gui_dashboard_StatisticsPanel_stats_RoutingId)));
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
StatisticsPanelTOP["__class"] = "gui.dashboard.StatisticsPanelTOP";



