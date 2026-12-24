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

    public getNavDashboardTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Home dashboard";
        return val_$;
    }

    private getNavDashboardTitleForAngular__CachedResult: string = undefined;
    public getNavDashboardTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavDashboardTitleForAngular__CachedResult === undefined) {
            this.getNavDashboardTitleForAngular__CachedResult = null;
            this.getNavDashboardTitleForAngular__update();
        }
        return this.getNavDashboardTitleForAngular__CachedResult;
    }

    public getNavDashboardTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavDashboardTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavDashboardTitleForAngular__update' + this.computeHash([]), () => this.getNavDashboardTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavDashboardTitleForAngular__update' + this.computeHash([]), () => this.getNavDashboardTitleForAngular__update())
        )).then(__v => this.getNavDashboardTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavDashboardTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavDashboardTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavDashboardTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/dashboard/Dashboard";
        return val_$;
    }

    private getNavDashboardTargetForAngular__CachedResult: string = undefined;
    public getNavDashboardTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavDashboardTargetForAngular__CachedResult === undefined) {
            this.getNavDashboardTargetForAngular__CachedResult = null;
            this.getNavDashboardTargetForAngular__update();
        }
        return this.getNavDashboardTargetForAngular__CachedResult;
    }

    public getNavDashboardTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavDashboardTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavDashboardTargetForAngular__update' + this.computeHash([]), () => this.getNavDashboardTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavDashboardTargetForAngular__update' + this.computeHash([]), () => this.getNavDashboardTargetForAngular__update())
        )).then(__v => this.getNavDashboardTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavDashboardTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavDashboardTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavMonitoringOverviewTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring: Overview";
        return val_$;
    }

    private getNavMonitoringOverviewTitleForAngular__CachedResult: string = undefined;
    public getNavMonitoringOverviewTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavMonitoringOverviewTitleForAngular__CachedResult === undefined) {
            this.getNavMonitoringOverviewTitleForAngular__CachedResult = null;
            this.getNavMonitoringOverviewTitleForAngular__update();
        }
        return this.getNavMonitoringOverviewTitleForAngular__CachedResult;
    }

    public getNavMonitoringOverviewTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavMonitoringOverviewTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavMonitoringOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavMonitoringOverviewTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavMonitoringOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavMonitoringOverviewTitleForAngular__update())
        )).then(__v => this.getNavMonitoringOverviewTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavMonitoringOverviewTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavMonitoringOverviewTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavMonitoringOverviewTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MonitoringOverview";
        return val_$;
    }

    private getNavMonitoringOverviewTargetForAngular__CachedResult: string = undefined;
    public getNavMonitoringOverviewTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavMonitoringOverviewTargetForAngular__CachedResult === undefined) {
            this.getNavMonitoringOverviewTargetForAngular__CachedResult = null;
            this.getNavMonitoringOverviewTargetForAngular__update();
        }
        return this.getNavMonitoringOverviewTargetForAngular__CachedResult;
    }

    public getNavMonitoringOverviewTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavMonitoringOverviewTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavMonitoringOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavMonitoringOverviewTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavMonitoringOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavMonitoringOverviewTargetForAngular__update())
        )).then(__v => this.getNavMonitoringOverviewTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavMonitoringOverviewTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavMonitoringOverviewTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavMachineFlowTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Monitoring: Machine flow";
        return val_$;
    }

    private getNavMachineFlowTitleForAngular__CachedResult: string = undefined;
    public getNavMachineFlowTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavMachineFlowTitleForAngular__CachedResult === undefined) {
            this.getNavMachineFlowTitleForAngular__CachedResult = null;
            this.getNavMachineFlowTitleForAngular__update();
        }
        return this.getNavMachineFlowTitleForAngular__CachedResult;
    }

    public getNavMachineFlowTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavMachineFlowTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavMachineFlowTitleForAngular__update' + this.computeHash([]), () => this.getNavMachineFlowTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavMachineFlowTitleForAngular__update' + this.computeHash([]), () => this.getNavMachineFlowTitleForAngular__update())
        )).then(__v => this.getNavMachineFlowTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavMachineFlowTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavMachineFlowTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavMachineFlowTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/monitoring/MachineFlow";
        return val_$;
    }

    private getNavMachineFlowTargetForAngular__CachedResult: string = undefined;
    public getNavMachineFlowTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavMachineFlowTargetForAngular__CachedResult === undefined) {
            this.getNavMachineFlowTargetForAngular__CachedResult = null;
            this.getNavMachineFlowTargetForAngular__update();
        }
        return this.getNavMachineFlowTargetForAngular__CachedResult;
    }

    public getNavMachineFlowTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavMachineFlowTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavMachineFlowTargetForAngular__update' + this.computeHash([]), () => this.getNavMachineFlowTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavMachineFlowTargetForAngular__update' + this.computeHash([]), () => this.getNavMachineFlowTargetForAngular__update())
        )).then(__v => this.getNavMachineFlowTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavMachineFlowTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavMachineFlowTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSimulationOverviewTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation: Overview";
        return val_$;
    }

    private getNavSimulationOverviewTitleForAngular__CachedResult: string = undefined;
    public getNavSimulationOverviewTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSimulationOverviewTitleForAngular__CachedResult === undefined) {
            this.getNavSimulationOverviewTitleForAngular__CachedResult = null;
            this.getNavSimulationOverviewTitleForAngular__update();
        }
        return this.getNavSimulationOverviewTitleForAngular__CachedResult;
    }

    public getNavSimulationOverviewTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavSimulationOverviewTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavSimulationOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavSimulationOverviewTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSimulationOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavSimulationOverviewTitleForAngular__update())
        )).then(__v => this.getNavSimulationOverviewTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSimulationOverviewTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSimulationOverviewTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSimulationOverviewTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/simulation/SimulationOverview";
        return val_$;
    }

    private getNavSimulationOverviewTargetForAngular__CachedResult: string = undefined;
    public getNavSimulationOverviewTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSimulationOverviewTargetForAngular__CachedResult === undefined) {
            this.getNavSimulationOverviewTargetForAngular__CachedResult = null;
            this.getNavSimulationOverviewTargetForAngular__update();
        }
        return this.getNavSimulationOverviewTargetForAngular__CachedResult;
    }

    public getNavSimulationOverviewTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavSimulationOverviewTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavSimulationOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavSimulationOverviewTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSimulationOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavSimulationOverviewTargetForAngular__update())
        )).then(__v => this.getNavSimulationOverviewTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSimulationOverviewTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSimulationOverviewTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSimulationComparisonTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation: Comparison";
        return val_$;
    }

    private getNavSimulationComparisonTitleForAngular__CachedResult: string = undefined;
    public getNavSimulationComparisonTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSimulationComparisonTitleForAngular__CachedResult === undefined) {
            this.getNavSimulationComparisonTitleForAngular__CachedResult = null;
            this.getNavSimulationComparisonTitleForAngular__update();
        }
        return this.getNavSimulationComparisonTitleForAngular__CachedResult;
    }

    public getNavSimulationComparisonTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavSimulationComparisonTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavSimulationComparisonTitleForAngular__update' + this.computeHash([]), () => this.getNavSimulationComparisonTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSimulationComparisonTitleForAngular__update' + this.computeHash([]), () => this.getNavSimulationComparisonTitleForAngular__update())
        )).then(__v => this.getNavSimulationComparisonTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSimulationComparisonTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSimulationComparisonTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSimulationComparisonTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/simulation/SimulationComparison";
        return val_$;
    }

    private getNavSimulationComparisonTargetForAngular__CachedResult: string = undefined;
    public getNavSimulationComparisonTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSimulationComparisonTargetForAngular__CachedResult === undefined) {
            this.getNavSimulationComparisonTargetForAngular__CachedResult = null;
            this.getNavSimulationComparisonTargetForAngular__update();
        }
        return this.getNavSimulationComparisonTargetForAngular__CachedResult;
    }

    public getNavSimulationComparisonTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavSimulationComparisonTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavSimulationComparisonTargetForAngular__update' + this.computeHash([]), () => this.getNavSimulationComparisonTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSimulationComparisonTargetForAngular__update' + this.computeHash([]), () => this.getNavSimulationComparisonTargetForAngular__update())
        )).then(__v => this.getNavSimulationComparisonTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSimulationComparisonTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSimulationComparisonTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSchedulingOverviewTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling: Overview";
        return val_$;
    }

    private getNavSchedulingOverviewTitleForAngular__CachedResult: string = undefined;
    public getNavSchedulingOverviewTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSchedulingOverviewTitleForAngular__CachedResult === undefined) {
            this.getNavSchedulingOverviewTitleForAngular__CachedResult = null;
            this.getNavSchedulingOverviewTitleForAngular__update();
        }
        return this.getNavSchedulingOverviewTitleForAngular__CachedResult;
    }

    public getNavSchedulingOverviewTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavSchedulingOverviewTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavSchedulingOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavSchedulingOverviewTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSchedulingOverviewTitleForAngular__update' + this.computeHash([]), () => this.getNavSchedulingOverviewTitleForAngular__update())
        )).then(__v => this.getNavSchedulingOverviewTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSchedulingOverviewTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSchedulingOverviewTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavSchedulingOverviewTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/scheduling/SchedulingOverview";
        return val_$;
    }

    private getNavSchedulingOverviewTargetForAngular__CachedResult: string = undefined;
    public getNavSchedulingOverviewTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavSchedulingOverviewTargetForAngular__CachedResult === undefined) {
            this.getNavSchedulingOverviewTargetForAngular__CachedResult = null;
            this.getNavSchedulingOverviewTargetForAngular__update();
        }
        return this.getNavSchedulingOverviewTargetForAngular__CachedResult;
    }

    public getNavSchedulingOverviewTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavSchedulingOverviewTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavSchedulingOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavSchedulingOverviewTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavSchedulingOverviewTargetForAngular__update' + this.computeHash([]), () => this.getNavSchedulingOverviewTargetForAngular__update())
        )).then(__v => this.getNavSchedulingOverviewTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavSchedulingOverviewTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavSchedulingOverviewTarget(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavTimePlanningTitle(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Scheduling: Time planning";
        return val_$;
    }

    private getNavTimePlanningTitleForAngular__CachedResult: string = undefined;
    public getNavTimePlanningTitleForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavTimePlanningTitleForAngular__CachedResult === undefined) {
            this.getNavTimePlanningTitleForAngular__CachedResult = null;
            this.getNavTimePlanningTitleForAngular__update();
        }
        return this.getNavTimePlanningTitleForAngular__CachedResult;
    }

    public getNavTimePlanningTitleForAngular__update(): void {
        
        Promise.resolve(this.getNavTimePlanningTitleForAngular(
            this.createDomainObserverRegisterFunction('getNavTimePlanningTitleForAngular__update' + this.computeHash([]), () => this.getNavTimePlanningTitleForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavTimePlanningTitleForAngular__update' + this.computeHash([]), () => this.getNavTimePlanningTitleForAngular__update())
        )).then(__v => this.getNavTimePlanningTitleForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavTimePlanningTitleForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavTimePlanningTitle(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavTimePlanningTarget(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "/gui/scheduling/TimePlanning";
        return val_$;
    }

    private getNavTimePlanningTargetForAngular__CachedResult: string = undefined;
    public getNavTimePlanningTargetForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavTimePlanningTargetForAngular__CachedResult === undefined) {
            this.getNavTimePlanningTargetForAngular__CachedResult = null;
            this.getNavTimePlanningTargetForAngular__update();
        }
        return this.getNavTimePlanningTargetForAngular__CachedResult;
    }

    public getNavTimePlanningTargetForAngular__update(): void {
        
        Promise.resolve(this.getNavTimePlanningTargetForAngular(
            this.createDomainObserverRegisterFunction('getNavTimePlanningTargetForAngular__update' + this.computeHash([]), () => this.getNavTimePlanningTargetForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavTimePlanningTargetForAngular__update' + this.computeHash([]), () => this.getNavTimePlanningTargetForAngular__update())
        )).then(__v => this.getNavTimePlanningTargetForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavTimePlanningTargetForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavTimePlanningTarget(__regObsToDomainObj, __regObsToStateVar);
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

    public getViewContentRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getViewContentRowGapForAngular__CachedResult: string = undefined;
    public getViewContentRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getViewContentRowGapForAngular__CachedResult === undefined) {
            this.getViewContentRowGapForAngular__CachedResult = null;
            this.getViewContentRowGapForAngular__update();
        }
        return this.getViewContentRowGapForAngular__CachedResult;
    }

    public getViewContentRowGapForAngular__update(): void {
        
        Promise.resolve(this.getViewContentRowGapForAngular(
            this.createDomainObserverRegisterFunction('getViewContentRowGapForAngular__update' + this.computeHash([]), () => this.getViewContentRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getViewContentRowGapForAngular__update' + this.computeHash([]), () => this.getViewContentRowGapForAngular__update())
        )).then(__v => this.getViewContentRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getViewContentRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getViewContentRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNavLayoutColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "25px";
        return val_$;
    }

    private getNavLayoutColGapForAngular__CachedResult: string = undefined;
    public getNavLayoutColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNavLayoutColGapForAngular__CachedResult === undefined) {
            this.getNavLayoutColGapForAngular__CachedResult = null;
            this.getNavLayoutColGapForAngular__update();
        }
        return this.getNavLayoutColGapForAngular__CachedResult;
    }

    public getNavLayoutColGapForAngular__update(): void {
        
        Promise.resolve(this.getNavLayoutColGapForAngular(
            this.createDomainObserverRegisterFunction('getNavLayoutColGapForAngular__update' + this.computeHash([]), () => this.getNavLayoutColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNavLayoutColGapForAngular__update' + this.computeHash([]), () => this.getNavLayoutColGapForAngular__update())
        )).then(__v => this.getNavLayoutColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNavLayoutColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNavLayoutColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    protected allVarsInited: boolean = false;
    public init() {
    }

    public destroy() {
    }
}
NavContainer["__class"] = "gui.common.NavContainer";



