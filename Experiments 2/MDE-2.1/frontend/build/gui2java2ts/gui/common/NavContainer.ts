/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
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
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.common.NavContainer" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.common.NavContainer" + this.uniqueIdentifier);
        }
    }

    public ngOnDestroy(): void {
        ComponentObserverManager.removeObservers("gui.common.NavContainer" + this.uniqueIdentifier);
    }


    protected _router: Router;

    public constructor() {
    }

    public getGemNavItem0Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Home";
        return val_$;
    }

    private getGemNavItem0TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem0TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem0TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem0TitleForAngular__CachedResult = null;
            this.getGemNavItem0TitleForAngular__update();
        }
        return this.getGemNavItem0TitleForAngular__CachedResult;
    }

    public getGemNavItem0TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem0TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem0TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem0TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem0TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem0TitleForAngular__update())
        )).then(__v => this.getGemNavItem0TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem0TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem0Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem0Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/dashboard/Dashboard";
        return val_$;
    }

    private getGemNavItem0TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem0TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem0TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem0TargetForAngular__CachedResult = null;
            this.getGemNavItem0TargetForAngular__update();
        }
        return this.getGemNavItem0TargetForAngular__CachedResult;
    }

    public getGemNavItem0TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem0TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem0TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem0TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem0TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem0TargetForAngular__update())
        )).then(__v => this.getGemNavItem0TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem0TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem0Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring";
        return val_$;
    }

    private getMonitoringHeadingValueForAngular__CachedResult: string = undefined;
    public getMonitoringHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringHeadingValueForAngular__CachedResult === undefined) {
            this.getMonitoringHeadingValueForAngular__CachedResult = null;
            this.getMonitoringHeadingValueForAngular__update();
        }
        return this.getMonitoringHeadingValueForAngular__CachedResult;
    }

    public getMonitoringHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringHeadingValueForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringHeadingValueForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingValueForAngular__update())
        )).then(__v => this.getMonitoringHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getMonitoringHeadingWeightForAngular__CachedResult: string = undefined;
    public getMonitoringHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringHeadingWeightForAngular__CachedResult === undefined) {
            this.getMonitoringHeadingWeightForAngular__CachedResult = null;
            this.getMonitoringHeadingWeightForAngular__update();
        }
        return this.getMonitoringHeadingWeightForAngular__CachedResult;
    }

    public getMonitoringHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringHeadingWeightForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringHeadingWeightForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingWeightForAngular__update())
        )).then(__v => this.getMonitoringHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonitoringHeadingHeightForAngular__CachedResult: string = undefined;
    public getMonitoringHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringHeadingHeightForAngular__CachedResult === undefined) {
            this.getMonitoringHeadingHeightForAngular__CachedResult = null;
            this.getMonitoringHeadingHeightForAngular__update();
        }
        return this.getMonitoringHeadingHeightForAngular__CachedResult;
    }

    public getMonitoringHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringHeadingHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringHeadingHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringHeadingHeightForAngular__update())
        )).then(__v => this.getMonitoringHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem1Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Overview";
        return val_$;
    }

    private getGemNavItem1TitleForAngular__CachedResult: string = undefined;
    public getGemNavItem1TitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem1TitleForAngular__CachedResult === undefined) {
            this.getGemNavItem1TitleForAngular__CachedResult = null;
            this.getGemNavItem1TitleForAngular__update();
        }
        return this.getGemNavItem1TitleForAngular__CachedResult;
    }

    public getGemNavItem1TitleForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem1TitleForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem1TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem1TitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem1TitleForAngular__update' + this.computeHash([]), () => this.getGemNavItem1TitleForAngular__update())
        )).then(__v => this.getGemNavItem1TitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem1TitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem1Title(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem1Target(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MonitoringOverview";
        return val_$;
    }

    private getGemNavItem1TargetForAngular__CachedResult: string = undefined;
    public getGemNavItem1TargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGemNavItem1TargetForAngular__CachedResult === undefined) {
            this.getGemNavItem1TargetForAngular__CachedResult = null;
            this.getGemNavItem1TargetForAngular__update();
        }
        return this.getGemNavItem1TargetForAngular__CachedResult;
    }

    public getGemNavItem1TargetForAngular__update(): void {
        
        Promise.resolve(this.getGemNavItem1TargetForAngular(
            this.createDomainObserverRegisterFunction('getGemNavItem1TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem1TargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getGemNavItem1TargetForAngular__update' + this.computeHash([]), () => this.getGemNavItem1TargetForAngular__update())
        )).then(__v => this.getGemNavItem1TargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getGemNavItem1TargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGemNavItem1Target(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem2Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine flow";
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
        const val_$: string = "/gui/monitoring/MachineFlow";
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

    public getMonitoringNavHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getMonitoringNavHeightForAngular__CachedResult: string = undefined;
    public getMonitoringNavHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringNavHeightForAngular__CachedResult === undefined) {
            this.getMonitoringNavHeightForAngular__CachedResult = null;
            this.getMonitoringNavHeightForAngular__update();
        }
        return this.getMonitoringNavHeightForAngular__CachedResult;
    }

    public getMonitoringNavHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringNavHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringNavHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringNavHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringNavHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringNavHeightForAngular__update())
        )).then(__v => this.getMonitoringNavHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringNavHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringNavHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getSimulationHeadingValueForAngular__CachedResult: string = undefined;
    public getSimulationHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationHeadingValueForAngular__CachedResult === undefined) {
            this.getSimulationHeadingValueForAngular__CachedResult = null;
            this.getSimulationHeadingValueForAngular__update();
        }
        return this.getSimulationHeadingValueForAngular__CachedResult;
    }

    public getSimulationHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getSimulationHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getSimulationHeadingValueForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationHeadingValueForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingValueForAngular__update())
        )).then(__v => this.getSimulationHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getSimulationHeadingWeightForAngular__CachedResult: string = undefined;
    public getSimulationHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationHeadingWeightForAngular__CachedResult === undefined) {
            this.getSimulationHeadingWeightForAngular__CachedResult = null;
            this.getSimulationHeadingWeightForAngular__update();
        }
        return this.getSimulationHeadingWeightForAngular__CachedResult;
    }

    public getSimulationHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getSimulationHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getSimulationHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingWeightForAngular__update())
        )).then(__v => this.getSimulationHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSimulationHeadingHeightForAngular__CachedResult: string = undefined;
    public getSimulationHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationHeadingHeightForAngular__CachedResult === undefined) {
            this.getSimulationHeadingHeightForAngular__CachedResult = null;
            this.getSimulationHeadingHeightForAngular__update();
        }
        return this.getSimulationHeadingHeightForAngular__CachedResult;
    }

    public getSimulationHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getSimulationHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getSimulationHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSimulationHeadingHeightForAngular__update())
        )).then(__v => this.getSimulationHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem3Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Overview";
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
        const val_$: string = "/gui/simulation/SimulationOverview";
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
        const val_$: string = "Comparison";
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
        const val_$: string = "/gui/simulation/SimulationComparison";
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

    public getSimulationNavHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSimulationNavHeightForAngular__CachedResult: string = undefined;
    public getSimulationNavHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationNavHeightForAngular__CachedResult === undefined) {
            this.getSimulationNavHeightForAngular__CachedResult = null;
            this.getSimulationNavHeightForAngular__update();
        }
        return this.getSimulationNavHeightForAngular__CachedResult;
    }

    public getSimulationNavHeightForAngular__update(): void {
        
        Promise.resolve(this.getSimulationNavHeightForAngular(
            this.createDomainObserverRegisterFunction('getSimulationNavHeightForAngular__update' + this.computeHash([]), () => this.getSimulationNavHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationNavHeightForAngular__update' + this.computeHash([]), () => this.getSimulationNavHeightForAngular__update())
        )).then(__v => this.getSimulationNavHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationNavHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationNavHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling";
        return val_$;
    }

    private getSchedulingHeadingValueForAngular__CachedResult: string = undefined;
    public getSchedulingHeadingValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingHeadingValueForAngular__CachedResult === undefined) {
            this.getSchedulingHeadingValueForAngular__CachedResult = null;
            this.getSchedulingHeadingValueForAngular__update();
        }
        return this.getSchedulingHeadingValueForAngular__CachedResult;
    }

    public getSchedulingHeadingValueForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingHeadingValueForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingHeadingValueForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingHeadingValueForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingValueForAngular__update())
        )).then(__v => this.getSchedulingHeadingValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingHeadingValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingHeadingValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingHeadingWeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "bold";
        return val_$;
    }

    private getSchedulingHeadingWeightForAngular__CachedResult: string = undefined;
    public getSchedulingHeadingWeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingHeadingWeightForAngular__CachedResult === undefined) {
            this.getSchedulingHeadingWeightForAngular__CachedResult = null;
            this.getSchedulingHeadingWeightForAngular__update();
        }
        return this.getSchedulingHeadingWeightForAngular__CachedResult;
    }

    public getSchedulingHeadingWeightForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingHeadingWeightForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingWeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingHeadingWeightForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingWeightForAngular__update())
        )).then(__v => this.getSchedulingHeadingWeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingHeadingWeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingHeadingWeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingHeadingHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSchedulingHeadingHeightForAngular__CachedResult: string = undefined;
    public getSchedulingHeadingHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingHeadingHeightForAngular__CachedResult === undefined) {
            this.getSchedulingHeadingHeightForAngular__CachedResult = null;
            this.getSchedulingHeadingHeightForAngular__update();
        }
        return this.getSchedulingHeadingHeightForAngular__CachedResult;
    }

    public getSchedulingHeadingHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingHeadingHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingHeadingHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingHeadingHeightForAngular__update())
        )).then(__v => this.getSchedulingHeadingHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingHeadingHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingHeadingHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGemNavItem5Title(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Overview";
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
        const val_$: string = "/gui/scheduling/SchedulingOverview";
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
        const val_$: string = "Time planning";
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
        const val_$: string = "/gui/scheduling/TimePlanning";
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

    public getSchedulingNavHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getSchedulingNavHeightForAngular__CachedResult: string = undefined;
    public getSchedulingNavHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingNavHeightForAngular__CachedResult === undefined) {
            this.getSchedulingNavHeightForAngular__CachedResult = null;
            this.getSchedulingNavHeightForAngular__update();
        }
        return this.getSchedulingNavHeightForAngular__CachedResult;
    }

    public getSchedulingNavHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingNavHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingNavHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingNavHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingNavHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingNavHeightForAngular__update())
        )).then(__v => this.getSchedulingNavHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingNavHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingNavHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMainNavWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "32ch";
        return val_$;
    }

    private getMainNavWidthForAngular__CachedResult: string = undefined;
    public getMainNavWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMainNavWidthForAngular__CachedResult === undefined) {
            this.getMainNavWidthForAngular__CachedResult = null;
            this.getMainNavWidthForAngular__update();
        }
        return this.getMainNavWidthForAngular__CachedResult;
    }

    public getMainNavWidthForAngular__update(): void {
        
        Promise.resolve(this.getMainNavWidthForAngular(
            this.createDomainObserverRegisterFunction('getMainNavWidthForAngular__update' + this.computeHash([]), () => this.getMainNavWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMainNavWidthForAngular__update' + this.computeHash([]), () => this.getMainNavWidthForAngular__update())
        )).then(__v => this.getMainNavWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMainNavWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMainNavWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMainNavHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "100vh";
        return val_$;
    }

    private getMainNavHeightForAngular__CachedResult: string = undefined;
    public getMainNavHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMainNavHeightForAngular__CachedResult === undefined) {
            this.getMainNavHeightForAngular__CachedResult = null;
            this.getMainNavHeightForAngular__update();
        }
        return this.getMainNavHeightForAngular__CachedResult;
    }

    public getMainNavHeightForAngular__update(): void {
        
        Promise.resolve(this.getMainNavHeightForAngular(
            this.createDomainObserverRegisterFunction('getMainNavHeightForAngular__update' + this.computeHash([]), () => this.getMainNavHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMainNavHeightForAngular__update' + this.computeHash([]), () => this.getMainNavHeightForAngular__update())
        )).then(__v => this.getMainNavHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMainNavHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMainNavHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageContentRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getPageContentRowGapForAngular__CachedResult: string = undefined;
    public getPageContentRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageContentRowGapForAngular__CachedResult === undefined) {
            this.getPageContentRowGapForAngular__CachedResult = null;
            this.getPageContentRowGapForAngular__update();
        }
        return this.getPageContentRowGapForAngular__CachedResult;
    }

    public getPageContentRowGapForAngular__update(): void {
        
        Promise.resolve(this.getPageContentRowGapForAngular(
            this.createDomainObserverRegisterFunction('getPageContentRowGapForAngular__update' + this.computeHash([]), () => this.getPageContentRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageContentRowGapForAngular__update' + this.computeHash([]), () => this.getPageContentRowGapForAngular__update())
        )).then(__v => this.getPageContentRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageContentRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageContentRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageLayoutColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "25px";
        return val_$;
    }

    private getPageLayoutColGapForAngular__CachedResult: string = undefined;
    public getPageLayoutColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageLayoutColGapForAngular__CachedResult === undefined) {
            this.getPageLayoutColGapForAngular__CachedResult = null;
            this.getPageLayoutColGapForAngular__update();
        }
        return this.getPageLayoutColGapForAngular__CachedResult;
    }

    public getPageLayoutColGapForAngular__update(): void {
        
        Promise.resolve(this.getPageLayoutColGapForAngular(
            this.createDomainObserverRegisterFunction('getPageLayoutColGapForAngular__update' + this.computeHash([]), () => this.getPageLayoutColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageLayoutColGapForAngular__update' + this.computeHash([]), () => this.getPageLayoutColGapForAngular__update())
        )).then(__v => this.getPageLayoutColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageLayoutColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageLayoutColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    protected allVarsInited: boolean = false;
    public init() {
    }

    public destroy() {
    }
}
NavContainer["__class"] = "gui.common.NavContainer";



