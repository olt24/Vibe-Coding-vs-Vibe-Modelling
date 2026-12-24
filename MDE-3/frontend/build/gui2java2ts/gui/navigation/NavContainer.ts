/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { FtdtManager } from 'ftdt/FtdtManager';
import { SimulationService } from 'ftdt/SimulationService';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export class NavContainer {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = NavContainer.nextId++;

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
            let hash: number = NavContainer.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.navigation.NavContainer" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.navigation.NavContainer" + this.uniqueIdentifier);
        }
    }

    public ngOnDestroy(): void {
        ComponentObserverManager.removeObservers("gui.navigation.NavContainer" + this.uniqueIdentifier);
    }


    protected _router: Router;

    /*private*/ _simulationService: SimulationService;

    _simulationServiceSetExternally: boolean;

    public constructor() {
        if (this._simulationService === undefined) { this._simulationService = null; }
        this._simulationServiceSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulationService", "gui.navigation.NavContainer" + this.uniqueIdentifier);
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

    public getGemNavItem2Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring";
        return val_$;
    }

    private getGemNavItem2TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem2TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem2TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem2TitleForAngular__CachedResult = null;
            this.getGemNavItem2TitleForAngular__update();
        }
        return this.getGemNavItem2TitleForAngular__CachedResult;
    }

    public getGemNavItem2TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem2TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem2TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem2TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TitleForAngular__update())
        )).then(__v => this.getGemNavItem2TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem2TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem2Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem2Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/Monitoring";
        return val_$;
    }

    private getGemNavItem2TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem2TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem2TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem2TargetForAngular__CachedResult = null;
            this.getGemNavItem2TargetForAngular__update();
        }
        return this.getGemNavItem2TargetForAngular__CachedResult;
    }

    public getGemNavItem2TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem2TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem2TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem2TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem2TargetForAngular__update())
        )).then(__v => this.getGemNavItem2TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem2TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem2Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem3Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getGemNavItem3TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem3TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem3TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem3TitleForAngular__CachedResult = null;
            this.getGemNavItem3TitleForAngular__update();
        }
        return this.getGemNavItem3TitleForAngular__CachedResult;
    }

    public getGemNavItem3TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem3TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem3TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem3TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TitleForAngular__update())
        )).then(__v => this.getGemNavItem3TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem3TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem3Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem3Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/Simulation";
        return val_$;
    }

    private getGemNavItem3TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem3TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem3TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem3TargetForAngular__CachedResult = null;
            this.getGemNavItem3TargetForAngular__update();
        }
        return this.getGemNavItem3TargetForAngular__CachedResult;
    }

    public getGemNavItem3TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem3TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem3TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem3TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem3TargetForAngular__update())
        )).then(__v => this.getGemNavItem3TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem3TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem3Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem4Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Packages";
        return val_$;
    }

    private getGemNavItem4TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem4TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem4TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem4TitleForAngular__CachedResult = null;
            this.getGemNavItem4TitleForAngular__update();
        }
        return this.getGemNavItem4TitleForAngular__CachedResult;
    }

    public getGemNavItem4TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem4TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem4TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem4TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TitleForAngular__update())
        )).then(__v => this.getGemNavItem4TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem4TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem4Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem4Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/PackageTracking";
        return val_$;
    }

    private getGemNavItem4TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem4TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem4TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem4TargetForAngular__CachedResult = null;
            this.getGemNavItem4TargetForAngular__update();
        }
        return this.getGemNavItem4TargetForAngular__CachedResult;
    }

    public getGemNavItem4TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem4TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem4TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem4TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem4TargetForAngular__update())
        )).then(__v => this.getGemNavItem4TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem4TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem4Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem5Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Runs";
        return val_$;
    }

    private getGemNavItem5TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem5TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem5TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem5TitleForAngular__CachedResult = null;
            this.getGemNavItem5TitleForAngular__update();
        }
        return this.getGemNavItem5TitleForAngular__CachedResult;
    }

    public getGemNavItem5TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem5TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem5TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem5TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TitleForAngular__update())
        )).then(__v => this.getGemNavItem5TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem5TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem5Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem5Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/RunList";
        return val_$;
    }

    private getGemNavItem5TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem5TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem5TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem5TargetForAngular__CachedResult = null;
            this.getGemNavItem5TargetForAngular__update();
        }
        return this.getGemNavItem5TargetForAngular__CachedResult;
    }

    public getGemNavItem5TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem5TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem5TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem5TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem5TargetForAngular__update())
        )).then(__v => this.getGemNavItem5TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem5TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem5Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem6Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Compare";
        return val_$;
    }

    private getGemNavItem6TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem6TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem6TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem6TitleForAngular__CachedResult = null;
            this.getGemNavItem6TitleForAngular__update();
        }
        return this.getGemNavItem6TitleForAngular__CachedResult;
    }

    public getGemNavItem6TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem6TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem6TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem6TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem6TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem6TitleForAngular__update())
        )).then(__v => this.getGemNavItem6TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem6TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem6Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem6Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/RunCompare";
        return val_$;
    }

    private getGemNavItem6TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem6TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem6TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem6TargetForAngular__CachedResult = null;
            this.getGemNavItem6TargetForAngular__update();
        }
        return this.getGemNavItem6TargetForAngular__CachedResult;
    }

    public getGemNavItem6TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem6TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem6TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem6TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem6TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem6TargetForAngular__update())
        )).then(__v => this.getGemNavItem6TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem6TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem6Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavList1Width(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "40ch";
        return val_$;
    }

    private getGemNavList1WidthForAngular__CachedResult: string = undefined;
    public getGemNavList1WidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavList1WidthForAngular__CachedResult === undefined) {
            this.getGemNavList1WidthForAngular__CachedResult = null;
            this.getGemNavList1WidthForAngular__update();
        }
        return this.getGemNavList1WidthForAngular__CachedResult;
    }

    public getGemNavList1WidthForAngular__update(): void {
        
        Promise.resolve(this.getGemNavList1WidthForAngular(
            this.createDomainObserverRegisterFunction('getGemNavList1WidthForAngular__update' + this.computeHash([]), () => this.getGemNavList1WidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavList1WidthForAngular__update' + this.computeHash([]), () => this.getGemNavList1WidthForAngular__update())
        )).then(__v => this.getGemNavList1WidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavList1WidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavList1Width(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavList1Height(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100vh";
        return val_$;
    }

    private getGemNavList1HeightForAngular__CachedResult: string = undefined;
    public getGemNavList1HeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavList1HeightForAngular__CachedResult === undefined) {
            this.getGemNavList1HeightForAngular__CachedResult = null;
            this.getGemNavList1HeightForAngular__update();
        }
        return this.getGemNavList1HeightForAngular__CachedResult;
    }

    public getGemNavList1HeightForAngular__update(): void {
        
        Promise.resolve(this.getGemNavList1HeightForAngular(
            this.createDomainObserverRegisterFunction('getGemNavList1HeightForAngular__update' + this.computeHash([]), () => this.getGemNavList1HeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavList1HeightForAngular__update' + this.computeHash([]), () => this.getGemNavList1HeightForAngular__update())
        )).then(__v => this.getGemNavList1HeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavList1HeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavList1Height(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunBannerSimulationService(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        if (false){
            return null;
        }
        const val_$: SimulationService = __regObsToDomainObj(__regObsToStateVar(this.getSimulationService(__regObsToDomainObj, __regObsToStateVar), "_simulationService"));
        return val_$;
    }

    private getRunBannerSimulationServiceForAngular__CachedResult: SimulationService = undefined;
    public getRunBannerSimulationServiceForAngular__ChangeDetection(): SimulationService {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunBannerSimulationServiceForAngular__CachedResult === undefined) {
            this.getRunBannerSimulationServiceForAngular__CachedResult = null;
            this.getRunBannerSimulationServiceForAngular__update();
        }
        return this.getRunBannerSimulationServiceForAngular__CachedResult;
    }

    public getRunBannerSimulationServiceForAngular__update(): void {
        
        Promise.resolve(this.getRunBannerSimulationServiceForAngular(
            this.createDomainObserverRegisterFunction('getRunBannerSimulationServiceForAngular__update' + this.computeHash([]), () => this.getRunBannerSimulationServiceForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunBannerSimulationServiceForAngular__update' + this.computeHash([]), () => this.getRunBannerSimulationServiceForAngular__update())
        )).then(__v => this.getRunBannerSimulationServiceForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunBannerSimulationServiceForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): SimulationService {
        return __regObsToDomainObj(this.getRunBannerSimulationService(__regObsToDomainObj, __regObsToStateVar));
    }

    public getContentColumnHAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getContentColumnHAlignForAngular__CachedResult: string = undefined;
    public getContentColumnHAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getContentColumnHAlignForAngular__CachedResult === undefined) {
            this.getContentColumnHAlignForAngular__CachedResult = null;
            this.getContentColumnHAlignForAngular__update();
        }
        return this.getContentColumnHAlignForAngular__CachedResult;
    }

    public getContentColumnHAlignForAngular__update(): void {
        
        Promise.resolve(this.getContentColumnHAlignForAngular(
            this.createDomainObserverRegisterFunction('getContentColumnHAlignForAngular__update' + this.computeHash([]), () => this.getContentColumnHAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getContentColumnHAlignForAngular__update' + this.computeHash([]), () => this.getContentColumnHAlignForAngular__update())
        )).then(__v => this.getContentColumnHAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getContentColumnHAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getContentColumnHAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemColumn7HAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getGemColumn7HAlignForAngular__CachedResult: string = undefined;
    public getGemColumn7HAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemColumn7HAlignForAngular__CachedResult === undefined) {
            this.getGemColumn7HAlignForAngular__CachedResult = null;
            this.getGemColumn7HAlignForAngular__update();
        }
        return this.getGemColumn7HAlignForAngular__CachedResult;
    }

    public getGemColumn7HAlignForAngular__update(): void {
        
        Promise.resolve(this.getGemColumn7HAlignForAngular(
            this.createDomainObserverRegisterFunction('getGemColumn7HAlignForAngular__update' + this.computeHash([]), () => this.getGemColumn7HAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemColumn7HAlignForAngular__update' + this.computeHash([]), () => this.getGemColumn7HAlignForAngular__update())
        )).then(__v => this.getGemColumn7HAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemColumn7HAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemColumn7HAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemRow0ColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "25px";
        return val_$;
    }

    private getGemRow0ColGapForAngular__CachedResult: string = undefined;
    public getGemRow0ColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemRow0ColGapForAngular__CachedResult === undefined) {
            this.getGemRow0ColGapForAngular__CachedResult = null;
            this.getGemRow0ColGapForAngular__update();
        }
        return this.getGemRow0ColGapForAngular__CachedResult;
    }

    public getGemRow0ColGapForAngular__update(): void {
        
        Promise.resolve(this.getGemRow0ColGapForAngular(
            this.createDomainObserverRegisterFunction('getGemRow0ColGapForAngular__update' + this.computeHash([]), () => this.getGemRow0ColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemRow0ColGapForAngular__update' + this.computeHash([]), () => this.getGemRow0ColGapForAngular__update())
        )).then(__v => this.getGemRow0ColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemRow0ColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemRow0ColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    async initSimulationService() {
        if (!this._simulationServiceSetExternally){
            this.setSimulationServiceInternal((await FtdtManager.getSimulationService()));
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulationService();
    }

    public destroy() {
    }
}
NavContainer["__class"] = "gui.navigation.NavContainer";



