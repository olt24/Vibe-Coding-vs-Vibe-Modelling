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

    /*private*/ _heading: string;

    _headingSetExternally: boolean;

    public constructor() {
        if (this._heading === undefined) { this._heading = null; }
        this._headingSetExternally = false;
    }

    public getHeading(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._heading;
    }

    private getHeadingForAngular__CachedResult: string = undefined;
    public getHeadingForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHeadingForAngular__CachedResult === undefined) {
            this.getHeadingForAngular__CachedResult = null;
            this.getHeadingForAngular__update();
        }
        return this.getHeadingForAngular__CachedResult;
    }

    public getHeadingForAngular__update(): void {
        
        Promise.resolve(this.getHeadingForAngular(
            this.createDomainObserverRegisterFunction('getHeadingForAngular__update' + this.computeHash([]), () => this.getHeadingForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHeadingForAngular__update' + this.computeHash([]), () => this.getHeadingForAngular__update())
        )).then(__v => this.getHeadingForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHeadingForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getHeading(__regObsToDomainObj, __regObsToStateVar), "_heading");
    }

    public notifyHeadingObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_heading", "gui.common.NavContainer" + this.uniqueIdentifier);
        this.getHeadingForAngular__update();
    }

    public setHeading(val: string) {
        this._headingSetExternally = true;
        this._heading = val;
        this.notifyHeadingObservers();
    }

    setHeadingInternal(val: string) {
        this._heading = val;
    }

    public getHomeItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Home dashboard";
        return val_$;
    }

    private getHomeItemTitleForAngular__CachedResult: string = undefined;
    public getHomeItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHomeItemTitleForAngular__CachedResult === undefined) {
            this.getHomeItemTitleForAngular__CachedResult = null;
            this.getHomeItemTitleForAngular__update();
        }
        return this.getHomeItemTitleForAngular__CachedResult;
    }

    public getHomeItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getHomeItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getHomeItemTitleForAngular__update' + this.computeHash([]), () => this.getHomeItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHomeItemTitleForAngular__update' + this.computeHash([]), () => this.getHomeItemTitleForAngular__update())
        )).then(__v => this.getHomeItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHomeItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHomeItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getHomeItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/dashboard/Dashboard";
        return val_$;
    }

    private getHomeItemTargetForAngular__CachedResult: string = undefined;
    public getHomeItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getHomeItemTargetForAngular__CachedResult === undefined) {
            this.getHomeItemTargetForAngular__CachedResult = null;
            this.getHomeItemTargetForAngular__update();
        }
        return this.getHomeItemTargetForAngular__CachedResult;
    }

    public getHomeItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getHomeItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getHomeItemTargetForAngular__update' + this.computeHash([]), () => this.getHomeItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getHomeItemTargetForAngular__update' + this.computeHash([]), () => this.getHomeItemTargetForAngular__update())
        )).then(__v => this.getHomeItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getHomeItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getHomeItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring";
        return val_$;
    }

    private getMonitoringHeaderValueForAngular__CachedResult: string = undefined;
    public getMonitoringHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringHeaderValueForAngular__CachedResult === undefined) {
            this.getMonitoringHeaderValueForAngular__CachedResult = null;
            this.getMonitoringHeaderValueForAngular__update();
        }
        return this.getMonitoringHeaderValueForAngular__CachedResult;
    }

    public getMonitoringHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringHeaderValueForAngular__update' + this.computeHash([]), () => this.getMonitoringHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringHeaderValueForAngular__update' + this.computeHash([]), () => this.getMonitoringHeaderValueForAngular__update())
        )).then(__v => this.getMonitoringHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringOverviewItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring overview";
        return val_$;
    }

    private getMonitoringOverviewItemTitleForAngular__CachedResult: string = undefined;
    public getMonitoringOverviewItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringOverviewItemTitleForAngular__CachedResult === undefined) {
            this.getMonitoringOverviewItemTitleForAngular__CachedResult = null;
            this.getMonitoringOverviewItemTitleForAngular__update();
        }
        return this.getMonitoringOverviewItemTitleForAngular__CachedResult;
    }

    public getMonitoringOverviewItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringOverviewItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getMonitoringOverviewItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getMonitoringOverviewItemTitleForAngular__update())
        )).then(__v => this.getMonitoringOverviewItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringOverviewItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringOverviewItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringOverviewItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MonitoringOverview";
        return val_$;
    }

    private getMonitoringOverviewItemTargetForAngular__CachedResult: string = undefined;
    public getMonitoringOverviewItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringOverviewItemTargetForAngular__CachedResult === undefined) {
            this.getMonitoringOverviewItemTargetForAngular__CachedResult = null;
            this.getMonitoringOverviewItemTargetForAngular__update();
        }
        return this.getMonitoringOverviewItemTargetForAngular__CachedResult;
    }

    public getMonitoringOverviewItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringOverviewItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getMonitoringOverviewItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getMonitoringOverviewItemTargetForAngular__update())
        )).then(__v => this.getMonitoringOverviewItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringOverviewItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringOverviewItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineFlowItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machine flow";
        return val_$;
    }

    private getMachineFlowItemTitleForAngular__CachedResult: string = undefined;
    public getMachineFlowItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFlowItemTitleForAngular__CachedResult === undefined) {
            this.getMachineFlowItemTitleForAngular__CachedResult = null;
            this.getMachineFlowItemTitleForAngular__update();
        }
        return this.getMachineFlowItemTitleForAngular__CachedResult;
    }

    public getMachineFlowItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getMachineFlowItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getMachineFlowItemTitleForAngular__update' + this.computeHash([]), () => this.getMachineFlowItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFlowItemTitleForAngular__update' + this.computeHash([]), () => this.getMachineFlowItemTitleForAngular__update())
        )).then(__v => this.getMachineFlowItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineFlowItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineFlowItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineFlowItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MachineFlow";
        return val_$;
    }

    private getMachineFlowItemTargetForAngular__CachedResult: string = undefined;
    public getMachineFlowItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineFlowItemTargetForAngular__CachedResult === undefined) {
            this.getMachineFlowItemTargetForAngular__CachedResult = null;
            this.getMachineFlowItemTargetForAngular__update();
        }
        return this.getMachineFlowItemTargetForAngular__CachedResult;
    }

    public getMachineFlowItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getMachineFlowItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getMachineFlowItemTargetForAngular__update' + this.computeHash([]), () => this.getMachineFlowItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineFlowItemTargetForAngular__update' + this.computeHash([]), () => this.getMachineFlowItemTargetForAngular__update())
        )).then(__v => this.getMachineFlowItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineFlowItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachineFlowItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMonitoringSectionHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getMonitoringSectionHeightForAngular__CachedResult: string = undefined;
    public getMonitoringSectionHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMonitoringSectionHeightForAngular__CachedResult === undefined) {
            this.getMonitoringSectionHeightForAngular__CachedResult = null;
            this.getMonitoringSectionHeightForAngular__update();
        }
        return this.getMonitoringSectionHeightForAngular__CachedResult;
    }

    public getMonitoringSectionHeightForAngular__update(): void {
        
        Promise.resolve(this.getMonitoringSectionHeightForAngular(
            this.createDomainObserverRegisterFunction('getMonitoringSectionHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringSectionHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMonitoringSectionHeightForAngular__update' + this.computeHash([]), () => this.getMonitoringSectionHeightForAngular__update())
        )).then(__v => this.getMonitoringSectionHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMonitoringSectionHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMonitoringSectionHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation";
        return val_$;
    }

    private getSimulationHeaderValueForAngular__CachedResult: string = undefined;
    public getSimulationHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationHeaderValueForAngular__CachedResult === undefined) {
            this.getSimulationHeaderValueForAngular__CachedResult = null;
            this.getSimulationHeaderValueForAngular__update();
        }
        return this.getSimulationHeaderValueForAngular__CachedResult;
    }

    public getSimulationHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getSimulationHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getSimulationHeaderValueForAngular__update' + this.computeHash([]), () => this.getSimulationHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationHeaderValueForAngular__update' + this.computeHash([]), () => this.getSimulationHeaderValueForAngular__update())
        )).then(__v => this.getSimulationHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationOverviewItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation overview";
        return val_$;
    }

    private getSimulationOverviewItemTitleForAngular__CachedResult: string = undefined;
    public getSimulationOverviewItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationOverviewItemTitleForAngular__CachedResult === undefined) {
            this.getSimulationOverviewItemTitleForAngular__CachedResult = null;
            this.getSimulationOverviewItemTitleForAngular__update();
        }
        return this.getSimulationOverviewItemTitleForAngular__CachedResult;
    }

    public getSimulationOverviewItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getSimulationOverviewItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getSimulationOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getSimulationOverviewItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getSimulationOverviewItemTitleForAngular__update())
        )).then(__v => this.getSimulationOverviewItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationOverviewItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationOverviewItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationOverviewItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/simulation/SimulationOverview";
        return val_$;
    }

    private getSimulationOverviewItemTargetForAngular__CachedResult: string = undefined;
    public getSimulationOverviewItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationOverviewItemTargetForAngular__CachedResult === undefined) {
            this.getSimulationOverviewItemTargetForAngular__CachedResult = null;
            this.getSimulationOverviewItemTargetForAngular__update();
        }
        return this.getSimulationOverviewItemTargetForAngular__CachedResult;
    }

    public getSimulationOverviewItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getSimulationOverviewItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getSimulationOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getSimulationOverviewItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getSimulationOverviewItemTargetForAngular__update())
        )).then(__v => this.getSimulationOverviewItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationOverviewItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationOverviewItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation comparison";
        return val_$;
    }

    private getComparisonItemTitleForAngular__CachedResult: string = undefined;
    public getComparisonItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonItemTitleForAngular__CachedResult === undefined) {
            this.getComparisonItemTitleForAngular__CachedResult = null;
            this.getComparisonItemTitleForAngular__update();
        }
        return this.getComparisonItemTitleForAngular__CachedResult;
    }

    public getComparisonItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getComparisonItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getComparisonItemTitleForAngular__update' + this.computeHash([]), () => this.getComparisonItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getComparisonItemTitleForAngular__update' + this.computeHash([]), () => this.getComparisonItemTitleForAngular__update())
        )).then(__v => this.getComparisonItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getComparisonItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getComparisonItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/simulation/SimulationComparison";
        return val_$;
    }

    private getComparisonItemTargetForAngular__CachedResult: string = undefined;
    public getComparisonItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getComparisonItemTargetForAngular__CachedResult === undefined) {
            this.getComparisonItemTargetForAngular__CachedResult = null;
            this.getComparisonItemTargetForAngular__update();
        }
        return this.getComparisonItemTargetForAngular__CachedResult;
    }

    public getComparisonItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getComparisonItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getComparisonItemTargetForAngular__update' + this.computeHash([]), () => this.getComparisonItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getComparisonItemTargetForAngular__update' + this.computeHash([]), () => this.getComparisonItemTargetForAngular__update())
        )).then(__v => this.getComparisonItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getComparisonItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getComparisonItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSimulationSectionHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSimulationSectionHeightForAngular__CachedResult: string = undefined;
    public getSimulationSectionHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationSectionHeightForAngular__CachedResult === undefined) {
            this.getSimulationSectionHeightForAngular__CachedResult = null;
            this.getSimulationSectionHeightForAngular__update();
        }
        return this.getSimulationSectionHeightForAngular__CachedResult;
    }

    public getSimulationSectionHeightForAngular__update(): void {
        
        Promise.resolve(this.getSimulationSectionHeightForAngular(
            this.createDomainObserverRegisterFunction('getSimulationSectionHeightForAngular__update' + this.computeHash([]), () => this.getSimulationSectionHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationSectionHeightForAngular__update' + this.computeHash([]), () => this.getSimulationSectionHeightForAngular__update())
        )).then(__v => this.getSimulationSectionHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSimulationSectionHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSimulationSectionHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling";
        return val_$;
    }

    private getSchedulingHeaderValueForAngular__CachedResult: string = undefined;
    public getSchedulingHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingHeaderValueForAngular__CachedResult === undefined) {
            this.getSchedulingHeaderValueForAngular__CachedResult = null;
            this.getSchedulingHeaderValueForAngular__update();
        }
        return this.getSchedulingHeaderValueForAngular__CachedResult;
    }

    public getSchedulingHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingHeaderValueForAngular__update' + this.computeHash([]), () => this.getSchedulingHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingHeaderValueForAngular__update' + this.computeHash([]), () => this.getSchedulingHeaderValueForAngular__update())
        )).then(__v => this.getSchedulingHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingOverviewItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling overview";
        return val_$;
    }

    private getSchedulingOverviewItemTitleForAngular__CachedResult: string = undefined;
    public getSchedulingOverviewItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingOverviewItemTitleForAngular__CachedResult === undefined) {
            this.getSchedulingOverviewItemTitleForAngular__CachedResult = null;
            this.getSchedulingOverviewItemTitleForAngular__update();
        }
        return this.getSchedulingOverviewItemTitleForAngular__CachedResult;
    }

    public getSchedulingOverviewItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingOverviewItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getSchedulingOverviewItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingOverviewItemTitleForAngular__update' + this.computeHash([]), () => this.getSchedulingOverviewItemTitleForAngular__update())
        )).then(__v => this.getSchedulingOverviewItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingOverviewItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingOverviewItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingOverviewItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/scheduling/SchedulingOverview";
        return val_$;
    }

    private getSchedulingOverviewItemTargetForAngular__CachedResult: string = undefined;
    public getSchedulingOverviewItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingOverviewItemTargetForAngular__CachedResult === undefined) {
            this.getSchedulingOverviewItemTargetForAngular__CachedResult = null;
            this.getSchedulingOverviewItemTargetForAngular__update();
        }
        return this.getSchedulingOverviewItemTargetForAngular__CachedResult;
    }

    public getSchedulingOverviewItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingOverviewItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getSchedulingOverviewItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingOverviewItemTargetForAngular__update' + this.computeHash([]), () => this.getSchedulingOverviewItemTargetForAngular__update())
        )).then(__v => this.getSchedulingOverviewItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingOverviewItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingOverviewItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimePlanningItemTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Time planning";
        return val_$;
    }

    private getTimePlanningItemTitleForAngular__CachedResult: string = undefined;
    public getTimePlanningItemTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimePlanningItemTitleForAngular__CachedResult === undefined) {
            this.getTimePlanningItemTitleForAngular__CachedResult = null;
            this.getTimePlanningItemTitleForAngular__update();
        }
        return this.getTimePlanningItemTitleForAngular__CachedResult;
    }

    public getTimePlanningItemTitleForAngular__update(): void {
        
        Promise.resolve(this.getTimePlanningItemTitleForAngular(
            this.createDomainObserverRegisterFunction('getTimePlanningItemTitleForAngular__update' + this.computeHash([]), () => this.getTimePlanningItemTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimePlanningItemTitleForAngular__update' + this.computeHash([]), () => this.getTimePlanningItemTitleForAngular__update())
        )).then(__v => this.getTimePlanningItemTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimePlanningItemTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimePlanningItemTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getTimePlanningItemTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/scheduling/TimePlanning";
        return val_$;
    }

    private getTimePlanningItemTargetForAngular__CachedResult: string = undefined;
    public getTimePlanningItemTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getTimePlanningItemTargetForAngular__CachedResult === undefined) {
            this.getTimePlanningItemTargetForAngular__CachedResult = null;
            this.getTimePlanningItemTargetForAngular__update();
        }
        return this.getTimePlanningItemTargetForAngular__CachedResult;
    }

    public getTimePlanningItemTargetForAngular__update(): void {
        
        Promise.resolve(this.getTimePlanningItemTargetForAngular(
            this.createDomainObserverRegisterFunction('getTimePlanningItemTargetForAngular__update' + this.computeHash([]), () => this.getTimePlanningItemTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getTimePlanningItemTargetForAngular__update' + this.computeHash([]), () => this.getTimePlanningItemTargetForAngular__update())
        )).then(__v => this.getTimePlanningItemTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getTimePlanningItemTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getTimePlanningItemTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSchedulingSectionHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getSchedulingSectionHeightForAngular__CachedResult: string = undefined;
    public getSchedulingSectionHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSchedulingSectionHeightForAngular__CachedResult === undefined) {
            this.getSchedulingSectionHeightForAngular__CachedResult = null;
            this.getSchedulingSectionHeightForAngular__update();
        }
        return this.getSchedulingSectionHeightForAngular__CachedResult;
    }

    public getSchedulingSectionHeightForAngular__update(): void {
        
        Promise.resolve(this.getSchedulingSectionHeightForAngular(
            this.createDomainObserverRegisterFunction('getSchedulingSectionHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingSectionHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSchedulingSectionHeightForAngular__update' + this.computeHash([]), () => this.getSchedulingSectionHeightForAngular__update())
        )).then(__v => this.getSchedulingSectionHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSchedulingSectionHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSchedulingSectionHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "30ch";
        return val_$;
    }

    private getNavigationWidthForAngular__CachedResult: string = undefined;
    public getNavigationWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationWidthForAngular__CachedResult === undefined) {
            this.getNavigationWidthForAngular__CachedResult = null;
            this.getNavigationWidthForAngular__update();
        }
        return this.getNavigationWidthForAngular__CachedResult;
    }

    public getNavigationWidthForAngular__update(): void {
        
        Promise.resolve(this.getNavigationWidthForAngular(
            this.createDomainObserverRegisterFunction('getNavigationWidthForAngular__update' + this.computeHash([]), () => this.getNavigationWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationWidthForAngular__update' + this.computeHash([]), () => this.getNavigationWidthForAngular__update())
        )).then(__v => this.getNavigationWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavigationHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getNavigationHeightForAngular__CachedResult: string = undefined;
    public getNavigationHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavigationHeightForAngular__CachedResult === undefined) {
            this.getNavigationHeightForAngular__CachedResult = null;
            this.getNavigationHeightForAngular__update();
        }
        return this.getNavigationHeightForAngular__CachedResult;
    }

    public getNavigationHeightForAngular__update(): void {
        
        Promise.resolve(this.getNavigationHeightForAngular(
            this.createDomainObserverRegisterFunction('getNavigationHeightForAngular__update' + this.computeHash([]), () => this.getNavigationHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavigationHeightForAngular__update' + this.computeHash([]), () => this.getNavigationHeightForAngular__update())
        )).then(__v => this.getNavigationHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavigationHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavigationHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageHeadingValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getHeading(__regObsToDomainObj, __regObsToStateVar), "_heading");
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

    public getPageContentHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPageContentHeightForAngular__CachedResult: string = undefined;
    public getPageContentHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageContentHeightForAngular__CachedResult === undefined) {
            this.getPageContentHeightForAngular__CachedResult = null;
            this.getPageContentHeightForAngular__update();
        }
        return this.getPageContentHeightForAngular__CachedResult;
    }

    public getPageContentHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageContentHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageContentHeightForAngular__update' + this.computeHash([]), () => this.getPageContentHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageContentHeightForAngular__update' + this.computeHash([]), () => this.getPageContentHeightForAngular__update())
        )).then(__v => this.getPageContentHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageContentHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageContentHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getPageColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getPageColumnHeightForAngular__CachedResult: string = undefined;
    public getPageColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getPageColumnHeightForAngular__CachedResult === undefined) {
            this.getPageColumnHeightForAngular__CachedResult = null;
            this.getPageColumnHeightForAngular__update();
        }
        return this.getPageColumnHeightForAngular__CachedResult;
    }

    public getPageColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getPageColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getPageColumnHeightForAngular__update' + this.computeHash([]), () => this.getPageColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getPageColumnHeightForAngular__update' + this.computeHash([]), () => this.getPageColumnHeightForAngular__update())
        )).then(__v => this.getPageColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getPageColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getPageColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLayoutColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "25px";
        return val_$;
    }

    private getLayoutColGapForAngular__CachedResult: string = undefined;
    public getLayoutColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLayoutColGapForAngular__CachedResult === undefined) {
            this.getLayoutColGapForAngular__CachedResult = null;
            this.getLayoutColGapForAngular__update();
        }
        return this.getLayoutColGapForAngular__CachedResult;
    }

    public getLayoutColGapForAngular__update(): void {
        
        Promise.resolve(this.getLayoutColGapForAngular(
            this.createDomainObserverRegisterFunction('getLayoutColGapForAngular__update' + this.computeHash([]), () => this.getLayoutColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLayoutColGapForAngular__update' + this.computeHash([]), () => this.getLayoutColGapForAngular__update())
        )).then(__v => this.getLayoutColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLayoutColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLayoutColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getLayoutHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getLayoutHeightForAngular__CachedResult: string = undefined;
    public getLayoutHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getLayoutHeightForAngular__CachedResult === undefined) {
            this.getLayoutHeightForAngular__CachedResult = null;
            this.getLayoutHeightForAngular__update();
        }
        return this.getLayoutHeightForAngular__CachedResult;
    }

    public getLayoutHeightForAngular__update(): void {
        
        Promise.resolve(this.getLayoutHeightForAngular(
            this.createDomainObserverRegisterFunction('getLayoutHeightForAngular__update' + this.computeHash([]), () => this.getLayoutHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getLayoutHeightForAngular__update' + this.computeHash([]), () => this.getLayoutHeightForAngular__update())
        )).then(__v => this.getLayoutHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getLayoutHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getLayoutHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    initHeading() {
        if (!this._headingSetExternally){
        }
    }

    protected allVarsInited: boolean = false;
    public init() {
        this.initHeading();
    }

    public destroy() {
    }
}
NavContainer["__class"] = "gui.common.NavContainer";



