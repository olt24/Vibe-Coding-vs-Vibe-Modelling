/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { GlobalStats } from 'dtps/GlobalStats';
import { MachineState } from 'dtps/MachineState';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { GlobalStats_subscribeManagerEvents } from 'dtps/commands/GlobalStats_subscribeManagerEvents';
import { MonitoringMachine_subscribeManagerEvents } from 'dtps/commands/MonitoringMachine_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class DashboardTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = DashboardTOP.nextId++;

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
            let hash: number = DashboardTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.dashboard.Dashboard" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    /*private*/ _stats: Array<GlobalStats>;

    _statsSetExternally: boolean;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._stats === undefined) { this._stats = null; }
        this._statsSetExternally = false;
    }

    public getMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<MonitoringMachine> {
        return this._machines;
    }

    private getMachinesForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getMachinesForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesForAngular__CachedResult === undefined) {
            this.getMachinesForAngular__CachedResult = null;
            this.getMachinesForAngular__update();
        }
        return this.getMachinesForAngular__CachedResult;
    }

    public getMachinesForAngular__update(): void {
        
        Promise.resolve(this.getMachinesForAngular(
            this.createDomainObserverRegisterFunction('getMachinesForAngular__update' + this.computeHash([]), () => this.getMachinesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesForAngular__update' + this.computeHash([]), () => this.getMachinesForAngular__update())
        )).then(__v => this.getMachinesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMachinesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))));
    }

    public notifyMachinesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machines", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.getMachinesForAngular__update();
    }

    public setMachines(val: Array<MonitoringMachine>) {
        this._machinesSetExternally = true;
        this._machines = val;
        this.notifyMachinesObservers();
    }

    setMachinesInternal(val: Array<MonitoringMachine>) {
        this._machines = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getStats(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<GlobalStats> {
        return this._stats;
    }

    private getStatsForAngular__CachedResult: Array<GlobalStats> = undefined;
    public getStatsForAngular__ChangeDetection(): Array<GlobalStats> {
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

    /*private*/ async getStatsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<GlobalStats>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getStats(__regObsToDomainObj, __regObsToStateVar)), "_stats"))));
    }

    public notifyStatsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_stats", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.getStatsForAngular__update();
    }

    public setStats(val: Array<GlobalStats>) {
        this._statsSetExternally = true;
        this._stats = val;
        this.notifyStatsObservers();
    }

    setStatsInternal(val: Array<GlobalStats>) {
        this._stats = val;
    }

    public getViewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Home dashboard";
        return val_$;
    }

    private getViewHeadingValueForAngular__CachedResult: string = undefined;
    public getViewHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingValueForAngular__CachedResult === undefined) {
            this.getViewHeadingValueForAngular__CachedResult = null;
            this.getViewHeadingValueForAngular__update();
        }
        return this.getViewHeadingValueForAngular__CachedResult;
    }

    public getViewHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingValueForAngular__update' + this.computeHash([]), () => this.getViewHeadingValueForAngular__update())
        )).then(__v => this.getViewHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getViewHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getViewHeadingHeightForAngular__CachedResult: string = undefined;
    public getViewHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewHeadingHeightForAngular__CachedResult === undefined) {
            this.getViewHeadingHeightForAngular__CachedResult = null;
            this.getViewHeadingHeightForAngular__update();
        }
        return this.getViewHeadingHeightForAngular__CachedResult;
    }

    public getViewHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getViewHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getViewHeadingHeightForAngular__update())
        )).then(__v => this.getViewHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatisticsPanelStats(s: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        __regObsToDomainObj(s);
        if (false){
            return null;
        }
        const val_$: GlobalStats = s;
        return val_$;
    }

    private getStatisticsPanelStatsForAngular__CachedResult: ManyKeysMap<any, GlobalStats> = new ManyKeysMap()
    public getStatisticsPanelStatsForAngular__ChangeDetection(s: GlobalStats): GlobalStats {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsPanelStatsForAngular__CachedResult.get([s.getGemId()]) === undefined) {
            this.getStatisticsPanelStatsForAngular__CachedResult.set([s.getGemId()], null);
            this.getStatisticsPanelStatsForAngular__update(s);
        }
        return this.getStatisticsPanelStatsForAngular__CachedResult.get([s.getGemId()]);
    }

    public getStatisticsPanelStatsForAngular__update(s: GlobalStats): void {
        
        Promise.resolve(this.getStatisticsPanelStatsForAngular(s,
            this.createDomainObserverRegisterFunction('getStatisticsPanelStatsForAngular__update' + this.computeHash([s]), () => this.getStatisticsPanelStatsForAngular__update(s)),
            this.createStateVarObserverRegisterFunction('getStatisticsPanelStatsForAngular__update' + this.computeHash([s]), () => this.getStatisticsPanelStatsForAngular__update(s))
        )).then(__v => this.getStatisticsPanelStatsForAngular__CachedResult.set([s.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStatisticsPanelStatsForAngular(s: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        __regObsToDomainObj(s);
        return __regObsToDomainObj(this.getStatisticsPanelStats(s, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<GlobalStats>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getStats(__regObsToDomainObj, __regObsToStateVar), "_stats")));
    }

    private getIt1IterableForAngular__CachedResult: Array<GlobalStats> = undefined;
    public getIt1IterableForAngular__ChangeDetection(): Array<GlobalStats> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<GlobalStats>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getMetricsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMetricsHeightForAngular__CachedResult: string = undefined;
    public getMetricsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsHeightForAngular__CachedResult === undefined) {
            this.getMetricsHeightForAngular__CachedResult = null;
            this.getMetricsHeightForAngular__update();
        }
        return this.getMetricsHeightForAngular__CachedResult;
    }

    public getMetricsHeightForAngular__update(): void {
        
        Promise.resolve(this.getMetricsHeightForAngular(
            this.createDomainObserverRegisterFunction('getMetricsHeightForAngular__update' + this.computeHash([]), () => this.getMetricsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsHeightForAngular__update' + this.computeHash([]), () => this.getMetricsHeightForAngular__update())
        )).then(__v => this.getMetricsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Production line";
        return val_$;
    }

    private getStripHeadingValueForAngular__CachedResult: string = undefined;
    public getStripHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripHeadingValueForAngular__CachedResult === undefined) {
            this.getStripHeadingValueForAngular__CachedResult = null;
            this.getStripHeadingValueForAngular__update();
        }
        return this.getStripHeadingValueForAngular__CachedResult;
    }

    public getStripHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getStripHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getStripHeadingValueForAngular__update' + this.computeHash([]), () => this.getStripHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripHeadingValueForAngular__update' + this.computeHash([]), () => this.getStripHeadingValueForAngular__update())
        )).then(__v => this.getStripHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStripHeadingHeightForAngular__CachedResult: string = undefined;
    public getStripHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripHeadingHeightForAngular__CachedResult === undefined) {
            this.getStripHeadingHeightForAngular__CachedResult = null;
            this.getStripHeadingHeightForAngular__update();
        }
        return this.getStripHeadingHeightForAngular__CachedResult;
    }

    public getStripHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getStripHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getStripHeadingHeightForAngular__update' + this.computeHash([]), () => this.getStripHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripHeadingHeightForAngular__update' + this.computeHash([]), () => this.getStripHeadingHeightForAngular__update())
        )).then(__v => this.getStripHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async inLineOrder(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getStripItemMachine(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = m;
        return val_$;
    }

    private getStripItemMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getStripItemMachineForAngular__ChangeDetection(m: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripItemMachineForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStripItemMachineForAngular__CachedResult.set([m.getGemId()], null);
            this.getStripItemMachineForAngular__update(m);
        }
        return this.getStripItemMachineForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStripItemMachineForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStripItemMachineForAngular(m,
            this.createDomainObserverRegisterFunction('getStripItemMachineForAngular__update' + this.computeHash([m]), () => this.getStripItemMachineForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStripItemMachineForAngular__update' + this.computeHash([m]), () => this.getStripItemMachineForAngular__update(m))
        )).then(__v => this.getStripItemMachineForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripItemMachineForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(m);
        return __regObsToDomainObj(this.getStripItemMachine(m, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getStripWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getStripWrapForAngular__CachedResult: string = undefined;
    public getStripWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripWrapForAngular__CachedResult === undefined) {
            this.getStripWrapForAngular__CachedResult = null;
            this.getStripWrapForAngular__update();
        }
        return this.getStripWrapForAngular__CachedResult;
    }

    public getStripWrapForAngular__update(): void {
        
        Promise.resolve(this.getStripWrapForAngular(
            this.createDomainObserverRegisterFunction('getStripWrapForAngular__update' + this.computeHash([]), () => this.getStripWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripWrapForAngular__update' + this.computeHash([]), () => this.getStripWrapForAngular__update())
        )).then(__v => this.getStripWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getStripColGapForAngular__CachedResult: string = undefined;
    public getStripColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripColGapForAngular__CachedResult === undefined) {
            this.getStripColGapForAngular__CachedResult = null;
            this.getStripColGapForAngular__update();
        }
        return this.getStripColGapForAngular__CachedResult;
    }

    public getStripColGapForAngular__update(): void {
        
        Promise.resolve(this.getStripColGapForAngular(
            this.createDomainObserverRegisterFunction('getStripColGapForAngular__update' + this.computeHash([]), () => this.getStripColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripColGapForAngular__update' + this.computeHash([]), () => this.getStripColGapForAngular__update())
        )).then(__v => this.getStripColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getStripRowGapForAngular__CachedResult: string = undefined;
    public getStripRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripRowGapForAngular__CachedResult === undefined) {
            this.getStripRowGapForAngular__CachedResult = null;
            this.getStripRowGapForAngular__update();
        }
        return this.getStripRowGapForAngular__CachedResult;
    }

    public getStripRowGapForAngular__update(): void {
        
        Promise.resolve(this.getStripRowGapForAngular(
            this.createDomainObserverRegisterFunction('getStripRowGapForAngular__update' + this.computeHash([]), () => this.getStripRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripRowGapForAngular__update' + this.computeHash([]), () => this.getStripRowGapForAngular__update())
        )).then(__v => this.getStripRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStripHeightForAngular__CachedResult: string = undefined;
    public getStripHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripHeightForAngular__CachedResult === undefined) {
            this.getStripHeightForAngular__CachedResult = null;
            this.getStripHeightForAngular__update();
        }
        return this.getStripHeightForAngular__CachedResult;
    }

    public getStripHeightForAngular__update(): void {
        
        Promise.resolve(this.getStripHeightForAngular(
            this.createDomainObserverRegisterFunction('getStripHeightForAngular__update' + this.computeHash([]), () => this.getStripHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripHeightForAngular__update' + this.computeHash([]), () => this.getStripHeightForAngular__update())
        )).then(__v => this.getStripHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machines";
        return val_$;
    }

    private getPreviewHeadingValueForAngular__CachedResult: string = undefined;
    public getPreviewHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewHeadingValueForAngular__CachedResult === undefined) {
            this.getPreviewHeadingValueForAngular__CachedResult = null;
            this.getPreviewHeadingValueForAngular__update();
        }
        return this.getPreviewHeadingValueForAngular__CachedResult;
    }

    public getPreviewHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getPreviewHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getPreviewHeadingValueForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewHeadingValueForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingValueForAngular__update())
        )).then(__v => this.getPreviewHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewHeadingHeightForAngular__CachedResult: string = undefined;
    public getPreviewHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewHeadingHeightForAngular__CachedResult === undefined) {
            this.getPreviewHeadingHeightForAngular__CachedResult = null;
            this.getPreviewHeadingHeightForAngular__update();
        }
        return this.getPreviewHeadingHeightForAngular__CachedResult;
    }

    public getPreviewHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPreviewHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPreviewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingHeightForAngular__update())
        )).then(__v => this.getPreviewHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async previewOf(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getPreviewNameValue(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false || p == null){
            return null;
        }
        const val_$: string = p.getDisplayName();
        return val_$;
    }

    private getPreviewNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameValueForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameValueForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewNameValueForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewNameValueForAngular__update(p);
        }
        return this.getPreviewNameValueForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewNameValueForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameValueForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([p]), () => this.getPreviewNameValueForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([p]), () => this.getPreviewNameValueForAngular__update(p))
        )).then(__v => this.getPreviewNameValueForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameValueForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewNameValue(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewNameWidth(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPreviewNameWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameWidthForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameWidthForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewNameWidthForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewNameWidthForAngular__update(p);
        }
        return this.getPreviewNameWidthForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewNameWidthForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameWidthForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewNameWidthForAngular__update' + this.computeHash([p]), () => this.getPreviewNameWidthForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewNameWidthForAngular__update' + this.computeHash([p]), () => this.getPreviewNameWidthForAngular__update(p))
        )).then(__v => this.getPreviewNameWidthForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameWidthForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewNameWidth(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewNameHeight(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPreviewNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameHeightForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameHeightForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewNameHeightForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewNameHeightForAngular__update(p);
        }
        return this.getPreviewNameHeightForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewNameHeightForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameHeightForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewNameHeightForAngular__update' + this.computeHash([p]), () => this.getPreviewNameHeightForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewNameHeightForAngular__update' + this.computeHash([p]), () => this.getPreviewNameHeightForAngular__update(p))
        )).then(__v => this.getPreviewNameHeightForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameHeightForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewNameHeight(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewStateState(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        __regObsToDomainObj(p);
        if (false || p == null){
            return null;
        }
        const val_$: MachineState = p.getState();
        return val_$;
    }

    private getPreviewStateStateForAngular__CachedResult: ManyKeysMap<any, MachineState> = new ManyKeysMap()
    public getPreviewStateStateForAngular__ChangeDetection(p: MonitoringMachine): MachineState {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewStateStateForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewStateStateForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewStateStateForAngular__update(p);
        }
        return this.getPreviewStateStateForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewStateStateForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewStateStateForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewStateStateForAngular__update' + this.computeHash([p]), () => this.getPreviewStateStateForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewStateStateForAngular__update' + this.computeHash([p]), () => this.getPreviewStateStateForAngular__update(p))
        )).then(__v => this.getPreviewStateStateForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewStateStateForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MachineState {
        __regObsToDomainObj(p);
        return this.getPreviewStateState(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowHAlign(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "space-between";
        return val_$;
    }

    private getPreviewRowHAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowHAlignForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowHAlignForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewRowHAlignForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewRowHAlignForAngular__update(p);
        }
        return this.getPreviewRowHAlignForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewRowHAlignForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowHAlignForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewRowHAlignForAngular__update' + this.computeHash([p]), () => this.getPreviewRowHAlignForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewRowHAlignForAngular__update' + this.computeHash([p]), () => this.getPreviewRowHAlignForAngular__update(p))
        )).then(__v => this.getPreviewRowHAlignForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowHAlignForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewRowHAlign(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowVAlign(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getPreviewRowVAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowVAlignForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowVAlignForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewRowVAlignForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewRowVAlignForAngular__update(p);
        }
        return this.getPreviewRowVAlignForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewRowVAlignForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowVAlignForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewRowVAlignForAngular__update' + this.computeHash([p]), () => this.getPreviewRowVAlignForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewRowVAlignForAngular__update' + this.computeHash([p]), () => this.getPreviewRowVAlignForAngular__update(p))
        )).then(__v => this.getPreviewRowVAlignForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowVAlignForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewRowVAlign(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowColGap(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getPreviewRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowColGapForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowColGapForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewRowColGapForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewRowColGapForAngular__update(p);
        }
        return this.getPreviewRowColGapForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewRowColGapForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowColGapForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([p]), () => this.getPreviewRowColGapForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([p]), () => this.getPreviewRowColGapForAngular__update(p))
        )).then(__v => this.getPreviewRowColGapForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowColGapForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewRowColGap(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowHeight(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowHeightForAngular__ChangeDetection(p: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowHeightForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPreviewRowHeightForAngular__CachedResult.set([p.getGemId()], null);
            this.getPreviewRowHeightForAngular__update(p);
        }
        return this.getPreviewRowHeightForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPreviewRowHeightForAngular__update(p: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowHeightForAngular(p,
            this.createDomainObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([p]), () => this.getPreviewRowHeightForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([p]), () => this.getPreviewRowHeightForAngular__update(p))
        )).then(__v => this.getPreviewRowHeightForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowHeightForAngular(p: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPreviewRowHeight(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.previewOf((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPreviewRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getPreviewRowGapForAngular__CachedResult: string = undefined;
    public getPreviewRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowGapForAngular__CachedResult === undefined) {
            this.getPreviewRowGapForAngular__CachedResult = null;
            this.getPreviewRowGapForAngular__update();
        }
        return this.getPreviewRowGapForAngular__CachedResult;
    }

    public getPreviewRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPreviewRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPreviewRowGapForAngular__update' + this.computeHash([]), () => this.getPreviewRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewRowGapForAngular__update' + this.computeHash([]), () => this.getPreviewRowGapForAngular__update())
        )).then(__v => this.getPreviewRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewHeightForAngular__CachedResult: string = undefined;
    public getPreviewHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewHeightForAngular__CachedResult === undefined) {
            this.getPreviewHeightForAngular__CachedResult = null;
            this.getPreviewHeightForAngular__update();
        }
        return this.getPreviewHeightForAngular__CachedResult;
    }

    public getPreviewHeightForAngular__update(): void {
        
        Promise.resolve(this.getPreviewHeightForAngular(
            this.createDomainObserverRegisterFunction('getPreviewHeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewHeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeightForAngular__update())
        )).then(__v => this.getPreviewHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverviewLinkTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Open monitoring overview";
        return val_$;
    }

    private getOverviewLinkTitleForAngular__CachedResult: string = undefined;
    public getOverviewLinkTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverviewLinkTitleForAngular__CachedResult === undefined) {
            this.getOverviewLinkTitleForAngular__CachedResult = null;
            this.getOverviewLinkTitleForAngular__update();
        }
        return this.getOverviewLinkTitleForAngular__CachedResult;
    }

    public getOverviewLinkTitleForAngular__update(): void {
        
        Promise.resolve(this.getOverviewLinkTitleForAngular(
            this.createDomainObserverRegisterFunction('getOverviewLinkTitleForAngular__update' + this.computeHash([]), () => this.getOverviewLinkTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverviewLinkTitleForAngular__update' + this.computeHash([]), () => this.getOverviewLinkTitleForAngular__update())
        )).then(__v => this.getOverviewLinkTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverviewLinkTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverviewLinkTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getOverviewLinkTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MonitoringOverview";
        return val_$;
    }

    private getOverviewLinkTargetForAngular__CachedResult: string = undefined;
    public getOverviewLinkTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getOverviewLinkTargetForAngular__CachedResult === undefined) {
            this.getOverviewLinkTargetForAngular__CachedResult = null;
            this.getOverviewLinkTargetForAngular__update();
        }
        return this.getOverviewLinkTargetForAngular__CachedResult;
    }

    public getOverviewLinkTargetForAngular__update(): void {
        
        Promise.resolve(this.getOverviewLinkTargetForAngular(
            this.createDomainObserverRegisterFunction('getOverviewLinkTargetForAngular__update' + this.computeHash([]), () => this.getOverviewLinkTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getOverviewLinkTargetForAngular__update' + this.computeHash([]), () => this.getOverviewLinkTargetForAngular__update())
        )).then(__v => this.getOverviewLinkTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getOverviewLinkTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getOverviewLinkTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getStats()));
            for(let index = 0; index < array.length; index++) {
                let s = array[index];
                {
                }
            }
        }
    }

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.inLineOrder((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.previewOf((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let p = array[index];
                {
                }
            }
        }
    }

    async initStats() {
        if (!this._statsSetExternally){
            this.setStatsInternal((await GemListUtil.toArraySync((await DtpsManager.getGlobalStatsList()))));
        }
        await this.initIt1Iterable();
        await this.initIt2Iterable();
        await this.initIt3Iterable();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initStats();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new MonitoringMachine_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new GlobalStats_subscribeManagerEvents());
        await this.initMachines();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public notifyMonitoringMachineDeleted(gemId_$: number) {
        this.notifyMachinesObservers();
    }

    public async notifyGlobalStatsDeleted(gemId_$: number) {
        this.notifyStatsObservers();
    }

    public notifyMonitoringMachineAdded(val_$: MonitoringMachine) {
        this.notifyMachinesObservers();
    }

    public async notifyGlobalStatsAdded(val_$: GlobalStats) {
        this.notifyStatsObservers();
    }
}
DashboardTOP["__class"] = "gui.dashboard.DashboardTOP";
DashboardTOP["__interfaces"] = ["dtps.DtpsObserver"];




