/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { EmptyFtdtObserver } from 'ftdt/EmptyFtdtObserver';
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimPackage } from 'ftdt/SimPackage';
import { SimulationService } from 'ftdt/SimulationService';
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

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    /*private*/ _simPackages: Array<SimPackage>;

    _simPackagesSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
        if (this._simPackages === undefined) { this._simPackages = null; }
        this._simPackagesSetExternally = false;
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

    public getTitleTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Package tracking";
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

    public isRunActive(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getColourCountsText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getColourTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getColourCountsText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getColourTextValueForAngular__CachedResult: string = undefined;
    public getColourTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getColourTextValueForAngular__CachedResult === undefined) {
            this.getColourTextValueForAngular__CachedResult = null;
            this.getColourTextValueForAngular__update();
        }
        return this.getColourTextValueForAngular__CachedResult;
    }

    public getColourTextValueForAngular__update(): void {
        
        Promise.resolve(this.getColourTextValueForAngular(
            this.createDomainObserverRegisterFunction('getColourTextValueForAngular__update' + this.computeHash([]), () => this.getColourTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getColourTextValueForAngular__update' + this.computeHash([]), () => this.getColourTextValueForAngular__update())
        )).then(__v => this.getColourTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getColourTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getColourTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLeadTimeText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getLeadTimeTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getLeadTimeText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getLeadTimeTextValueForAngular__CachedResult: string = undefined;
    public getLeadTimeTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLeadTimeTextValueForAngular__CachedResult === undefined) {
            this.getLeadTimeTextValueForAngular__CachedResult = null;
            this.getLeadTimeTextValueForAngular__update();
        }
        return this.getLeadTimeTextValueForAngular__CachedResult;
    }

    public getLeadTimeTextValueForAngular__update(): void {
        
        Promise.resolve(this.getLeadTimeTextValueForAngular(
            this.createDomainObserverRegisterFunction('getLeadTimeTextValueForAngular__update' + this.computeHash([]), () => this.getLeadTimeTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLeadTimeTextValueForAngular__update' + this.computeHash([]), () => this.getLeadTimeTextValueForAngular__update())
        )).then(__v => this.getLeadTimeTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLeadTimeTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLeadTimeTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getThroughputText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return null;
    }

    public getThroughputTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = this.getThroughputText(__regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getThroughputTextValueForAngular__CachedResult: string = undefined;
    public getThroughputTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getThroughputTextValueForAngular__CachedResult === undefined) {
            this.getThroughputTextValueForAngular__CachedResult = null;
            this.getThroughputTextValueForAngular__update();
        }
        return this.getThroughputTextValueForAngular__CachedResult;
    }

    public getThroughputTextValueForAngular__update(): void {
        
        Promise.resolve(this.getThroughputTextValueForAngular(
            this.createDomainObserverRegisterFunction('getThroughputTextValueForAngular__update' + this.computeHash([]), () => this.getThroughputTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getThroughputTextValueForAngular__update' + this.computeHash([]), () => this.getThroughputTextValueForAngular__update())
        )).then(__v => this.getThroughputTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getThroughputTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getThroughputTextValue(__regObsToDomainObj, __regObsToStateVar);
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

    public getTableHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTableHeaderHeightForAngular__CachedResult: string = undefined;
    public getTableHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTableHeaderHeightForAngular__CachedResult === undefined) {
            this.getTableHeaderHeightForAngular__CachedResult = null;
            this.getTableHeaderHeightForAngular__update();
        }
        return this.getTableHeaderHeightForAngular__CachedResult;
    }

    public getTableHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getTableHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getTableHeaderHeightForAngular__update' + this.computeHash([]), () => this.getTableHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTableHeaderHeightForAngular__update' + this.computeHash([]), () => this.getTableHeaderHeightForAngular__update())
        )).then(__v => this.getTableHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTableHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTableHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getRows(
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

    public getGemText3Value(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = this.getIdText(p, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText3ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText3ValueForAngular__ChangeDetection(p: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText3ValueForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getGemText3ValueForAngular__CachedResult.set([p.getGemId()], null);
            this.getGemText3ValueForAngular__update(p);
        }
        return this.getGemText3ValueForAngular__CachedResult.get([p.getGemId()]);
    }

    public getGemText3ValueForAngular__update(p: SimPackage): void {
        
        Promise.resolve(this.getGemText3ValueForAngular(p,
            this.createDomainObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([p]), () => this.getGemText3ValueForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getGemText3ValueForAngular__update' + this.computeHash([p]), () => this.getGemText3ValueForAngular__update(p))
        )).then(__v => this.getGemText3ValueForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText3ValueForAngular(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getGemText3Value(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getColourOf(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText4Value(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = this.getColourOf(p, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText4ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText4ValueForAngular__ChangeDetection(p: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText4ValueForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getGemText4ValueForAngular__CachedResult.set([p.getGemId()], null);
            this.getGemText4ValueForAngular__update(p);
        }
        return this.getGemText4ValueForAngular__CachedResult.get([p.getGemId()]);
    }

    public getGemText4ValueForAngular__update(p: SimPackage): void {
        
        Promise.resolve(this.getGemText4ValueForAngular(p,
            this.createDomainObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([p]), () => this.getGemText4ValueForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getGemText4ValueForAngular__update' + this.computeHash([p]), () => this.getGemText4ValueForAngular__update(p))
        )).then(__v => this.getGemText4ValueForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText4ValueForAngular(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getGemText4Value(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineOf(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText5Value(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = this.getMachineOf(p, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText5ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText5ValueForAngular__ChangeDetection(p: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText5ValueForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getGemText5ValueForAngular__CachedResult.set([p.getGemId()], null);
            this.getGemText5ValueForAngular__update(p);
        }
        return this.getGemText5ValueForAngular__CachedResult.get([p.getGemId()]);
    }

    public getGemText5ValueForAngular__update(p: SimPackage): void {
        
        Promise.resolve(this.getGemText5ValueForAngular(p,
            this.createDomainObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([p]), () => this.getGemText5ValueForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getGemText5ValueForAngular__update' + this.computeHash([p]), () => this.getGemText5ValueForAngular__update(p))
        )).then(__v => this.getGemText5ValueForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText5ValueForAngular(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getGemText5Value(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getProgressOf(val_$_$0: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getGemText6Value(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = this.getProgressOf(p, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getGemText6ValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGemText6ValueForAngular__ChangeDetection(p: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemText6ValueForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getGemText6ValueForAngular__CachedResult.set([p.getGemId()], null);
            this.getGemText6ValueForAngular__update(p);
        }
        return this.getGemText6ValueForAngular__CachedResult.get([p.getGemId()]);
    }

    public getGemText6ValueForAngular__update(p: SimPackage): void {
        
        Promise.resolve(this.getGemText6ValueForAngular(p,
            this.createDomainObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([p]), () => this.getGemText6ValueForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getGemText6ValueForAngular__update' + this.computeHash([p]), () => this.getGemText6ValueForAngular__update(p))
        )).then(__v => this.getGemText6ValueForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getGemText6ValueForAngular(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getGemText6Value(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public getPackageRowHeight(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPackageRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getPackageRowHeightForAngular__ChangeDetection(p: SimPackage): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowHeightForAngular__CachedResult.get([p.getGemId()]) === undefined) {
            this.getPackageRowHeightForAngular__CachedResult.set([p.getGemId()], null);
            this.getPackageRowHeightForAngular__update(p);
        }
        return this.getPackageRowHeightForAngular__CachedResult.get([p.getGemId()]);
    }

    public getPackageRowHeightForAngular__update(p: SimPackage): void {
        
        Promise.resolve(this.getPackageRowHeightForAngular(p,
            this.createDomainObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([p]), () => this.getPackageRowHeightForAngular__update(p)),
            this.createStateVarObserverRegisterFunction('getPackageRowHeightForAngular__update' + this.computeHash([p]), () => this.getPackageRowHeightForAngular__update(p))
        )).then(__v => this.getPackageRowHeightForAngular__CachedResult.set([p.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getPackageRowHeightForAngular(p: SimPackage, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(p);
        return this.getPackageRowHeight(p, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt2Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<SimPackage>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getRows(__regObsToDomainObj, __regObsToStateVar)));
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

    public getPackageRowsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPackageRowsHeightForAngular__CachedResult: string = undefined;
    public getPackageRowsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPackageRowsHeightForAngular__CachedResult === undefined) {
            this.getPackageRowsHeightForAngular__CachedResult = null;
            this.getPackageRowsHeightForAngular__update();
        }
        return this.getPackageRowsHeightForAngular__CachedResult;
    }

    public getPackageRowsHeightForAngular__update(): void {
        
        Promise.resolve(this.getPackageRowsHeightForAngular(
            this.createDomainObserverRegisterFunction('getPackageRowsHeightForAngular__update' + this.computeHash([]), () => this.getPackageRowsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPackageRowsHeightForAngular__update' + this.computeHash([]), () => this.getPackageRowsHeightForAngular__update())
        )).then(__v => this.getPackageRowsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPackageRowsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPackageRowsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveAreaHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getActiveAreaHeightForAngular__CachedResult: string = undefined;
    public getActiveAreaHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveAreaHeightForAngular__CachedResult === undefined) {
            this.getActiveAreaHeightForAngular__CachedResult = null;
            this.getActiveAreaHeightForAngular__update();
        }
        return this.getActiveAreaHeightForAngular__CachedResult;
    }

    public getActiveAreaHeightForAngular__update(): void {
        
        Promise.resolve(this.getActiveAreaHeightForAngular(
            this.createDomainObserverRegisterFunction('getActiveAreaHeightForAngular__update' + this.computeHash([]), () => this.getActiveAreaHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveAreaHeightForAngular__update' + this.computeHash([]), () => this.getActiveAreaHeightForAngular__update())
        )).then(__v => this.getActiveAreaHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveAreaHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveAreaHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNoRunTextValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "No run active.";
        return val_$;
    }

    private getNoRunTextValueForAngular__CachedResult: string = undefined;
    public getNoRunTextValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNoRunTextValueForAngular__CachedResult === undefined) {
            this.getNoRunTextValueForAngular__CachedResult = null;
            this.getNoRunTextValueForAngular__update();
        }
        return this.getNoRunTextValueForAngular__CachedResult;
    }

    public getNoRunTextValueForAngular__update(): void {
        
        Promise.resolve(this.getNoRunTextValueForAngular(
            this.createDomainObserverRegisterFunction('getNoRunTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunTextValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNoRunTextValueForAngular__update' + this.computeHash([]), () => this.getNoRunTextValueForAngular__update())
        )).then(__v => this.getNoRunTextValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNoRunTextValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNoRunTextValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard1Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.isRunActive(__regObsToDomainObj, __regObsToStateVar);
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

    public getTrackingColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getTrackingColumnHeightForAngular__CachedResult: string = undefined;
    public getTrackingColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTrackingColumnHeightForAngular__CachedResult === undefined) {
            this.getTrackingColumnHeightForAngular__CachedResult = null;
            this.getTrackingColumnHeightForAngular__update();
        }
        return this.getTrackingColumnHeightForAngular__CachedResult;
    }

    public getTrackingColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getTrackingColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getTrackingColumnHeightForAngular__update' + this.computeHash([]), () => this.getTrackingColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTrackingColumnHeightForAngular__update' + this.computeHash([]), () => this.getTrackingColumnHeightForAngular__update())
        )).then(__v => this.getTrackingColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTrackingColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTrackingColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    async initIt2Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getRows()));
            for(let index = 0; index < array.length; index++) {
                let p = array[index];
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

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
        await this.initSimPackages();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await FtdtManager.addObserver(this);
        await CommandManager.executeCommand<any>(new SimPackage_subscribeManagerEvents());
        await this.initSimulationService();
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




