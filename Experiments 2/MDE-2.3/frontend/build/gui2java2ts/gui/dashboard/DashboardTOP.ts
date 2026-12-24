/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { GlobalStats } from 'dtps/GlobalStats';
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

    /*private*/ _metrics: Array<GlobalStats>;

    _metricsSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedId: number;

    _selectedIdSetExternally: boolean;

    public constructor() {
        super();
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._metrics === undefined) { this._metrics = null; }
        this._metricsSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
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

    public getMetrics(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<GlobalStats> {
        return this._metrics;
    }

    private getMetricsForAngular__CachedResult: Array<GlobalStats> = undefined;
    public getMetricsForAngular__ChangeDetection(): Array<GlobalStats> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsForAngular__CachedResult === undefined) {
            this.getMetricsForAngular__CachedResult = null;
            this.getMetricsForAngular__update();
        }
        return this.getMetricsForAngular__CachedResult;
    }

    public getMetricsForAngular__update(): void {
        
        Promise.resolve(this.getMetricsForAngular(
            this.createDomainObserverRegisterFunction('getMetricsForAngular__update' + this.computeHash([]), () => this.getMetricsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsForAngular__update' + this.computeHash([]), () => this.getMetricsForAngular__update())
        )).then(__v => this.getMetricsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getMetricsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<GlobalStats>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMetrics(__regObsToDomainObj, __regObsToStateVar)), "_metrics"))));
    }

    public notifyMetricsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_metrics", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.getMetricsForAngular__update();
    }

    public setMetrics(val: Array<GlobalStats>) {
        this._metricsSetExternally = true;
        this._metrics = val;
        this.notifyMetricsObservers();
    }

    setMetricsInternal(val: Array<GlobalStats>) {
        this._metrics = val;
    }

    public isDetailsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this._detailsOpen;
    }

    private isDetailsOpenForAngular__CachedResult: boolean = undefined;
    public isDetailsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.isDetailsOpenForAngular__CachedResult === undefined) {
            this.isDetailsOpenForAngular__CachedResult = null;
            this.isDetailsOpenForAngular__update();
        }
        return this.isDetailsOpenForAngular__CachedResult;
    }

    public isDetailsOpenForAngular__update(): void {
        
        Promise.resolve(this.isDetailsOpenForAngular(
            this.createDomainObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('isDetailsOpenForAngular__update' + this.computeHash([]), () => this.isDetailsOpenForAngular__update())
        )).then(__v => this.isDetailsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ isDetailsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
    }

    public notifyDetailsOpenObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.isDetailsOpenForAngular__update();
    }

    public setDetailsOpen(val: boolean) {
        this._detailsOpenSetExternally = true;
        this._detailsOpen = val;
        this.notifyDetailsOpenObservers();
    }

    setDetailsOpenInternal(val: boolean) {
        this._detailsOpen = val;
    }

    public getSelectedId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return this._selectedId;
    }

    private getSelectedIdForAngular__CachedResult: number = undefined;
    public getSelectedIdForAngular__ChangeDetection(): number {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedIdForAngular__CachedResult === undefined) {
            this.getSelectedIdForAngular__CachedResult = null;
            this.getSelectedIdForAngular__update();
        }
        return this.getSelectedIdForAngular__CachedResult;
    }

    public getSelectedIdForAngular__update(): void {
        
        Promise.resolve(this.getSelectedIdForAngular(
            this.createDomainObserverRegisterFunction('getSelectedIdForAngular__update' + this.computeHash([]), () => this.getSelectedIdForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedIdForAngular__update' + this.computeHash([]), () => this.getSelectedIdForAngular__update())
        )).then(__v => this.getSelectedIdForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedIdForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): number {
        return __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId");
    }

    public notifySelectedIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.getSelectedIdForAngular__update();
    }

    public setSelectedId(val: number) {
        this._selectedIdSetExternally = true;
        this._selectedId = val;
        this.notifySelectedIdObservers();
    }

    setSelectedIdInternal(val: number) {
        this._selectedId = val;
    }

    public getMetricsPanel2Stats(s: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        __regObsToDomainObj(s);
        if (false){
            return null;
        }
        const val_$: GlobalStats = s;
        return val_$;
    }

    private getMetricsPanel2StatsForAngular__CachedResult: ManyKeysMap<any, GlobalStats> = new ManyKeysMap()
    public getMetricsPanel2StatsForAngular__ChangeDetection(s: GlobalStats): GlobalStats {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsPanel2StatsForAngular__CachedResult.get([s.getGemId()]) === undefined) {
            this.getMetricsPanel2StatsForAngular__CachedResult.set([s.getGemId()], null);
            this.getMetricsPanel2StatsForAngular__update(s);
        }
        return this.getMetricsPanel2StatsForAngular__CachedResult.get([s.getGemId()]);
    }

    public getMetricsPanel2StatsForAngular__update(s: GlobalStats): void {
        
        Promise.resolve(this.getMetricsPanel2StatsForAngular(s,
            this.createDomainObserverRegisterFunction('getMetricsPanel2StatsForAngular__update' + this.computeHash([s]), () => this.getMetricsPanel2StatsForAngular__update(s)),
            this.createStateVarObserverRegisterFunction('getMetricsPanel2StatsForAngular__update' + this.computeHash([s]), () => this.getMetricsPanel2StatsForAngular__update(s))
        )).then(__v => this.getMetricsPanel2StatsForAngular__CachedResult.set([s.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMetricsPanel2StatsForAngular(s: GlobalStats, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): GlobalStats {
        __regObsToDomainObj(s);
        return __regObsToDomainObj(this.getMetricsPanel2Stats(s, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt1Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<GlobalStats>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(__regObsToStateVar(await this.getMetrics(__regObsToDomainObj, __regObsToStateVar), "_metrics")));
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

    public getMetricsAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMetricsAreaHeightForAngular__CachedResult: string = undefined;
    public getMetricsAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMetricsAreaHeightForAngular__CachedResult === undefined) {
            this.getMetricsAreaHeightForAngular__CachedResult = null;
            this.getMetricsAreaHeightForAngular__update();
        }
        return this.getMetricsAreaHeightForAngular__CachedResult;
    }

    public getMetricsAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getMetricsAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getMetricsAreaHeightForAngular__update' + this.computeHash([]), () => this.getMetricsAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMetricsAreaHeightForAngular__update' + this.computeHash([]), () => this.getMetricsAreaHeightForAngular__update())
        )).then(__v => this.getMetricsAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMetricsAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMetricsAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Production line";
        return val_$;
    }

    private getStripTitleValueForAngular__CachedResult: string = undefined;
    public getStripTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripTitleValueForAngular__CachedResult === undefined) {
            this.getStripTitleValueForAngular__CachedResult = null;
            this.getStripTitleValueForAngular__update();
        }
        return this.getStripTitleValueForAngular__CachedResult;
    }

    public getStripTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getStripTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getStripTitleValueForAngular__update' + this.computeHash([]), () => this.getStripTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripTitleValueForAngular__update' + this.computeHash([]), () => this.getStripTitleValueForAngular__update())
        )).then(__v => this.getStripTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getStripMachines(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public isActive(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public openDetails(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getActiveNameValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getActiveNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActiveNameValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveNameValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getActiveNameValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getActiveNameValueForAngular__update(m);
        }
        return this.getActiveNameValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getActiveNameValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getActiveNameValueForAngular(m,
            this.createDomainObserverRegisterFunction('getActiveNameValueForAngular__update' + this.computeHash([m]), () => this.getActiveNameValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getActiveNameValueForAngular__update' + this.computeHash([m]), () => this.getActiveNameValueForAngular__update(m))
        )).then(__v => this.getActiveNameValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActiveNameValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getActiveNameValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStateName(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStateBadge5State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge5StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStateBadge5StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge5StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStateBadge5StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getStateBadge5StateForAngular__update(m);
        }
        return this.getStateBadge5StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStateBadge5StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStateBadge5StateForAngular(m,
            this.createDomainObserverRegisterFunction('getStateBadge5StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge5StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStateBadge5StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge5StateForAngular__update(m))
        )).then(__v => this.getStateBadge5StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStateBadge5StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getStateBadge5State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveMarkValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = "active";
        return val_$;
    }

    private getActiveMarkValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActiveMarkValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getActiveMarkValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getActiveMarkValueForAngular__update(m);
        }
        return this.getActiveMarkValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getActiveMarkValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getActiveMarkValueForAngular(m,
            this.createDomainObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([m]), () => this.getActiveMarkValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([m]), () => this.getActiveMarkValueForAngular__update(m))
        )).then(__v => this.getActiveMarkValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActiveMarkValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getActiveMarkValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public activeEntryLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public getIdleNameValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getIdleNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getIdleNameValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdleNameValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getIdleNameValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getIdleNameValueForAngular__update(m);
        }
        return this.getIdleNameValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getIdleNameValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getIdleNameValueForAngular(m,
            this.createDomainObserverRegisterFunction('getIdleNameValueForAngular__update' + this.computeHash([m]), () => this.getIdleNameValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getIdleNameValueForAngular__update' + this.computeHash([m]), () => this.getIdleNameValueForAngular__update(m))
        )).then(__v => this.getIdleNameValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getIdleNameValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getIdleNameValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStateBadge6State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge6StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStateBadge6StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge6StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStateBadge6StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getStateBadge6StateForAngular__update(m);
        }
        return this.getStateBadge6StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStateBadge6StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStateBadge6StateForAngular(m,
            this.createDomainObserverRegisterFunction('getStateBadge6StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge6StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStateBadge6StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge6StateForAngular__update(m))
        )).then(__v => this.getStateBadge6StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStateBadge6StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getStateBadge6State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public idleEntryLeftClick(event_$: void, m: MonitoringMachine) {
        if (this.openDetails(m) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(m));
        }
    }

    public getGuard4Condition(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        return this.isActive(m, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard4ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard4ConditionForAngular__ChangeDetection(m: MonitoringMachine): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard4ConditionForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getGuard4ConditionForAngular__CachedResult.set([m.getGemId()], null);
            this.getGuard4ConditionForAngular__update(m);
        }
        return this.getGuard4ConditionForAngular__CachedResult.get([m.getGemId()]);
    }

    public getGuard4ConditionForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getGuard4ConditionForAngular(m,
            this.createDomainObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([m]), () => this.getGuard4ConditionForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getGuard4ConditionForAngular__update' + this.computeHash([m]), () => this.getGuard4ConditionForAngular__update(m))
        )).then(__v => this.getGuard4ConditionForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGuard4ConditionForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(m);
        return this.getGuard4Condition(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getStripMachines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getStripRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStripRowHeightForAngular__CachedResult: string = undefined;
    public getStripRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripRowHeightForAngular__CachedResult === undefined) {
            this.getStripRowHeightForAngular__CachedResult = null;
            this.getStripRowHeightForAngular__update();
        }
        return this.getStripRowHeightForAngular__CachedResult;
    }

    public getStripRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getStripRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getStripRowHeightForAngular__update' + this.computeHash([]), () => this.getStripRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripRowHeightForAngular__update' + this.computeHash([]), () => this.getStripRowHeightForAngular__update())
        )).then(__v => this.getStripRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getStripRowWrapForAngular__CachedResult: string = undefined;
    public getStripRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripRowWrapForAngular__CachedResult === undefined) {
            this.getStripRowWrapForAngular__CachedResult = null;
            this.getStripRowWrapForAngular__update();
        }
        return this.getStripRowWrapForAngular__CachedResult;
    }

    public getStripRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getStripRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getStripRowWrapForAngular__update' + this.computeHash([]), () => this.getStripRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripRowWrapForAngular__update' + this.computeHash([]), () => this.getStripRowWrapForAngular__update())
        )).then(__v => this.getStripRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getStripRowColGapForAngular__CachedResult: string = undefined;
    public getStripRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripRowColGapForAngular__CachedResult === undefined) {
            this.getStripRowColGapForAngular__CachedResult = null;
            this.getStripRowColGapForAngular__update();
        }
        return this.getStripRowColGapForAngular__CachedResult;
    }

    public getStripRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getStripRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getStripRowColGapForAngular__update' + this.computeHash([]), () => this.getStripRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripRowColGapForAngular__update' + this.computeHash([]), () => this.getStripRowColGapForAngular__update())
        )).then(__v => this.getStripRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getStripRowRowGapForAngular__CachedResult: string = undefined;
    public getStripRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripRowRowGapForAngular__CachedResult === undefined) {
            this.getStripRowRowGapForAngular__CachedResult = null;
            this.getStripRowRowGapForAngular__update();
        }
        return this.getStripRowRowGapForAngular__CachedResult;
    }

    public getStripRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getStripRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getStripRowRowGapForAngular__update' + this.computeHash([]), () => this.getStripRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripRowRowGapForAngular__update' + this.computeHash([]), () => this.getStripRowRowGapForAngular__update())
        )).then(__v => this.getStripRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Preview";
        return val_$;
    }

    private getPreviewTitleValueForAngular__CachedResult: string = undefined;
    public getPreviewTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewTitleValueForAngular__CachedResult === undefined) {
            this.getPreviewTitleValueForAngular__CachedResult = null;
            this.getPreviewTitleValueForAngular__update();
        }
        return this.getPreviewTitleValueForAngular__CachedResult;
    }

    public getPreviewTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getPreviewTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getPreviewTitleValueForAngular__update' + this.computeHash([]), () => this.getPreviewTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewTitleValueForAngular__update' + this.computeHash([]), () => this.getPreviewTitleValueForAngular__update())
        )).then(__v => this.getPreviewTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getPreviewMachines(val_$_$0: Array<MonitoringMachine>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getPreviewNameValue(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getPreviewNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameValueForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameValueForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getPreviewNameValueForAngular__CachedResult.set([m.getGemId()], null);
            this.getPreviewNameValueForAngular__update(m);
        }
        return this.getPreviewNameValueForAngular__CachedResult.get([m.getGemId()]);
    }

    public getPreviewNameValueForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameValueForAngular(m,
            this.createDomainObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([m]), () => this.getPreviewNameValueForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([m]), () => this.getPreviewNameValueForAngular__update(m))
        )).then(__v => this.getPreviewNameValueForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameValueForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getPreviewNameValue(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStateBadge8State(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = this.getStateName(m, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStateBadge8StateForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStateBadge8StateForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStateBadge8StateForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getStateBadge8StateForAngular__CachedResult.set([m.getGemId()], null);
            this.getStateBadge8StateForAngular__update(m);
        }
        return this.getStateBadge8StateForAngular__CachedResult.get([m.getGemId()]);
    }

    public getStateBadge8StateForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getStateBadge8StateForAngular(m,
            this.createDomainObserverRegisterFunction('getStateBadge8StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge8StateForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getStateBadge8StateForAngular__update' + this.computeHash([m]), () => this.getStateBadge8StateForAngular__update(m))
        )).then(__v => this.getStateBadge8StateForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStateBadge8StateForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getStateBadge8State(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowHeight(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowHeightForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowHeightForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getPreviewRowHeightForAngular__CachedResult.set([m.getGemId()], null);
            this.getPreviewRowHeightForAngular__update(m);
        }
        return this.getPreviewRowHeightForAngular__CachedResult.get([m.getGemId()]);
    }

    public getPreviewRowHeightForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowHeightForAngular(m,
            this.createDomainObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([m]), () => this.getPreviewRowHeightForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([m]), () => this.getPreviewRowHeightForAngular__update(m))
        )).then(__v => this.getPreviewRowHeightForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowHeightForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getPreviewRowHeight(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowColGap(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getPreviewRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowColGapForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowColGapForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getPreviewRowColGapForAngular__CachedResult.set([m.getGemId()], null);
            this.getPreviewRowColGapForAngular__update(m);
        }
        return this.getPreviewRowColGapForAngular__CachedResult.get([m.getGemId()]);
    }

    public getPreviewRowColGapForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowColGapForAngular(m,
            this.createDomainObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([m]), () => this.getPreviewRowColGapForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([m]), () => this.getPreviewRowColGapForAngular__update(m))
        )).then(__v => this.getPreviewRowColGapForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowColGapForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getPreviewRowColGap(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowVAlign(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getPreviewRowVAlignForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowVAlignForAngular__ChangeDetection(m: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowVAlignForAngular__CachedResult.get([m.getGemId()]) === undefined) {
            this.getPreviewRowVAlignForAngular__CachedResult.set([m.getGemId()], null);
            this.getPreviewRowVAlignForAngular__update(m);
        }
        return this.getPreviewRowVAlignForAngular__CachedResult.get([m.getGemId()]);
    }

    public getPreviewRowVAlignForAngular__update(m: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowVAlignForAngular(m,
            this.createDomainObserverRegisterFunction('getPreviewRowVAlignForAngular__update' + this.computeHash([m]), () => this.getPreviewRowVAlignForAngular__update(m)),
            this.createStateVarObserverRegisterFunction('getPreviewRowVAlignForAngular__update' + this.computeHash([m]), () => this.getPreviewRowVAlignForAngular__update(m))
        )).then(__v => this.getPreviewRowVAlignForAngular__CachedResult.set([m.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowVAlignForAngular(m: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(m);
        return this.getPreviewRowVAlign(m, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getPreviewMachines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt7IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt7IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt7IterableForAngular__CachedResult === undefined) {
            this.getIt7IterableForAngular__CachedResult = null;
            this.getIt7IterableForAngular__update();
        }
        return this.getIt7IterableForAngular__CachedResult;
    }

    public getIt7IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt7IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt7IterableForAngular__update' + this.computeHash([]), () => this.getIt7IterableForAngular__update())
        )).then(__v => this.getIt7IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt7IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt7Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPreviewListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewListHeightForAngular__CachedResult: string = undefined;
    public getPreviewListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewListHeightForAngular__CachedResult === undefined) {
            this.getPreviewListHeightForAngular__CachedResult = null;
            this.getPreviewListHeightForAngular__update();
        }
        return this.getPreviewListHeightForAngular__CachedResult;
    }

    public getPreviewListHeightForAngular__update(): void {
        
        Promise.resolve(this.getPreviewListHeightForAngular(
            this.createDomainObserverRegisterFunction('getPreviewListHeightForAngular__update' + this.computeHash([]), () => this.getPreviewListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewListHeightForAngular__update' + this.computeHash([]), () => this.getPreviewListHeightForAngular__update())
        )).then(__v => this.getPreviewListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewListRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.5rem";
        return val_$;
    }

    private getPreviewListRowGapForAngular__CachedResult: string = undefined;
    public getPreviewListRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewListRowGapForAngular__CachedResult === undefined) {
            this.getPreviewListRowGapForAngular__CachedResult = null;
            this.getPreviewListRowGapForAngular__update();
        }
        return this.getPreviewListRowGapForAngular__CachedResult;
    }

    public getPreviewListRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPreviewListRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPreviewListRowGapForAngular__update' + this.computeHash([]), () => this.getPreviewListRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewListRowGapForAngular__update' + this.computeHash([]), () => this.getPreviewListRowGapForAngular__update())
        )).then(__v => this.getPreviewListRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewListRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewListRowGap(__regObsToDomainObj, __regObsToStateVar);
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

    public async getSelectedMachines(val_$_$0: Array<MonitoringMachine>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getMachineDetails10Machine(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = selected;
        return val_$;
    }

    private getMachineDetails10MachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getMachineDetails10MachineForAngular__ChangeDetection(selected: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineDetails10MachineForAngular__CachedResult.get([selected.getGemId()]) === undefined) {
            this.getMachineDetails10MachineForAngular__CachedResult.set([selected.getGemId()], null);
            this.getMachineDetails10MachineForAngular__update(selected);
        }
        return this.getMachineDetails10MachineForAngular__CachedResult.get([selected.getGemId()]);
    }

    public getMachineDetails10MachineForAngular__update(selected: MonitoringMachine): void {
        
        Promise.resolve(this.getMachineDetails10MachineForAngular(selected,
            this.createDomainObserverRegisterFunction('getMachineDetails10MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails10MachineForAngular__update(selected)),
            this.createStateVarObserverRegisterFunction('getMachineDetails10MachineForAngular__update' + this.computeHash([selected]), () => this.getMachineDetails10MachineForAngular__update(selected))
        )).then(__v => this.getMachineDetails10MachineForAngular__CachedResult.set([selected.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachineDetails10MachineForAngular(selected: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selected);
        return __regObsToDomainObj(this.getMachineDetails10Machine(selected, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt9Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync(__regObsToStateVar((await this.getMachines(__regObsToDomainObj, __regObsToStateVar)), "_machines"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt9IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt9IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt9IterableForAngular__CachedResult === undefined) {
            this.getIt9IterableForAngular__CachedResult = null;
            this.getIt9IterableForAngular__update();
        }
        return this.getIt9IterableForAngular__CachedResult;
    }

    public getIt9IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt9IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt9IterableForAngular__update' + this.computeHash([]), () => this.getIt9IterableForAngular__update())
        )).then(__v => this.getIt9IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt9IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt9Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDialogBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDialogBodyHeightForAngular__CachedResult: string = undefined;
    public getDialogBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDialogBodyHeightForAngular__CachedResult === undefined) {
            this.getDialogBodyHeightForAngular__CachedResult = null;
            this.getDialogBodyHeightForAngular__update();
        }
        return this.getDialogBodyHeightForAngular__CachedResult;
    }

    public getDialogBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getDialogBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getDialogBodyHeightForAngular__update())
        )).then(__v => this.getDialogBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDialogBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDialogBodyHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsDialogIsOpen(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = __regObsToStateVar(this.isDetailsOpen(__regObsToDomainObj, __regObsToStateVar), "_detailsOpen");
        return val_$;
    }

    private getDetailsDialogIsOpenForAngular__CachedResult: boolean = undefined;
    public getDetailsDialogIsOpenForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsDialogIsOpenForAngular__CachedResult === undefined) {
            this.getDetailsDialogIsOpenForAngular__CachedResult = null;
            this.getDetailsDialogIsOpenForAngular__update();
        }
        return this.getDetailsDialogIsOpenForAngular__CachedResult;
    }

    public getDetailsDialogIsOpenForAngular__update(): void {
        
        Promise.resolve(this.getDetailsDialogIsOpenForAngular(
            this.createDomainObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsDialogIsOpenForAngular__update' + this.computeHash([]), () => this.getDetailsDialogIsOpenForAngular__update())
        )).then(__v => this.getDetailsDialogIsOpenForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsDialogIsOpenForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getDetailsDialogIsOpen(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDetailsDialogIsOpen(conv_val_$: boolean): boolean {
        return conv_val_$;
    }

    public setDetailsDialogIsOpen(conv_val_$: boolean) {
        if (false){
            return;
        }
        const val_$: boolean = this.convertDetailsDialogIsOpen(conv_val_$);
        this.setDetailsOpen(val_$);
    }

    public getNavContainer0Heading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Home dashboard";
        return val_$;
    }

    private getNavContainer0HeadingForAngular__CachedResult: string = undefined;
    public getNavContainer0HeadingForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavContainer0HeadingForAngular__CachedResult === undefined) {
            this.getNavContainer0HeadingForAngular__CachedResult = null;
            this.getNavContainer0HeadingForAngular__update();
        }
        return this.getNavContainer0HeadingForAngular__CachedResult;
    }

    public getNavContainer0HeadingForAngular__update(): void {
        
        Promise.resolve(this.getNavContainer0HeadingForAngular(
            this.createDomainObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavContainer0HeadingForAngular__update' + this.computeHash([]), () => this.getNavContainer0HeadingForAngular__update())
        )).then(__v => this.getNavContainer0HeadingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavContainer0HeadingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavContainer0Heading(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getMetrics()));
            for(let index = 0; index < array.length; index++) {
                let s = array[index];
                {
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getStripMachines((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getPreviewMachines((await GemListUtil.toArraySync((await this.getMachines()))))));
            for(let index = 0; index < array.length; index++) {
                let m = array[index];
                {
                }
            }
        }
    }

    async initIt9Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelectedMachines((await GemListUtil.toArraySync((await this.getMachines()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let selected = array[index];
                {
                }
            }
        }
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
        }
        await this.initIt1Iterable();
        await this.initIt3Iterable();
        await this.initIt7Iterable();
        await this.initIt9Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedId();
    }

    async initMetrics() {
        if (!this._metricsSetExternally){
            this.setMetricsInternal((await GemListUtil.toArraySync((await DtpsManager.getGlobalStatsList()))));
        }
        await this.initDetailsOpen();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initMetrics();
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
        this.notifyMetricsObservers();
    }

    public notifyMonitoringMachineAdded(val_$: MonitoringMachine) {
        this.notifyMachinesObservers();
    }

    public async notifyGlobalStatsAdded(val_$: GlobalStats) {
        this.notifyMetricsObservers();
    }
}
DashboardTOP["__class"] = "gui.dashboard.DashboardTOP";
DashboardTOP["__interfaces"] = ["dtps.DtpsObserver"];




