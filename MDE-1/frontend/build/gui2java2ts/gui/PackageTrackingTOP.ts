/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulationService } from 'ftdt/SimulationService';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class PackageTrackingTOP {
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    public constructor() {
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.PackageTracking" + this.uniqueIdentifier);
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

    public getTrackingTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Package tracking";
        return val_$;
    }

    private getTrackingTitleValueForAngular__CachedResult: string = undefined;
    public getTrackingTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingTitleValueForAngular__CachedResult === undefined) {
            this.getTrackingTitleValueForAngular__CachedResult = null;
            this.getTrackingTitleValueForAngular__update();
        }
        return this.getTrackingTitleValueForAngular__CachedResult;
    }

    public getTrackingTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getTrackingTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getTrackingTitleValueForAngular__update' + this.computeHash([]), () => this.getTrackingTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingTitleValueForAngular__update' + this.computeHash([]), () => this.getTrackingTitleValueForAngular__update())
        )).then(__v => this.getTrackingTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public isTrackingIdle(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getNoRunHintValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No run active";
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

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isTrackingIdle(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public getTrackingHintHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTrackingHintHeightForAngular__CachedResult: string = undefined;
    public getTrackingHintHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingHintHeightForAngular__CachedResult === undefined) {
            this.getTrackingHintHeightForAngular__CachedResult = null;
            this.getTrackingHintHeightForAngular__update();
        }
        return this.getTrackingHintHeightForAngular__CachedResult;
    }

    public getTrackingHintHeightForAngular__update(): void {
        
        Promise.resolve(this.getTrackingHintHeightForAngular(
            this.createDomainObserverRegisterFunction('getTrackingHintHeightForAngular__update' + this.computeHash([]), () => this.getTrackingHintHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingHintHeightForAngular__update' + this.computeHash([]), () => this.getTrackingHintHeightForAngular__update())
        )).then(__v => this.getTrackingHintHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingHintHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingHintHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public isTrackingActive(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public colourInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getColourSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.colourInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getColourSummaryValueForAngular__CachedResult: string = undefined;
    public getColourSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColourSummaryValueForAngular__CachedResult === undefined) {
            this.getColourSummaryValueForAngular__CachedResult = null;
            this.getColourSummaryValueForAngular__update();
        }
        return this.getColourSummaryValueForAngular__CachedResult;
    }

    public getColourSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getColourSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getColourSummaryValueForAngular__update' + this.computeHash([]), () => this.getColourSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColourSummaryValueForAngular__update' + this.computeHash([]), () => this.getColourSummaryValueForAngular__update())
        )).then(__v => this.getColourSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColourSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColourSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public statisticsInfo(val_$_$0: SimulationService, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStatisticsSummaryValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.statisticsInfo(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatisticsSummaryValueForAngular__CachedResult: string = undefined;
    public getStatisticsSummaryValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatisticsSummaryValueForAngular__CachedResult === undefined) {
            this.getStatisticsSummaryValueForAngular__CachedResult = null;
            this.getStatisticsSummaryValueForAngular__update();
        }
        return this.getStatisticsSummaryValueForAngular__CachedResult;
    }

    public getStatisticsSummaryValueForAngular__update(): void {
        
        Promise.resolve(this.getStatisticsSummaryValueForAngular(
            this.createDomainObserverRegisterFunction('getStatisticsSummaryValueForAngular__update' + this.computeHash([]), () => this.getStatisticsSummaryValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatisticsSummaryValueForAngular__update' + this.computeHash([]), () => this.getStatisticsSummaryValueForAngular__update())
        )).then(__v => this.getStatisticsSummaryValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatisticsSummaryValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatisticsSummaryValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderIdWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8ch";
        return val_$;
    }

    private getHeaderIdWidthForAngular__CachedResult: string = undefined;
    public getHeaderIdWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderIdWidthForAngular__CachedResult === undefined) {
            this.getHeaderIdWidthForAngular__CachedResult = null;
            this.getHeaderIdWidthForAngular__update();
        }
        return this.getHeaderIdWidthForAngular__CachedResult;
    }

    public getHeaderIdWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderIdWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderIdWidthForAngular__update' + this.computeHash([]), () => this.getHeaderIdWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderIdWidthForAngular__update' + this.computeHash([]), () => this.getHeaderIdWidthForAngular__update())
        )).then(__v => this.getHeaderIdWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderIdWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderIdWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderIdValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ID";
        return val_$;
    }

    private getHeaderIdValueForAngular__CachedResult: string = undefined;
    public getHeaderIdValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderIdValueForAngular__CachedResult === undefined) {
            this.getHeaderIdValueForAngular__CachedResult = null;
            this.getHeaderIdValueForAngular__update();
        }
        return this.getHeaderIdValueForAngular__CachedResult;
    }

    public getHeaderIdValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderIdValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderIdValueForAngular__update' + this.computeHash([]), () => this.getHeaderIdValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderIdValueForAngular__update' + this.computeHash([]), () => this.getHeaderIdValueForAngular__update())
        )).then(__v => this.getHeaderIdValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderIdValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderIdValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderColourWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10ch";
        return val_$;
    }

    private getHeaderColourWidthForAngular__CachedResult: string = undefined;
    public getHeaderColourWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderColourWidthForAngular__CachedResult === undefined) {
            this.getHeaderColourWidthForAngular__CachedResult = null;
            this.getHeaderColourWidthForAngular__update();
        }
        return this.getHeaderColourWidthForAngular__CachedResult;
    }

    public getHeaderColourWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderColourWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderColourWidthForAngular__update' + this.computeHash([]), () => this.getHeaderColourWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderColourWidthForAngular__update' + this.computeHash([]), () => this.getHeaderColourWidthForAngular__update())
        )).then(__v => this.getHeaderColourWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderColourWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderColourWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderColourValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Colour";
        return val_$;
    }

    private getHeaderColourValueForAngular__CachedResult: string = undefined;
    public getHeaderColourValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderColourValueForAngular__CachedResult === undefined) {
            this.getHeaderColourValueForAngular__CachedResult = null;
            this.getHeaderColourValueForAngular__update();
        }
        return this.getHeaderColourValueForAngular__CachedResult;
    }

    public getHeaderColourValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderColourValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderColourValueForAngular__update' + this.computeHash([]), () => this.getHeaderColourValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderColourValueForAngular__update' + this.computeHash([]), () => this.getHeaderColourValueForAngular__update())
        )).then(__v => this.getHeaderColourValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderColourValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderColourValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderMachineWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getHeaderMachineWidthForAngular__CachedResult: string = undefined;
    public getHeaderMachineWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderMachineWidthForAngular__CachedResult === undefined) {
            this.getHeaderMachineWidthForAngular__CachedResult = null;
            this.getHeaderMachineWidthForAngular__update();
        }
        return this.getHeaderMachineWidthForAngular__CachedResult;
    }

    public getHeaderMachineWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderMachineWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderMachineWidthForAngular__update' + this.computeHash([]), () => this.getHeaderMachineWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderMachineWidthForAngular__update' + this.computeHash([]), () => this.getHeaderMachineWidthForAngular__update())
        )).then(__v => this.getHeaderMachineWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderMachineWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderMachineWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderMachineValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine";
        return val_$;
    }

    private getHeaderMachineValueForAngular__CachedResult: string = undefined;
    public getHeaderMachineValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderMachineValueForAngular__CachedResult === undefined) {
            this.getHeaderMachineValueForAngular__CachedResult = null;
            this.getHeaderMachineValueForAngular__update();
        }
        return this.getHeaderMachineValueForAngular__CachedResult;
    }

    public getHeaderMachineValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderMachineValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderMachineValueForAngular__update' + this.computeHash([]), () => this.getHeaderMachineValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderMachineValueForAngular__update' + this.computeHash([]), () => this.getHeaderMachineValueForAngular__update())
        )).then(__v => this.getHeaderMachineValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderMachineValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderMachineValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderProgressWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getHeaderProgressWidthForAngular__CachedResult: string = undefined;
    public getHeaderProgressWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderProgressWidthForAngular__CachedResult === undefined) {
            this.getHeaderProgressWidthForAngular__CachedResult = null;
            this.getHeaderProgressWidthForAngular__update();
        }
        return this.getHeaderProgressWidthForAngular__CachedResult;
    }

    public getHeaderProgressWidthForAngular__update(): void {
        
        Promise.resolve(this.getHeaderProgressWidthForAngular(
            this.createDomainObserverRegisterFunction('getHeaderProgressWidthForAngular__update' + this.computeHash([]), () => this.getHeaderProgressWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderProgressWidthForAngular__update' + this.computeHash([]), () => this.getHeaderProgressWidthForAngular__update())
        )).then(__v => this.getHeaderProgressWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderProgressWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderProgressWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderProgressValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Progress";
        return val_$;
    }

    private getHeaderProgressValueForAngular__CachedResult: string = undefined;
    public getHeaderProgressValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeaderProgressValueForAngular__CachedResult === undefined) {
            this.getHeaderProgressValueForAngular__CachedResult = null;
            this.getHeaderProgressValueForAngular__update();
        }
        return this.getHeaderProgressValueForAngular__CachedResult;
    }

    public getHeaderProgressValueForAngular__update(): void {
        
        Promise.resolve(this.getHeaderProgressValueForAngular(
            this.createDomainObserverRegisterFunction('getHeaderProgressValueForAngular__update' + this.computeHash([]), () => this.getHeaderProgressValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeaderProgressValueForAngular__update' + this.computeHash([]), () => this.getHeaderProgressValueForAngular__update())
        )).then(__v => this.getHeaderProgressValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeaderProgressValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHeaderProgressValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHeaderRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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

    public async newestFirst(val_$_$0: Array<SimPackage>, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        return null;
    }

    public idText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowIdWidth(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = "8ch";
        return val_$;
    }

    private getRowIdWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowIdWidthForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowIdWidthForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowIdWidthForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowIdWidthForAngular__update(simPackage);
        }
        return this.getRowIdWidthForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowIdWidthForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowIdWidthForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowIdWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowIdWidthForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowIdWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowIdWidthForAngular__update(simPackage))
        )).then(__v => this.getRowIdWidthForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowIdWidthForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowIdWidth(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowIdValue(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = this.idText(simPackage, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowIdValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowIdValueForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowIdValueForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowIdValueForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowIdValueForAngular__update(simPackage);
        }
        return this.getRowIdValueForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowIdValueForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowIdValueForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowIdValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowIdValueForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowIdValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowIdValueForAngular__update(simPackage))
        )).then(__v => this.getRowIdValueForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowIdValueForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowIdValue(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public colourText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowColourWidth(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = "10ch";
        return val_$;
    }

    private getRowColourWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowColourWidthForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowColourWidthForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowColourWidthForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowColourWidthForAngular__update(simPackage);
        }
        return this.getRowColourWidthForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowColourWidthForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowColourWidthForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowColourWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowColourWidthForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowColourWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowColourWidthForAngular__update(simPackage))
        )).then(__v => this.getRowColourWidthForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowColourWidthForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowColourWidth(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowColourValue(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = this.colourText(simPackage, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowColourValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowColourValueForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowColourValueForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowColourValueForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowColourValueForAngular__update(simPackage);
        }
        return this.getRowColourValueForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowColourValueForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowColourValueForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowColourValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowColourValueForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowColourValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowColourValueForAngular__update(simPackage))
        )).then(__v => this.getRowColourValueForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowColourValueForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowColourValue(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public machineText(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowMachineWidth(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getRowMachineWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowMachineWidthForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowMachineWidthForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowMachineWidthForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowMachineWidthForAngular__update(simPackage);
        }
        return this.getRowMachineWidthForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowMachineWidthForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowMachineWidthForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowMachineWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowMachineWidthForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowMachineWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowMachineWidthForAngular__update(simPackage))
        )).then(__v => this.getRowMachineWidthForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowMachineWidthForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowMachineWidth(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowMachineValue(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = this.machineText(simPackage, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowMachineValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowMachineValueForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowMachineValueForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowMachineValueForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowMachineValueForAngular__update(simPackage);
        }
        return this.getRowMachineValueForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowMachineValueForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowMachineValueForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowMachineValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowMachineValueForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowMachineValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowMachineValueForAngular__update(simPackage))
        )).then(__v => this.getRowMachineValueForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowMachineValueForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowMachineValue(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public progressInfo(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getRowProgressWidth(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = "18ch";
        return val_$;
    }

    private getRowProgressWidthForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowProgressWidthForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowProgressWidthForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowProgressWidthForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowProgressWidthForAngular__update(simPackage);
        }
        return this.getRowProgressWidthForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowProgressWidthForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowProgressWidthForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowProgressWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowProgressWidthForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowProgressWidthForAngular__update' + this.computeHash([simPackage]), () => this.getRowProgressWidthForAngular__update(simPackage))
        )).then(__v => this.getRowProgressWidthForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowProgressWidthForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowProgressWidth(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRowProgressValue(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = this.progressInfo(simPackage, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getRowProgressValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRowProgressValueForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowProgressValueForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getRowProgressValueForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getRowProgressValueForAngular__update(simPackage);
        }
        return this.getRowProgressValueForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getRowProgressValueForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getRowProgressValueForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getRowProgressValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowProgressValueForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getRowProgressValueForAngular__update' + this.computeHash([simPackage]), () => this.getRowProgressValueForAngular__update(simPackage))
        )).then(__v => this.getRowProgressValueForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRowProgressValueForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getRowProgressValue(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowHeight(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPackageRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPackageRowHeightForAngular__ChangeDetection(simPackage: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowHeightForAngular__CachedResult.get([simPackage.getGemId()]) === undefined) {
            this.getPackageRowHeightForAngular__CachedResult.set([simPackage.getGemId()], null);
            this.getPackageRowHeightForAngular__update(simPackage);
        }
        return this.getPackageRowHeightForAngular__CachedResult.get([simPackage.getGemId()]);
    }

    public getPackageRowHeightForAngular__update(simPackage: SimPackage): void {
        
        Promise.resolve(this.getPackageRowHeightForAngular(simPackage,
            this.createDomainObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([simPackage]), () => this.getPackageRowHeightForAngular__update(simPackage)),
            this.createStateVarObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([simPackage]), () => this.getPackageRowHeightForAngular__update(simPackage))
        )).then(__v => this.getPackageRowHeightForAngular__CachedResult.set([simPackage.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPackageRowHeightForAngular(simPackage: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(simPackage);
        return this.getPackageRowHeight(simPackage, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimPackages(__regObsToDomainObj, __regObsToStateVar)), "_simPackages"))), __regObsToDomainObj, __regObsToStateVar)));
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

    public getRowListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRowListHeightForAngular__CachedResult: string = undefined;
    public getRowListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowListHeightForAngular__CachedResult === undefined) {
            this.getRowListHeightForAngular__CachedResult = null;
            this.getRowListHeightForAngular__update();
        }
        return this.getRowListHeightForAngular__CachedResult;
    }

    public getRowListHeightForAngular__update(): void {
        
        Promise.resolve(this.getRowListHeightForAngular(
            this.createDomainObserverRegisterFunction('getRowListHeightForAngular__update' + this.computeHash([]), () => this.getRowListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRowListHeightForAngular__update' + this.computeHash([]), () => this.getRowListHeightForAngular__update())
        )).then(__v => this.getRowListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRowListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRowListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isTrackingActive(__regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService")), __regObsToDomainObj, __regObsToStateVar);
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

    public getTrackingActiveHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTrackingActiveHeightForAngular__CachedResult: string = undefined;
    public getTrackingActiveHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingActiveHeightForAngular__CachedResult === undefined) {
            this.getTrackingActiveHeightForAngular__CachedResult = null;
            this.getTrackingActiveHeightForAngular__update();
        }
        return this.getTrackingActiveHeightForAngular__CachedResult;
    }

    public getTrackingActiveHeightForAngular__update(): void {
        
        Promise.resolve(this.getTrackingActiveHeightForAngular(
            this.createDomainObserverRegisterFunction('getTrackingActiveHeightForAngular__update' + this.computeHash([]), () => this.getTrackingActiveHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingActiveHeightForAngular__update' + this.computeHash([]), () => this.getTrackingActiveHeightForAngular__update())
        )).then(__v => this.getTrackingActiveHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingActiveHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingActiveHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTrackingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.newestFirst((await GemListUtil.toArraySync((await this.getSimPackages()))))));
            for(let index = 0; index < array.length; index++) {
                let simPackage = array[index];
                {
                }
            }
        }
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initIt2Iterable();
    }

    async initSimPackages() {
        if (!this._simPackagesSetExternally){
            this.setSimPackagesInternal((await GemListUtil.toArraySync((await FtdtManager.getSimPackageList()))));
        }
        await this.initSimulationService();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimPackages();
    }

    public destroy() {
    }
}
PackageTrackingTOP["__class"] = "gui.PackageTrackingTOP";



