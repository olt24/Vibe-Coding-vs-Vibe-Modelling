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

    /*private*/ _stats: Array<GlobalStats>;

    _statsSetExternally: boolean;

    /*private*/ _machines: Array<MonitoringMachine>;

    _machinesSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedTopic: string;

    _selectedTopicSetExternally: boolean;

    public constructor() {
        super();
        if (this._stats === undefined) { this._stats = null; }
        this._statsSetExternally = false;
        if (this._machines === undefined) { this._machines = null; }
        this._machinesSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedTopic === undefined) { this._selectedTopic = null; }
        this._selectedTopicSetExternally = false;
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

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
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

    public getSelectedTopic(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedTopic;
    }

    private getSelectedTopicForAngular__CachedResult: string = undefined;
    public getSelectedTopicForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedTopicForAngular__CachedResult === undefined) {
            this.getSelectedTopicForAngular__CachedResult = null;
            this.getSelectedTopicForAngular__update();
        }
        return this.getSelectedTopicForAngular__CachedResult;
    }

    public getSelectedTopicForAngular__update(): void {
        
        Promise.resolve(this.getSelectedTopicForAngular(
            this.createDomainObserverRegisterFunction('getSelectedTopicForAngular__update' + this.computeHash([]), () => this.getSelectedTopicForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedTopicForAngular__update' + this.computeHash([]), () => this.getSelectedTopicForAngular__update())
        )).then(__v => this.getSelectedTopicForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedTopicForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedTopic(__regObsToDomainObj, __regObsToStateVar), "_selectedTopic");
    }

    public notifySelectedTopicObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedTopic", "gui.dashboard.Dashboard" + this.uniqueIdentifier);
        this.getSelectedTopicForAngular__update();
    }

    public setSelectedTopic(val: string) {
        this._selectedTopicSetExternally = true;
        this._selectedTopic = val;
        this.notifySelectedTopicObservers();
    }

    setSelectedTopicInternal(val: string) {
        this._selectedTopic = val;
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Dashboard";
        return val_$;
    }

    private getPageHeadingValueForAngular__CachedResult: string = undefined;
    public getPageHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingValueForAngular__CachedResult === undefined) {
            this.getPageHeadingValueForAngular__CachedResult = null;
            this.getPageHeadingValueForAngular__update();
        }
        return this.getPageHeadingValueForAngular__CachedResult;
    }

    public getPageHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingValueForAngular__update' + this.computeHash([]), () => this.getPageHeadingValueForAngular__update())
        )).then(__v => this.getPageHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getPageHeadingSizeForAngular__CachedResult: string = undefined;
    public getPageHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingSizeForAngular__CachedResult === undefined) {
            this.getPageHeadingSizeForAngular__CachedResult = null;
            this.getPageHeadingSizeForAngular__update();
        }
        return this.getPageHeadingSizeForAngular__CachedResult;
    }

    public getPageHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPageHeadingSizeForAngular__update())
        )).then(__v => this.getPageHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPageHeadingWeightForAngular__CachedResult: string = undefined;
    public getPageHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingWeightForAngular__CachedResult === undefined) {
            this.getPageHeadingWeightForAngular__CachedResult = null;
            this.getPageHeadingWeightForAngular__update();
        }
        return this.getPageHeadingWeightForAngular__CachedResult;
    }

    public getPageHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingWeightForAngular__update())
        )).then(__v => this.getPageHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPageHeadingHeightForAngular__CachedResult: string = undefined;
    public getPageHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageHeadingHeightForAngular__CachedResult === undefined) {
            this.getPageHeadingHeightForAngular__CachedResult = null;
            this.getPageHeadingHeightForAngular__update();
        }
        return this.getPageHeadingHeightForAngular__CachedResult;
    }

    public getPageHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageHeadingHeightForAngular__update' + this.computeHash([]), () => this.getPageHeadingHeightForAngular__update())
        )).then(__v => this.getPageHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public async getHealthText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getHealthValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getHealthText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getHealthValueValueForAngular__CachedResult: string = undefined;
    public getHealthValueValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthValueValueForAngular__CachedResult === undefined) {
            this.getHealthValueValueForAngular__CachedResult = null;
            this.getHealthValueValueForAngular__update();
        }
        return this.getHealthValueValueForAngular__CachedResult;
    }

    public getHealthValueValueForAngular__update(): void {
        
        Promise.resolve(this.getHealthValueValueForAngular(
            this.createDomainObserverRegisterFunction('getHealthValueValueForAngular__update' + this.computeHash([]), () => this.getHealthValueValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthValueValueForAngular__update' + this.computeHash([]), () => this.getHealthValueValueForAngular__update())
        )).then(__v => this.getHealthValueValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getHealthValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getHealthValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthValueSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getHealthValueSizeForAngular__CachedResult: string = undefined;
    public getHealthValueSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthValueSizeForAngular__CachedResult === undefined) {
            this.getHealthValueSizeForAngular__CachedResult = null;
            this.getHealthValueSizeForAngular__update();
        }
        return this.getHealthValueSizeForAngular__CachedResult;
    }

    public getHealthValueSizeForAngular__update(): void {
        
        Promise.resolve(this.getHealthValueSizeForAngular(
            this.createDomainObserverRegisterFunction('getHealthValueSizeForAngular__update' + this.computeHash([]), () => this.getHealthValueSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthValueSizeForAngular__update' + this.computeHash([]), () => this.getHealthValueSizeForAngular__update())
        )).then(__v => this.getHealthValueSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthValueSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthValueSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthValueWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getHealthValueWeightForAngular__CachedResult: string = undefined;
    public getHealthValueWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthValueWeightForAngular__CachedResult === undefined) {
            this.getHealthValueWeightForAngular__CachedResult = null;
            this.getHealthValueWeightForAngular__update();
        }
        return this.getHealthValueWeightForAngular__CachedResult;
    }

    public getHealthValueWeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthValueWeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthValueWeightForAngular__update' + this.computeHash([]), () => this.getHealthValueWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthValueWeightForAngular__update' + this.computeHash([]), () => this.getHealthValueWeightForAngular__update())
        )).then(__v => this.getHealthValueWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthValueWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthValueWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHealthValueHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getHealthValueHeightForAngular__CachedResult: string = undefined;
    public getHealthValueHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthValueHeightForAngular__CachedResult === undefined) {
            this.getHealthValueHeightForAngular__CachedResult = null;
            this.getHealthValueHeightForAngular__update();
        }
        return this.getHealthValueHeightForAngular__CachedResult;
    }

    public getHealthValueHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthValueHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthValueHeightForAngular__update' + this.computeHash([]), () => this.getHealthValueHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthValueHeightForAngular__update' + this.computeHash([]), () => this.getHealthValueHeightForAngular__update())
        )).then(__v => this.getHealthValueHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthValueHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthValueHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isHealthGood(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getBandGoodValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Good";
        return val_$;
    }

    private getBandGoodValueForAngular__CachedResult: string = undefined;
    public getBandGoodValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandGoodValueForAngular__CachedResult === undefined) {
            this.getBandGoodValueForAngular__CachedResult = null;
            this.getBandGoodValueForAngular__update();
        }
        return this.getBandGoodValueForAngular__CachedResult;
    }

    public getBandGoodValueForAngular__update(): void {
        
        Promise.resolve(this.getBandGoodValueForAngular(
            this.createDomainObserverRegisterFunction('getBandGoodValueForAngular__update' + this.computeHash([]), () => this.getBandGoodValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandGoodValueForAngular__update' + this.computeHash([]), () => this.getBandGoodValueForAngular__update())
        )).then(__v => this.getBandGoodValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandGoodValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandGoodValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandGoodWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBandGoodWidthForAngular__CachedResult: string = undefined;
    public getBandGoodWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandGoodWidthForAngular__CachedResult === undefined) {
            this.getBandGoodWidthForAngular__CachedResult = null;
            this.getBandGoodWidthForAngular__update();
        }
        return this.getBandGoodWidthForAngular__CachedResult;
    }

    public getBandGoodWidthForAngular__update(): void {
        
        Promise.resolve(this.getBandGoodWidthForAngular(
            this.createDomainObserverRegisterFunction('getBandGoodWidthForAngular__update' + this.computeHash([]), () => this.getBandGoodWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandGoodWidthForAngular__update' + this.computeHash([]), () => this.getBandGoodWidthForAngular__update())
        )).then(__v => this.getBandGoodWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandGoodWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandGoodWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandGoodHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBandGoodHeightForAngular__CachedResult: string = undefined;
    public getBandGoodHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandGoodHeightForAngular__CachedResult === undefined) {
            this.getBandGoodHeightForAngular__CachedResult = null;
            this.getBandGoodHeightForAngular__update();
        }
        return this.getBandGoodHeightForAngular__CachedResult;
    }

    public getBandGoodHeightForAngular__update(): void {
        
        Promise.resolve(this.getBandGoodHeightForAngular(
            this.createDomainObserverRegisterFunction('getBandGoodHeightForAngular__update' + this.computeHash([]), () => this.getBandGoodHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandGoodHeightForAngular__update' + this.computeHash([]), () => this.getBandGoodHeightForAngular__update())
        )).then(__v => this.getBandGoodHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandGoodHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandGoodHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isHealthFair(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getBandFairValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Fair";
        return val_$;
    }

    private getBandFairValueForAngular__CachedResult: string = undefined;
    public getBandFairValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandFairValueForAngular__CachedResult === undefined) {
            this.getBandFairValueForAngular__CachedResult = null;
            this.getBandFairValueForAngular__update();
        }
        return this.getBandFairValueForAngular__CachedResult;
    }

    public getBandFairValueForAngular__update(): void {
        
        Promise.resolve(this.getBandFairValueForAngular(
            this.createDomainObserverRegisterFunction('getBandFairValueForAngular__update' + this.computeHash([]), () => this.getBandFairValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandFairValueForAngular__update' + this.computeHash([]), () => this.getBandFairValueForAngular__update())
        )).then(__v => this.getBandFairValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandFairValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandFairValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandFairWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBandFairWidthForAngular__CachedResult: string = undefined;
    public getBandFairWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandFairWidthForAngular__CachedResult === undefined) {
            this.getBandFairWidthForAngular__CachedResult = null;
            this.getBandFairWidthForAngular__update();
        }
        return this.getBandFairWidthForAngular__CachedResult;
    }

    public getBandFairWidthForAngular__update(): void {
        
        Promise.resolve(this.getBandFairWidthForAngular(
            this.createDomainObserverRegisterFunction('getBandFairWidthForAngular__update' + this.computeHash([]), () => this.getBandFairWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandFairWidthForAngular__update' + this.computeHash([]), () => this.getBandFairWidthForAngular__update())
        )).then(__v => this.getBandFairWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandFairWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandFairWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandFairHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBandFairHeightForAngular__CachedResult: string = undefined;
    public getBandFairHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandFairHeightForAngular__CachedResult === undefined) {
            this.getBandFairHeightForAngular__CachedResult = null;
            this.getBandFairHeightForAngular__update();
        }
        return this.getBandFairHeightForAngular__CachedResult;
    }

    public getBandFairHeightForAngular__update(): void {
        
        Promise.resolve(this.getBandFairHeightForAngular(
            this.createDomainObserverRegisterFunction('getBandFairHeightForAngular__update' + this.computeHash([]), () => this.getBandFairHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandFairHeightForAngular__update' + this.computeHash([]), () => this.getBandFairHeightForAngular__update())
        )).then(__v => this.getBandFairHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandFairHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandFairHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async isHealthPoor(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getBandPoorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Poor";
        return val_$;
    }

    private getBandPoorValueForAngular__CachedResult: string = undefined;
    public getBandPoorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandPoorValueForAngular__CachedResult === undefined) {
            this.getBandPoorValueForAngular__CachedResult = null;
            this.getBandPoorValueForAngular__update();
        }
        return this.getBandPoorValueForAngular__CachedResult;
    }

    public getBandPoorValueForAngular__update(): void {
        
        Promise.resolve(this.getBandPoorValueForAngular(
            this.createDomainObserverRegisterFunction('getBandPoorValueForAngular__update' + this.computeHash([]), () => this.getBandPoorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandPoorValueForAngular__update' + this.computeHash([]), () => this.getBandPoorValueForAngular__update())
        )).then(__v => this.getBandPoorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandPoorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandPoorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandPoorWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBandPoorWidthForAngular__CachedResult: string = undefined;
    public getBandPoorWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandPoorWidthForAngular__CachedResult === undefined) {
            this.getBandPoorWidthForAngular__CachedResult = null;
            this.getBandPoorWidthForAngular__update();
        }
        return this.getBandPoorWidthForAngular__CachedResult;
    }

    public getBandPoorWidthForAngular__update(): void {
        
        Promise.resolve(this.getBandPoorWidthForAngular(
            this.createDomainObserverRegisterFunction('getBandPoorWidthForAngular__update' + this.computeHash([]), () => this.getBandPoorWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandPoorWidthForAngular__update' + this.computeHash([]), () => this.getBandPoorWidthForAngular__update())
        )).then(__v => this.getBandPoorWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandPoorWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandPoorWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getBandPoorHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getBandPoorHeightForAngular__CachedResult: string = undefined;
    public getBandPoorHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandPoorHeightForAngular__CachedResult === undefined) {
            this.getBandPoorHeightForAngular__CachedResult = null;
            this.getBandPoorHeightForAngular__update();
        }
        return this.getBandPoorHeightForAngular__CachedResult;
    }

    public getBandPoorHeightForAngular__update(): void {
        
        Promise.resolve(this.getBandPoorHeightForAngular(
            this.createDomainObserverRegisterFunction('getBandPoorHeightForAngular__update' + this.computeHash([]), () => this.getBandPoorHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandPoorHeightForAngular__update' + this.computeHash([]), () => this.getBandPoorHeightForAngular__update())
        )).then(__v => this.getBandPoorHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandPoorHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandPoorHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isHealthPoor(__regObsToDomainObj, __regObsToStateVar);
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

    public getBandLowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBandLowHeightForAngular__CachedResult: string = undefined;
    public getBandLowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandLowHeightForAngular__CachedResult === undefined) {
            this.getBandLowHeightForAngular__CachedResult = null;
            this.getBandLowHeightForAngular__update();
        }
        return this.getBandLowHeightForAngular__CachedResult;
    }

    public getBandLowHeightForAngular__update(): void {
        
        Promise.resolve(this.getBandLowHeightForAngular(
            this.createDomainObserverRegisterFunction('getBandLowHeightForAngular__update' + this.computeHash([]), () => this.getBandLowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandLowHeightForAngular__update' + this.computeHash([]), () => this.getBandLowHeightForAngular__update())
        )).then(__v => this.getBandLowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandLowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandLowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isHealthFair(__regObsToDomainObj, __regObsToStateVar);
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

    public getBandRestHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getBandRestHeightForAngular__CachedResult: string = undefined;
    public getBandRestHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getBandRestHeightForAngular__CachedResult === undefined) {
            this.getBandRestHeightForAngular__CachedResult = null;
            this.getBandRestHeightForAngular__update();
        }
        return this.getBandRestHeightForAngular__CachedResult;
    }

    public getBandRestHeightForAngular__update(): void {
        
        Promise.resolve(this.getBandRestHeightForAngular(
            this.createDomainObserverRegisterFunction('getBandRestHeightForAngular__update' + this.computeHash([]), () => this.getBandRestHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getBandRestHeightForAngular__update' + this.computeHash([]), () => this.getBandRestHeightForAngular__update())
        )).then(__v => this.getBandRestHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getBandRestHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getBandRestHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isHealthGood(__regObsToDomainObj, __regObsToStateVar);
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

    public getHealthBandHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getHealthBandHeightForAngular__CachedResult: string = undefined;
    public getHealthBandHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHealthBandHeightForAngular__CachedResult === undefined) {
            this.getHealthBandHeightForAngular__CachedResult = null;
            this.getHealthBandHeightForAngular__update();
        }
        return this.getHealthBandHeightForAngular__CachedResult;
    }

    public getHealthBandHeightForAngular__update(): void {
        
        Promise.resolve(this.getHealthBandHeightForAngular(
            this.createDomainObserverRegisterFunction('getHealthBandHeightForAngular__update' + this.computeHash([]), () => this.getHealthBandHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHealthBandHeightForAngular__update' + this.computeHash([]), () => this.getHealthBandHeightForAngular__update())
        )).then(__v => this.getHealthBandHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHealthBandHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHealthBandHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getHealthTileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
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

    public async getCo2Text(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getCo2ValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getCo2Text(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getCo2ValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getCo2ValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2ValueSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getCo2ValueSizeForAngular__CachedResult: string = undefined;
    public getCo2ValueSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2ValueSizeForAngular__CachedResult === undefined) {
            this.getCo2ValueSizeForAngular__CachedResult = null;
            this.getCo2ValueSizeForAngular__update();
        }
        return this.getCo2ValueSizeForAngular__CachedResult;
    }

    public getCo2ValueSizeForAngular__update(): void {
        
        Promise.resolve(this.getCo2ValueSizeForAngular(
            this.createDomainObserverRegisterFunction('getCo2ValueSizeForAngular__update' + this.computeHash([]), () => this.getCo2ValueSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2ValueSizeForAngular__update' + this.computeHash([]), () => this.getCo2ValueSizeForAngular__update())
        )).then(__v => this.getCo2ValueSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2ValueSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2ValueSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getCo2ValueWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getCo2ValueWeightForAngular__CachedResult: string = undefined;
    public getCo2ValueWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCo2ValueWeightForAngular__CachedResult === undefined) {
            this.getCo2ValueWeightForAngular__CachedResult = null;
            this.getCo2ValueWeightForAngular__update();
        }
        return this.getCo2ValueWeightForAngular__CachedResult;
    }

    public getCo2ValueWeightForAngular__update(): void {
        
        Promise.resolve(this.getCo2ValueWeightForAngular(
            this.createDomainObserverRegisterFunction('getCo2ValueWeightForAngular__update' + this.computeHash([]), () => this.getCo2ValueWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCo2ValueWeightForAngular__update' + this.computeHash([]), () => this.getCo2ValueWeightForAngular__update())
        )).then(__v => this.getCo2ValueWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCo2ValueWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCo2ValueWeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getCo2TileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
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

    public async getEnergyText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getEnergyValueValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getEnergyText(__regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ async getEnergyValueValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getEnergyValueValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyValueSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "2rem";
        return val_$;
    }

    private getEnergyValueSizeForAngular__CachedResult: string = undefined;
    public getEnergyValueSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyValueSizeForAngular__CachedResult === undefined) {
            this.getEnergyValueSizeForAngular__CachedResult = null;
            this.getEnergyValueSizeForAngular__update();
        }
        return this.getEnergyValueSizeForAngular__CachedResult;
    }

    public getEnergyValueSizeForAngular__update(): void {
        
        Promise.resolve(this.getEnergyValueSizeForAngular(
            this.createDomainObserverRegisterFunction('getEnergyValueSizeForAngular__update' + this.computeHash([]), () => this.getEnergyValueSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyValueSizeForAngular__update' + this.computeHash([]), () => this.getEnergyValueSizeForAngular__update())
        )).then(__v => this.getEnergyValueSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyValueSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyValueSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getEnergyValueWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getEnergyValueWeightForAngular__CachedResult: string = undefined;
    public getEnergyValueWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getEnergyValueWeightForAngular__CachedResult === undefined) {
            this.getEnergyValueWeightForAngular__CachedResult = null;
            this.getEnergyValueWeightForAngular__update();
        }
        return this.getEnergyValueWeightForAngular__CachedResult;
    }

    public getEnergyValueWeightForAngular__update(): void {
        
        Promise.resolve(this.getEnergyValueWeightForAngular(
            this.createDomainObserverRegisterFunction('getEnergyValueWeightForAngular__update' + this.computeHash([]), () => this.getEnergyValueWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getEnergyValueWeightForAngular__update' + this.computeHash([]), () => this.getEnergyValueWeightForAngular__update())
        )).then(__v => this.getEnergyValueWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getEnergyValueWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getEnergyValueWeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getEnergyTileHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100%";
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

    public getFiguresColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getFiguresColGapForAngular__CachedResult: string = undefined;
    public getFiguresColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFiguresColGapForAngular__CachedResult === undefined) {
            this.getFiguresColGapForAngular__CachedResult = null;
            this.getFiguresColGapForAngular__update();
        }
        return this.getFiguresColGapForAngular__CachedResult;
    }

    public getFiguresColGapForAngular__update(): void {
        
        Promise.resolve(this.getFiguresColGapForAngular(
            this.createDomainObserverRegisterFunction('getFiguresColGapForAngular__update' + this.computeHash([]), () => this.getFiguresColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFiguresColGapForAngular__update' + this.computeHash([]), () => this.getFiguresColGapForAngular__update())
        )).then(__v => this.getFiguresColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFiguresColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFiguresColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFiguresRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getFiguresRowGapForAngular__CachedResult: string = undefined;
    public getFiguresRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFiguresRowGapForAngular__CachedResult === undefined) {
            this.getFiguresRowGapForAngular__CachedResult = null;
            this.getFiguresRowGapForAngular__update();
        }
        return this.getFiguresRowGapForAngular__CachedResult;
    }

    public getFiguresRowGapForAngular__update(): void {
        
        Promise.resolve(this.getFiguresRowGapForAngular(
            this.createDomainObserverRegisterFunction('getFiguresRowGapForAngular__update' + this.computeHash([]), () => this.getFiguresRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFiguresRowGapForAngular__update' + this.computeHash([]), () => this.getFiguresRowGapForAngular__update())
        )).then(__v => this.getFiguresRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFiguresRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFiguresRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFiguresWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getFiguresWrapForAngular__CachedResult: string = undefined;
    public getFiguresWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFiguresWrapForAngular__CachedResult === undefined) {
            this.getFiguresWrapForAngular__CachedResult = null;
            this.getFiguresWrapForAngular__update();
        }
        return this.getFiguresWrapForAngular__CachedResult;
    }

    public getFiguresWrapForAngular__update(): void {
        
        Promise.resolve(this.getFiguresWrapForAngular(
            this.createDomainObserverRegisterFunction('getFiguresWrapForAngular__update' + this.computeHash([]), () => this.getFiguresWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFiguresWrapForAngular__update' + this.computeHash([]), () => this.getFiguresWrapForAngular__update())
        )).then(__v => this.getFiguresWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFiguresWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFiguresWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFiguresHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getFiguresHeightForAngular__CachedResult: string = undefined;
    public getFiguresHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFiguresHeightForAngular__CachedResult === undefined) {
            this.getFiguresHeightForAngular__CachedResult = null;
            this.getFiguresHeightForAngular__update();
        }
        return this.getFiguresHeightForAngular__CachedResult;
    }

    public getFiguresHeightForAngular__update(): void {
        
        Promise.resolve(this.getFiguresHeightForAngular(
            this.createDomainObserverRegisterFunction('getFiguresHeightForAngular__update' + this.computeHash([]), () => this.getFiguresHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFiguresHeightForAngular__update' + this.computeHash([]), () => this.getFiguresHeightForAngular__update())
        )).then(__v => this.getFiguresHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFiguresHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFiguresHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Line";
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

    public getStripHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getStripHeadingSizeForAngular__CachedResult: string = undefined;
    public getStripHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripHeadingSizeForAngular__CachedResult === undefined) {
            this.getStripHeadingSizeForAngular__CachedResult = null;
            this.getStripHeadingSizeForAngular__update();
        }
        return this.getStripHeadingSizeForAngular__CachedResult;
    }

    public getStripHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getStripHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getStripHeadingSizeForAngular__update' + this.computeHash([]), () => this.getStripHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripHeadingSizeForAngular__update' + this.computeHash([]), () => this.getStripHeadingSizeForAngular__update())
        )).then(__v => this.getStripHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getStripHeadingWeightForAngular__CachedResult: string = undefined;
    public getStripHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripHeadingWeightForAngular__CachedResult === undefined) {
            this.getStripHeadingWeightForAngular__CachedResult = null;
            this.getStripHeadingWeightForAngular__update();
        }
        return this.getStripHeadingWeightForAngular__CachedResult;
    }

    public getStripHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getStripHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getStripHeadingWeightForAngular__update' + this.computeHash([]), () => this.getStripHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripHeadingWeightForAngular__update' + this.computeHash([]), () => this.getStripHeadingWeightForAngular__update())
        )).then(__v => this.getStripHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public async getStripMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public openDetails(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getStripNameValue(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false || stripMachine == null){
            return null;
        }
        const val_$: string = stripMachine.getDisplayName();
        return val_$;
    }

    private getStripNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripNameValueForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripNameValueForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripNameValueForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripNameValueForAngular__update(stripMachine);
        }
        return this.getStripNameValueForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripNameValueForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripNameValueForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripNameValueForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameValueForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripNameValueForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameValueForAngular__update(stripMachine))
        )).then(__v => this.getStripNameValueForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripNameValueForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripNameValue(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripNameWeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getStripNameWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripNameWeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripNameWeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripNameWeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripNameWeightForAngular__update(stripMachine);
        }
        return this.getStripNameWeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripNameWeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripNameWeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripNameWeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameWeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripNameWeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameWeightForAngular__update(stripMachine))
        )).then(__v => this.getStripNameWeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripNameWeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripNameWeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripNameHeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getStripNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripNameHeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripNameHeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripNameHeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripNameHeightForAngular__update(stripMachine);
        }
        return this.getStripNameHeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripNameHeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripNameHeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripNameHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameHeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripNameHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripNameHeightForAngular__update(stripMachine))
        )).then(__v => this.getStripNameHeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripNameHeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripNameHeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripStateMachine(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = stripMachine;
        return val_$;
    }

    private getStripStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getStripStateMachineForAngular__ChangeDetection(stripMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripStateMachineForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripStateMachineForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripStateMachineForAngular__update(stripMachine);
        }
        return this.getStripStateMachineForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripStateMachineForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripStateMachineForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripStateMachineForAngular__update' + this.computeHash([stripMachine]), () => this.getStripStateMachineForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripStateMachineForAngular__update' + this.computeHash([stripMachine]), () => this.getStripStateMachineForAngular__update(stripMachine))
        )).then(__v => this.getStripStateMachineForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripStateMachineForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(stripMachine);
        return __regObsToDomainObj(this.getStripStateMachine(stripMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public isActive(val_$_$0: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getActiveMarkValue(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "Active";
        return val_$;
    }

    private getActiveMarkValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActiveMarkValueForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkValueForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getActiveMarkValueForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getActiveMarkValueForAngular__update(stripMachine);
        }
        return this.getActiveMarkValueForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getActiveMarkValueForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getActiveMarkValueForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkValueForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkValueForAngular__update(stripMachine))
        )).then(__v => this.getActiveMarkValueForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActiveMarkValueForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getActiveMarkValue(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveMarkWeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getActiveMarkWeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActiveMarkWeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkWeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getActiveMarkWeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getActiveMarkWeightForAngular__update(stripMachine);
        }
        return this.getActiveMarkWeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getActiveMarkWeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getActiveMarkWeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getActiveMarkWeightForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkWeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getActiveMarkWeightForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkWeightForAngular__update(stripMachine))
        )).then(__v => this.getActiveMarkWeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActiveMarkWeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getActiveMarkWeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveMarkHeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getActiveMarkHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getActiveMarkHeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkHeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getActiveMarkHeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getActiveMarkHeightForAngular__update(stripMachine);
        }
        return this.getActiveMarkHeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getActiveMarkHeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getActiveMarkHeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getActiveMarkHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkHeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getActiveMarkHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getActiveMarkHeightForAngular__update(stripMachine))
        )).then(__v => this.getActiveMarkHeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getActiveMarkHeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getActiveMarkHeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard5Condition(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        return this.isActive(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard5ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard5ConditionForAngular__ChangeDetection(stripMachine: MonitoringMachine): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard5ConditionForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getGuard5ConditionForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getGuard5ConditionForAngular__update(stripMachine);
        }
        return this.getGuard5ConditionForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getGuard5ConditionForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getGuard5ConditionForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([stripMachine]), () => this.getGuard5ConditionForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getGuard5ConditionForAngular__update' + this.computeHash([stripMachine]), () => this.getGuard5ConditionForAngular__update(stripMachine))
        )).then(__v => this.getGuard5ConditionForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGuard5ConditionForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(stripMachine);
        return this.getGuard5Condition(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripActivityHeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStripActivityHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripActivityHeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripActivityHeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripActivityHeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripActivityHeightForAngular__update(stripMachine);
        }
        return this.getStripActivityHeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripActivityHeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripActivityHeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripActivityHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripActivityHeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripActivityHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripActivityHeightForAngular__update(stripMachine))
        )).then(__v => this.getStripActivityHeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripActivityHeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripActivityHeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripEntryWidth(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getStripEntryWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripEntryWidthForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripEntryWidthForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripEntryWidthForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripEntryWidthForAngular__update(stripMachine);
        }
        return this.getStripEntryWidthForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripEntryWidthForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripEntryWidthForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripEntryWidthForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryWidthForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripEntryWidthForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryWidthForAngular__update(stripMachine))
        )).then(__v => this.getStripEntryWidthForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripEntryWidthForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripEntryWidth(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripEntryHeight(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "100%";
        return val_$;
    }

    private getStripEntryHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripEntryHeightForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripEntryHeightForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripEntryHeightForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripEntryHeightForAngular__update(stripMachine);
        }
        return this.getStripEntryHeightForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripEntryHeightForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripEntryHeightForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripEntryHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryHeightForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripEntryHeightForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryHeightForAngular__update(stripMachine))
        )).then(__v => this.getStripEntryHeightForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripEntryHeightForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripEntryHeight(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStripEntryMargin(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        if (false){
            return null;
        }
        const val_$: string = "0";
        return val_$;
    }

    private getStripEntryMarginForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStripEntryMarginForAngular__ChangeDetection(stripMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripEntryMarginForAngular__CachedResult.get([stripMachine.getGemId()]) === undefined) {
            this.getStripEntryMarginForAngular__CachedResult.set([stripMachine.getGemId()], null);
            this.getStripEntryMarginForAngular__update(stripMachine);
        }
        return this.getStripEntryMarginForAngular__CachedResult.get([stripMachine.getGemId()]);
    }

    public getStripEntryMarginForAngular__update(stripMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getStripEntryMarginForAngular(stripMachine,
            this.createDomainObserverRegisterFunction('getStripEntryMarginForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryMarginForAngular__update(stripMachine)),
            this.createStateVarObserverRegisterFunction('getStripEntryMarginForAngular__update' + this.computeHash([stripMachine]), () => this.getStripEntryMarginForAngular__update(stripMachine))
        )).then(__v => this.getStripEntryMarginForAngular__CachedResult.set([stripMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStripEntryMarginForAngular(stripMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(stripMachine);
        return this.getStripEntryMargin(stripMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public stripEntryLeftClick(event_$: void, stripMachine: MonitoringMachine) {
        if (this.openDetails(stripMachine) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(stripMachine));
        }
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getStripMachines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getStripColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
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
        const val_$: string = "8px";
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
        const val_$: string = "Preview";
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

    public getPreviewHeadingSize(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1.25rem";
        return val_$;
    }

    private getPreviewHeadingSizeForAngular__CachedResult: string = undefined;
    public getPreviewHeadingSizeForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewHeadingSizeForAngular__CachedResult === undefined) {
            this.getPreviewHeadingSizeForAngular__CachedResult = null;
            this.getPreviewHeadingSizeForAngular__update();
        }
        return this.getPreviewHeadingSizeForAngular__CachedResult;
    }

    public getPreviewHeadingSizeForAngular__update(): void {
        
        Promise.resolve(this.getPreviewHeadingSizeForAngular(
            this.createDomainObserverRegisterFunction('getPreviewHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingSizeForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewHeadingSizeForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingSizeForAngular__update())
        )).then(__v => this.getPreviewHeadingSizeForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewHeadingSizeForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewHeadingSize(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getPreviewHeadingWeightForAngular__CachedResult: string = undefined;
    public getPreviewHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewHeadingWeightForAngular__CachedResult === undefined) {
            this.getPreviewHeadingWeightForAngular__CachedResult = null;
            this.getPreviewHeadingWeightForAngular__update();
        }
        return this.getPreviewHeadingWeightForAngular__CachedResult;
    }

    public getPreviewHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getPreviewHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getPreviewHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPreviewHeadingWeightForAngular__update' + this.computeHash([]), () => this.getPreviewHeadingWeightForAngular__update())
        )).then(__v => this.getPreviewHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPreviewHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPreviewHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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

    public async getPreviewMachines(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getPreviewNameValue(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        if (false || previewMachine == null){
            return null;
        }
        const val_$: string = previewMachine.getDisplayName();
        return val_$;
    }

    private getPreviewNameValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameValueForAngular__ChangeDetection(previewMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameValueForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewNameValueForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewNameValueForAngular__update(previewMachine);
        }
        return this.getPreviewNameValueForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewNameValueForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameValueForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameValueForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewNameValueForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameValueForAngular__update(previewMachine))
        )).then(__v => this.getPreviewNameValueForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameValueForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        return this.getPreviewNameValue(previewMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewNameWidth(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getPreviewNameWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameWidthForAngular__ChangeDetection(previewMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameWidthForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewNameWidthForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewNameWidthForAngular__update(previewMachine);
        }
        return this.getPreviewNameWidthForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewNameWidthForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameWidthForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewNameWidthForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameWidthForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewNameWidthForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameWidthForAngular__update(previewMachine))
        )).then(__v => this.getPreviewNameWidthForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameWidthForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        return this.getPreviewNameWidth(previewMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewNameHeight(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPreviewNameHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewNameHeightForAngular__ChangeDetection(previewMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewNameHeightForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewNameHeightForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewNameHeightForAngular__update(previewMachine);
        }
        return this.getPreviewNameHeightForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewNameHeightForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewNameHeightForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewNameHeightForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameHeightForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewNameHeightForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewNameHeightForAngular__update(previewMachine))
        )).then(__v => this.getPreviewNameHeightForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewNameHeightForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        return this.getPreviewNameHeight(previewMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewStateMachine(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(previewMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = previewMachine;
        return val_$;
    }

    private getPreviewStateMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getPreviewStateMachineForAngular__ChangeDetection(previewMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewStateMachineForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewStateMachineForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewStateMachineForAngular__update(previewMachine);
        }
        return this.getPreviewStateMachineForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewStateMachineForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewStateMachineForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewStateMachineForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewStateMachineForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewStateMachineForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewStateMachineForAngular__update(previewMachine))
        )).then(__v => this.getPreviewStateMachineForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewStateMachineForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(previewMachine);
        return __regObsToDomainObj(this.getPreviewStateMachine(previewMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public getPreviewRowColGap(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getPreviewRowColGapForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowColGapForAngular__ChangeDetection(previewMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowColGapForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewRowColGapForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewRowColGapForAngular__update(previewMachine);
        }
        return this.getPreviewRowColGapForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewRowColGapForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowColGapForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewRowColGapForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewRowColGapForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewRowColGapForAngular__update(previewMachine))
        )).then(__v => this.getPreviewRowColGapForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowColGapForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        return this.getPreviewRowColGap(previewMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPreviewRowHeight(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPreviewRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPreviewRowHeightForAngular__ChangeDetection(previewMachine: MonitoringMachine): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPreviewRowHeightForAngular__CachedResult.get([previewMachine.getGemId()]) === undefined) {
            this.getPreviewRowHeightForAngular__CachedResult.set([previewMachine.getGemId()], null);
            this.getPreviewRowHeightForAngular__update(previewMachine);
        }
        return this.getPreviewRowHeightForAngular__CachedResult.get([previewMachine.getGemId()]);
    }

    public getPreviewRowHeightForAngular__update(previewMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getPreviewRowHeightForAngular(previewMachine,
            this.createDomainObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewRowHeightForAngular__update(previewMachine)),
            this.createStateVarObserverRegisterFunction('getPreviewRowHeightForAngular__update' + this.computeHash([previewMachine]), () => this.getPreviewRowHeightForAngular__update(previewMachine))
        )).then(__v => this.getPreviewRowHeightForAngular__CachedResult.set([previewMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPreviewRowHeightForAngular(previewMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(previewMachine);
        return this.getPreviewRowHeight(previewMachine, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt6Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getPreviewMachines(__regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt6IterableForAngular__CachedResult: Array<MonitoringMachine> = undefined;
    public getIt6IterableForAngular__ChangeDetection(): Array<MonitoringMachine> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt6IterableForAngular__CachedResult === undefined) {
            this.getIt6IterableForAngular__CachedResult = null;
            this.getIt6IterableForAngular__update();
        }
        return this.getIt6IterableForAngular__CachedResult;
    }

    public getIt6IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt6IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt6IterableForAngular__update' + this.computeHash([]), () => this.getIt6IterableForAngular__update())
        )).then(__v => this.getIt6IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt6IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt6Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPreviewRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6px";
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
        const val_$: string = "Open the monitoring overview";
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

    public async getSelection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        return null;
    }

    public getShownDetailsMachine(selectedMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selectedMachine);
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = selectedMachine;
        return val_$;
    }

    private getShownDetailsMachineForAngular__CachedResult: ManyKeysMap<any, MonitoringMachine> = new ManyKeysMap()
    public getShownDetailsMachineForAngular__ChangeDetection(selectedMachine: MonitoringMachine): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getShownDetailsMachineForAngular__CachedResult.get([selectedMachine.getGemId()]) === undefined) {
            this.getShownDetailsMachineForAngular__CachedResult.set([selectedMachine.getGemId()], null);
            this.getShownDetailsMachineForAngular__update(selectedMachine);
        }
        return this.getShownDetailsMachineForAngular__CachedResult.get([selectedMachine.getGemId()]);
    }

    public getShownDetailsMachineForAngular__update(selectedMachine: MonitoringMachine): void {
        
        Promise.resolve(this.getShownDetailsMachineForAngular(selectedMachine,
            this.createDomainObserverRegisterFunction('getShownDetailsMachineForAngular__update' + this.computeHash([selectedMachine]), () => this.getShownDetailsMachineForAngular__update(selectedMachine)),
            this.createStateVarObserverRegisterFunction('getShownDetailsMachineForAngular__update' + this.computeHash([selectedMachine]), () => this.getShownDetailsMachineForAngular__update(selectedMachine))
        )).then(__v => this.getShownDetailsMachineForAngular__CachedResult.set([selectedMachine.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getShownDetailsMachineForAngular(selectedMachine: MonitoringMachine, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        __regObsToDomainObj(selectedMachine);
        return __regObsToDomainObj(this.getShownDetailsMachine(selectedMachine, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt7Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<MonitoringMachine>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelection(__regObsToDomainObj, __regObsToStateVar)));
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

    public getSelectedDetailsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSelectedDetailsHeightForAngular__CachedResult: string = undefined;
    public getSelectedDetailsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSelectedDetailsHeightForAngular__CachedResult === undefined) {
            this.getSelectedDetailsHeightForAngular__CachedResult = null;
            this.getSelectedDetailsHeightForAngular__update();
        }
        return this.getSelectedDetailsHeightForAngular__CachedResult;
    }

    public getSelectedDetailsHeightForAngular__update(): void {
        
        Promise.resolve(this.getSelectedDetailsHeightForAngular(
            this.createDomainObserverRegisterFunction('getSelectedDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedDetailsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSelectedDetailsHeightForAngular__update' + this.computeHash([]), () => this.getSelectedDetailsHeightForAngular__update())
        )).then(__v => this.getSelectedDetailsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSelectedDetailsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSelectedDetailsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getCloseButtonLabel(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Close";
        return val_$;
    }

    private getCloseButtonLabelForAngular__CachedResult: string = undefined;
    public getCloseButtonLabelForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getCloseButtonLabelForAngular__CachedResult === undefined) {
            this.getCloseButtonLabelForAngular__CachedResult = null;
            this.getCloseButtonLabelForAngular__update();
        }
        return this.getCloseButtonLabelForAngular__CachedResult;
    }

    public getCloseButtonLabelForAngular__update(): void {
        
        Promise.resolve(this.getCloseButtonLabelForAngular(
            this.createDomainObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update()),
            this.createStateVarObserverRegisterFunction('getCloseButtonLabelForAngular__update' + this.computeHash([]), () => this.getCloseButtonLabelForAngular__update())
        )).then(__v => this.getCloseButtonLabelForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getCloseButtonLabelForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getCloseButtonLabel(__regObsToDomainObj, __regObsToStateVar);
    }

    public closeButtonLeftClick(event_$: void) {
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public getDetailsPanelRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "12px";
        return val_$;
    }

    private getDetailsPanelRowGapForAngular__CachedResult: string = undefined;
    public getDetailsPanelRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelRowGapForAngular__CachedResult === undefined) {
            this.getDetailsPanelRowGapForAngular__CachedResult = null;
            this.getDetailsPanelRowGapForAngular__update();
        }
        return this.getDetailsPanelRowGapForAngular__CachedResult;
    }

    public getDetailsPanelRowGapForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelRowGapForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsPanelRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelRowGapForAngular__update' + this.computeHash([]), () => this.getDetailsPanelRowGapForAngular__update())
        )).then(__v => this.getDetailsPanelRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsPanelHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getDetailsPanelHeightForAngular__CachedResult: string = undefined;
    public getDetailsPanelHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsPanelHeightForAngular__CachedResult === undefined) {
            this.getDetailsPanelHeightForAngular__CachedResult = null;
            this.getDetailsPanelHeightForAngular__update();
        }
        return this.getDetailsPanelHeightForAngular__CachedResult;
    }

    public getDetailsPanelHeightForAngular__update(): void {
        
        Promise.resolve(this.getDetailsPanelHeightForAngular(
            this.createDomainObserverRegisterFunction('getDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getDetailsPanelHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsPanelHeightForAngular__update' + this.computeHash([]), () => this.getDetailsPanelHeightForAngular__update())
        )).then(__v => this.getDetailsPanelHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsPanelHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsPanelHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getStripMachines()));
            for(let index = 0; index < array.length; index++) {
                let stripMachine = array[index];
                {
                }
            }
        }
    }

    async initIt6Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getPreviewMachines()));
            for(let index = 0; index < array.length; index++) {
                let previewMachine = array[index];
                {
                }
            }
        }
    }

    async initIt7Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelection()));
            for(let index = 0; index < array.length; index++) {
                let selectedMachine = array[index];
                {
                }
            }
        }
    }

    async initSelectedTopic() {
        if (!this._selectedTopicSetExternally){
        }
        await this.initIt4Iterable();
        await this.initIt6Iterable();
        await this.initIt7Iterable();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
        }
        await this.initSelectedTopic();
    }

    async initMachines() {
        if (!this._machinesSetExternally){
            this.setMachinesInternal((await GemListUtil.toArraySync((await DtpsManager.getMonitoringMachineList()))));
        }
        await this.initDetailsOpen();
    }

    async initStats() {
        if (!this._statsSetExternally){
            this.setStatsInternal((await GemListUtil.toArraySync((await DtpsManager.getGlobalStatsList()))));
        }
        await this.initMachines();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new GlobalStats_subscribeManagerEvents());
        await CommandManager.executeCommand<any>(new MonitoringMachine_subscribeManagerEvents());
        await this.initStats();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public async notifyGlobalStatsDeleted(gemId_$: number) {
        this.notifyStatsObservers();
    }

    public notifyMonitoringMachineDeleted(gemId_$: number) {
        this.notifyMachinesObservers();
    }

    public async notifyGlobalStatsAdded(val_$: GlobalStats) {
        this.notifyStatsObservers();
    }

    public notifyMonitoringMachineAdded(val_$: MonitoringMachine) {
        this.notifyMachinesObservers();
    }
}
DashboardTOP["__class"] = "gui.dashboard.DashboardTOP";
DashboardTOP["__interfaces"] = ["dtps.DtpsObserver"];




