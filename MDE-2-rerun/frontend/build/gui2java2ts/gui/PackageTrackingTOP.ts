/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimPackage } from 'ftdt/SimPackage';
import { SimPackage_subscribeManagerEvents } from 'ftdt/commands/SimPackage_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class PackageTrackingTOP extends EmptyFtdtObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = PackageTrackingTOP.nextId++;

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
            let hash: number = PackageTrackingTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.PackageTracking" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.PackageTracking" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    public constructor() {
        super();
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
    }

    public getSimPackages(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<SimPackage> {
        return this._simPackages;
    }

    private getSimPackagesForAngular__CachedResult: Array<SimPackage> = undefined;
    public getSimPackagesForAngular__ChangeDetection(): Array<SimPackage> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimPackagesForAngular__CachedResult === undefined) {
            this.getSimPackagesForAngular__CachedResult = null;
            this.getSimPackagesForAngular__update();
        }
        return this.getSimPackagesForAngular__CachedResult;
    }

    public getSimPackagesForAngular__update(): void {
        
        Promise.resolve(this.getSimPackagesForAngular(
            this.createDomainObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimPackagesForAngular__update' + this.computeHash([]), () => this.getSimPackagesForAngular__update())
        )).then(__v => this.getSimPackagesForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimPackagesForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))));
    }

    public notifySimPackagesObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simPackages", "gui.PackageTracking" + this.uniqueIdentifier);
        this.getSimPackagesForAngular__update();
    }

    public setSimPackages(val: Array<SimPackage>) {
        this._simPackagesSetExternally = true;
        this._simPackages = val;
        this.notifySimPackagesObservers();
    }

    setSimPackagesInternal(val: Array<SimPackage>) {
        this._simPackages = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages";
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

    public async isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public async getColourText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getColourCountsValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getColourText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getColourCountsValueForAngular__CachedResult: string = undefined;
    public getColourCountsValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColourCountsValueForAngular__CachedResult === undefined) {
            this.getColourCountsValueForAngular__CachedResult = null;
            this.getColourCountsValueForAngular__update();
        }
        return this.getColourCountsValueForAngular__CachedResult;
    }

    public getColourCountsValueForAngular__update(): void {
        
        Promise.resolve(this.getColourCountsValueForAngular(
            this.createDomainObserverRegisterFunction('getColourCountsValueForAngular__update' + this.computeHash([]), () => this.getColourCountsValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColourCountsValueForAngular__update' + this.computeHash([]), () => this.getColourCountsValueForAngular__update())
        )).then(__v => this.getColourCountsValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getColourCountsValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getColourCountsValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getColourCountsWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getColourCountsWidthForAngular__CachedResult: string = undefined;
    public getColourCountsWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColourCountsWidthForAngular__CachedResult === undefined) {
            this.getColourCountsWidthForAngular__CachedResult = null;
            this.getColourCountsWidthForAngular__update();
        }
        return this.getColourCountsWidthForAngular__CachedResult;
    }

    public getColourCountsWidthForAngular__update(): void {
        
        Promise.resolve(this.getColourCountsWidthForAngular(
            this.createDomainObserverRegisterFunction('getColourCountsWidthForAngular__update' + this.computeHash([]), () => this.getColourCountsWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColourCountsWidthForAngular__update' + this.computeHash([]), () => this.getColourCountsWidthForAngular__update())
        )).then(__v => this.getColourCountsWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColourCountsWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColourCountsWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getLeadTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getLeadTimeValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getLeadTimeText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLeadTimeValueForAngular__CachedResult: string = undefined;
    public getLeadTimeValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeadTimeValueForAngular__CachedResult === undefined) {
            this.getLeadTimeValueForAngular__CachedResult = null;
            this.getLeadTimeValueForAngular__update();
        }
        return this.getLeadTimeValueForAngular__CachedResult;
    }

    public getLeadTimeValueForAngular__update(): void {
        
        Promise.resolve(this.getLeadTimeValueForAngular(
            this.createDomainObserverRegisterFunction('getLeadTimeValueForAngular__update' + this.computeHash([]), () => this.getLeadTimeValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeadTimeValueForAngular__update' + this.computeHash([]), () => this.getLeadTimeValueForAngular__update())
        )).then(__v => this.getLeadTimeValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getLeadTimeValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getLeadTimeValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeadTimeWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getLeadTimeWidthForAngular__CachedResult: string = undefined;
    public getLeadTimeWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeadTimeWidthForAngular__CachedResult === undefined) {
            this.getLeadTimeWidthForAngular__CachedResult = null;
            this.getLeadTimeWidthForAngular__update();
        }
        return this.getLeadTimeWidthForAngular__CachedResult;
    }

    public getLeadTimeWidthForAngular__update(): void {
        
        Promise.resolve(this.getLeadTimeWidthForAngular(
            this.createDomainObserverRegisterFunction('getLeadTimeWidthForAngular__update' + this.computeHash([]), () => this.getLeadTimeWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeadTimeWidthForAngular__update' + this.computeHash([]), () => this.getLeadTimeWidthForAngular__update())
        )).then(__v => this.getLeadTimeWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeadTimeWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeadTimeWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getThroughputText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return null;
    }

    public async getThroughputValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        if (false){
            return null;
        }
        const val_$: string = await this.getThroughputText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputValueForAngular__CachedResult: string = undefined;
    public getThroughputValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputValueForAngular__CachedResult === undefined) {
            this.getThroughputValueForAngular__CachedResult = null;
            this.getThroughputValueForAngular__update();
        }
        return this.getThroughputValueForAngular__CachedResult;
    }

    public getThroughputValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputValueForAngular__update' + this.computeHash([]), () => this.getThroughputValueForAngular__update())
        )).then(__v => this.getThroughputValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getThroughputValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<string> {
        return await this.getThroughputValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getThroughputWidthForAngular__CachedResult: string = undefined;
    public getThroughputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputWidthForAngular__CachedResult === undefined) {
            this.getThroughputWidthForAngular__CachedResult = null;
            this.getThroughputWidthForAngular__update();
        }
        return this.getThroughputWidthForAngular__CachedResult;
    }

    public getThroughputWidthForAngular__update(): void {
        
        Promise.resolve(this.getThroughputWidthForAngular(
            this.createDomainObserverRegisterFunction('getThroughputWidthForAngular__update' + this.computeHash([]), () => this.getThroughputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputWidthForAngular__update' + this.computeHash([]), () => this.getThroughputWidthForAngular__update())
        )).then(__v => this.getThroughputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatisticsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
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
        const val_$: string = "2rem";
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

    public getHeadIdValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ID";
        return val_$;
    }

    private getHeadIdValueForAngular__CachedResult: string = undefined;
    public getHeadIdValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadIdValueForAngular__CachedResult === undefined) {
            this.getHeadIdValueForAngular__CachedResult = null;
            this.getHeadIdValueForAngular__update();
        }
        return this.getHeadIdValueForAngular__CachedResult;
    }

    public getHeadIdValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadIdValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadIdValueForAngular__update' + this.computeHash([]), () => this.getHeadIdValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadIdValueForAngular__update' + this.computeHash([]), () => this.getHeadIdValueForAngular__update())
        )).then(__v => this.getHeadIdValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadIdValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadIdValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadIdWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getHeadIdWidthForAngular__CachedResult: string = undefined;
    public getHeadIdWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadIdWidthForAngular__CachedResult === undefined) {
            this.getHeadIdWidthForAngular__CachedResult = null;
            this.getHeadIdWidthForAngular__update();
        }
        return this.getHeadIdWidthForAngular__CachedResult;
    }

    public getHeadIdWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadIdWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadIdWidthForAngular__update' + this.computeHash([]), () => this.getHeadIdWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadIdWidthForAngular__update' + this.computeHash([]), () => this.getHeadIdWidthForAngular__update())
        )).then(__v => this.getHeadIdWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadIdWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadIdWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadColourValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Colour";
        return val_$;
    }

    private getHeadColourValueForAngular__CachedResult: string = undefined;
    public getHeadColourValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadColourValueForAngular__CachedResult === undefined) {
            this.getHeadColourValueForAngular__CachedResult = null;
            this.getHeadColourValueForAngular__update();
        }
        return this.getHeadColourValueForAngular__CachedResult;
    }

    public getHeadColourValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadColourValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadColourValueForAngular__update' + this.computeHash([]), () => this.getHeadColourValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadColourValueForAngular__update' + this.computeHash([]), () => this.getHeadColourValueForAngular__update())
        )).then(__v => this.getHeadColourValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadColourValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadColourValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadColourWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getHeadColourWidthForAngular__CachedResult: string = undefined;
    public getHeadColourWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadColourWidthForAngular__CachedResult === undefined) {
            this.getHeadColourWidthForAngular__CachedResult = null;
            this.getHeadColourWidthForAngular__update();
        }
        return this.getHeadColourWidthForAngular__CachedResult;
    }

    public getHeadColourWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadColourWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadColourWidthForAngular__update' + this.computeHash([]), () => this.getHeadColourWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadColourWidthForAngular__update' + this.computeHash([]), () => this.getHeadColourWidthForAngular__update())
        )).then(__v => this.getHeadColourWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadColourWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadColourWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getHeadMachineValueForAngular__CachedResult: string = undefined;
    public getHeadMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadMachineValueForAngular__CachedResult === undefined) {
            this.getHeadMachineValueForAngular__CachedResult = null;
            this.getHeadMachineValueForAngular__update();
        }
        return this.getHeadMachineValueForAngular__CachedResult;
    }

    public getHeadMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadMachineValueForAngular__update' + this.computeHash([]), () => this.getHeadMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadMachineValueForAngular__update' + this.computeHash([]), () => this.getHeadMachineValueForAngular__update())
        )).then(__v => this.getHeadMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadMachineWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getHeadMachineWidthForAngular__CachedResult: string = undefined;
    public getHeadMachineWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadMachineWidthForAngular__CachedResult === undefined) {
            this.getHeadMachineWidthForAngular__CachedResult = null;
            this.getHeadMachineWidthForAngular__update();
        }
        return this.getHeadMachineWidthForAngular__CachedResult;
    }

    public getHeadMachineWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadMachineWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadMachineWidthForAngular__update' + this.computeHash([]), () => this.getHeadMachineWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadMachineWidthForAngular__update' + this.computeHash([]), () => this.getHeadMachineWidthForAngular__update())
        )).then(__v => this.getHeadMachineWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadMachineWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadMachineWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadProgressValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Progress";
        return val_$;
    }

    private getHeadProgressValueForAngular__CachedResult: string = undefined;
    public getHeadProgressValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadProgressValueForAngular__CachedResult === undefined) {
            this.getHeadProgressValueForAngular__CachedResult = null;
            this.getHeadProgressValueForAngular__update();
        }
        return this.getHeadProgressValueForAngular__CachedResult;
    }

    public getHeadProgressValueForAngular__update(): void {
        
        Promise.resolve(this.getHeadProgressValueForAngular(
            this.createDomainObserverRegisterFunction('getHeadProgressValueForAngular__update' + this.computeHash([]), () => this.getHeadProgressValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadProgressValueForAngular__update' + this.computeHash([]), () => this.getHeadProgressValueForAngular__update())
        )).then(__v => this.getHeadProgressValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadProgressValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadProgressValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeadProgressWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getHeadProgressWidthForAngular__CachedResult: string = undefined;
    public getHeadProgressWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadProgressWidthForAngular__CachedResult === undefined) {
            this.getHeadProgressWidthForAngular__CachedResult = null;
            this.getHeadProgressWidthForAngular__update();
        }
        return this.getHeadProgressWidthForAngular__CachedResult;
    }

    public getHeadProgressWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeadProgressWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeadProgressWidthForAngular__update' + this.computeHash([]), () => this.getHeadProgressWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadProgressWidthForAngular__update' + this.computeHash([]), () => this.getHeadProgressWidthForAngular__update())
        )).then(__v => this.getHeadProgressWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadProgressWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeadProgressWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getHeaderRowHeightForAngular__CachedResult: string = undefined;
    public getHeaderRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderRowHeightForAngular__CachedResult === undefined) {
            this.getHeaderRowHeightForAngular__CachedResult = null;
            this.getHeaderRowHeightForAngular__update();
        }
        return this.getHeaderRowHeightForAngular__CachedResult;
    }

    public getHeaderRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getHeaderRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getHeaderRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderRowHeightForAngular__update' + this.computeHash([]), () => this.getHeaderRowHeightForAngular__update())
        )).then(__v => this.getHeaderRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getListed(val_$_$0: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return null;
    }

    public getIdText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowIdValue(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getIdText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowIdValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowIdValueForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowIdValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowIdValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowIdValueForAngular__update(shown);
        }
        return this.getRowIdValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowIdValueForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowIdValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowIdValueForAngular__update' + this.computeHash([shown]), () => this.getRowIdValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowIdValueForAngular__update' + this.computeHash([shown]), () => this.getRowIdValueForAngular__update(shown))
        )).then(__v => this.getRowIdValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowIdValueForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowIdValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowIdWidth(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getRowIdWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowIdWidthForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowIdWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowIdWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowIdWidthForAngular__update(shown);
        }
        return this.getRowIdWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowIdWidthForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowIdWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowIdWidthForAngular__update' + this.computeHash([shown]), () => this.getRowIdWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowIdWidthForAngular__update' + this.computeHash([shown]), () => this.getRowIdWidthForAngular__update(shown))
        )).then(__v => this.getRowIdWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowIdWidthForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowIdWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getColourName(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowColourValue(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getColourName(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowColourValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowColourValueForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowColourValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowColourValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowColourValueForAngular__update(shown);
        }
        return this.getRowColourValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowColourValueForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowColourValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowColourValueForAngular__update' + this.computeHash([shown]), () => this.getRowColourValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowColourValueForAngular__update' + this.computeHash([shown]), () => this.getRowColourValueForAngular__update(shown))
        )).then(__v => this.getRowColourValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowColourValueForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowColourValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowColourWidth(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "8rem";
        return val_$;
    }

    private getRowColourWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowColourWidthForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowColourWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowColourWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowColourWidthForAngular__update(shown);
        }
        return this.getRowColourWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowColourWidthForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowColourWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowColourWidthForAngular__update' + this.computeHash([shown]), () => this.getRowColourWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowColourWidthForAngular__update' + this.computeHash([shown]), () => this.getRowColourWidthForAngular__update(shown))
        )).then(__v => this.getRowColourWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowColourWidthForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowColourWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowMachineValue(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getMachineText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowMachineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowMachineValueForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowMachineValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowMachineValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowMachineValueForAngular__update(shown);
        }
        return this.getRowMachineValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowMachineValueForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowMachineValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowMachineValueForAngular__update' + this.computeHash([shown]), () => this.getRowMachineValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowMachineValueForAngular__update' + this.computeHash([shown]), () => this.getRowMachineValueForAngular__update(shown))
        )).then(__v => this.getRowMachineValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowMachineValueForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowMachineValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowMachineWidth(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "14rem";
        return val_$;
    }

    private getRowMachineWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowMachineWidthForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowMachineWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowMachineWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowMachineWidthForAngular__update(shown);
        }
        return this.getRowMachineWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowMachineWidthForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowMachineWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowMachineWidthForAngular__update' + this.computeHash([shown]), () => this.getRowMachineWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowMachineWidthForAngular__update' + this.computeHash([shown]), () => this.getRowMachineWidthForAngular__update(shown))
        )).then(__v => this.getRowMachineWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowMachineWidthForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowMachineWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowProgressValue(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = this.getProgressText(shown, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowProgressValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowProgressValueForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowProgressValueForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowProgressValueForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowProgressValueForAngular__update(shown);
        }
        return this.getRowProgressValueForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowProgressValueForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowProgressValueForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowProgressValueForAngular__update' + this.computeHash([shown]), () => this.getRowProgressValueForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowProgressValueForAngular__update' + this.computeHash([shown]), () => this.getRowProgressValueForAngular__update(shown))
        )).then(__v => this.getRowProgressValueForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowProgressValueForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowProgressValue(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowProgressWidth(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "6rem";
        return val_$;
    }

    private getRowProgressWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowProgressWidthForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowProgressWidthForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getRowProgressWidthForAngular__CachedResult.set([shown.getGemId()], null);
            this.getRowProgressWidthForAngular__update(shown);
        }
        return this.getRowProgressWidthForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getRowProgressWidthForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getRowProgressWidthForAngular(shown,
            this.createDomainObserverRegisterFunction('getRowProgressWidthForAngular__update' + this.computeHash([shown]), () => this.getRowProgressWidthForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getRowProgressWidthForAngular__update' + this.computeHash([shown]), () => this.getRowProgressWidthForAngular__update(shown))
        )).then(__v => this.getRowProgressWidthForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowProgressWidthForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getRowProgressWidth(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowHeight(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPackageRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPackageRowHeightForAngular__ChangeDetection(shown: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowHeightForAngular__CachedResult.get([shown.getGemId()]) === undefined) {
            this.getPackageRowHeightForAngular__CachedResult.set([shown.getGemId()], null);
            this.getPackageRowHeightForAngular__update(shown);
        }
        return this.getPackageRowHeightForAngular__CachedResult.get([shown.getGemId()]);
    }

    public getPackageRowHeightForAngular__update(shown: SimPackage): void {
        
        Promise.resolve(this.getPackageRowHeightForAngular(shown,
            this.createDomainObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([shown]), () => this.getPackageRowHeightForAngular__update(shown)),
            this.createStateVarObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([shown]), () => this.getPackageRowHeightForAngular__update(shown))
        )).then(__v => this.getPackageRowHeightForAngular__CachedResult.set([shown.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPackageRowHeightForAngular(shown: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(shown);
        return this.getPackageRowHeight(shown, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getListed((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt2IterableForAngular__CachedResult: Array<SimPackage> = undefined;
    public getIt2IterableForAngular__ChangeDetection(): Array<SimPackage> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt2Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getPackageListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getPackageListHeightForAngular__CachedResult: string = undefined;
    public getPackageListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageListHeightForAngular__CachedResult === undefined) {
            this.getPackageListHeightForAngular__CachedResult = null;
            this.getPackageListHeightForAngular__update();
        }
        return this.getPackageListHeightForAngular__CachedResult;
    }

    public getPackageListHeightForAngular__update(): void {
        
        Promise.resolve(this.getPackageListHeightForAngular(
            this.createDomainObserverRegisterFunction('getPackageListHeightForAngular__update' + this.computeHash([]), () => this.getPackageListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageListHeightForAngular__update' + this.computeHash([]), () => this.getPackageListHeightForAngular__update())
        )).then(__v => this.getPackageListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTrackingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getTrackingHeightForAngular__CachedResult: string = undefined;
    public getTrackingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingHeightForAngular__CachedResult === undefined) {
            this.getTrackingHeightForAngular__CachedResult = null;
            this.getTrackingHeightForAngular__update();
        }
        return this.getTrackingHeightForAngular__CachedResult;
    }

    public getTrackingHeightForAngular__update(): void {
        
        Promise.resolve(this.getTrackingHeightForAngular(
            this.createDomainObserverRegisterFunction('getTrackingHeightForAngular__update' + this.computeHash([]), () => this.getTrackingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingHeightForAngular__update' + this.computeHash([]), () => this.getTrackingHeightForAngular__update())
        )).then(__v => this.getTrackingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTrackingRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "0.25rem";
        return val_$;
    }

    private getTrackingRowGapForAngular__CachedResult: string = undefined;
    public getTrackingRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingRowGapForAngular__CachedResult === undefined) {
            this.getTrackingRowGapForAngular__CachedResult = null;
            this.getTrackingRowGapForAngular__update();
        }
        return this.getTrackingRowGapForAngular__CachedResult;
    }

    public getTrackingRowGapForAngular__update(): void {
        
        Promise.resolve(this.getTrackingRowGapForAngular(
            this.createDomainObserverRegisterFunction('getTrackingRowGapForAngular__update' + this.computeHash([]), () => this.getTrackingRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingRowGapForAngular__update' + this.computeHash([]), () => this.getTrackingRowGapForAngular__update())
        )).then(__v => this.getTrackingRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isRunActive(__regObsToDomainObj, __regObsToStateVar);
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

    public async isNoRun(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        return null;
    }

    public getNoRunHintValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "no run active";
        return val_$;
    }

    private getNoRunHintValueForAngular__CachedResult: string = undefined;
    public getNoRunHintValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunHintValueForAngular__CachedResult === undefined) {
            this.getNoRunHintValueForAngular__CachedResult = null;
            this.getNoRunHintValueForAngular__update();
        }
        return this.getNoRunHintValueForAngular__CachedResult;
    }

    public getNoRunHintValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunHintValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunHintValueForAngular__update' + this.computeHash([]), () => this.getNoRunHintValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunHintValueForAngular__update' + this.computeHash([]), () => this.getNoRunHintValueForAngular__update())
        )).then(__v => this.getNoRunHintValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunHintValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunHintValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getGuard3Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<boolean> {
        if (false){
            return null;
        }
        return await this.isNoRun(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getListed((await GemListUtil.toArraySync((await this.getSimPackages()))))));
            for(let index = 0; index < array.length; index++) {
                let shown = array[index];
                {
                }
            }
        }
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initIt2Iterable();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimPackage_subscribeManagerEvents());
        await this.initSimPackages();
    }

    public async destroy() {
        await FtdtManager.removeObserver(this);
    }

    public async notifySimPackageDeleted(gemId_$: number) {
        this.notifySimPackagesObservers();
    }

    public async notifySimPackageAdded(val_$: SimPackage) {
        this.notifySimPackagesObservers();
    }
}
PackageTrackingTOP["__class"] = "gui.PackageTrackingTOP";
PackageTrackingTOP["__interfaces"] = ["ftdt.FtdtObserver"];




