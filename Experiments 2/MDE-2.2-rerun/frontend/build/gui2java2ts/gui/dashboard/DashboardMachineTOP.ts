/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { MachineState } from 'dtps/MachineState';
import { MonitoringMachine } from 'dtps/MonitoringMachine';
import { StringHelper } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class DashboardMachineTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = DashboardMachineTOP.nextId++;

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
            let hash: number = DashboardMachineTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.dashboard.DashboardMachine" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.dashboard.DashboardMachine" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _machine: MonitoringMachine;

    _machineSetExternally: boolean;

    public gui_dashboard_DashboardMachine_machine_RoutingId: number;

    public constructor() {
        if (this._machine === undefined) { this._machine = null; }
        this._machineSetExternally = false;
        if (this.gui_dashboard_DashboardMachine_machine_RoutingId === undefined) { this.gui_dashboard_DashboardMachine_machine_RoutingId = null; }
    }

    public getMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return this._machine;
    }

    private getMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachineForAngular__CachedResult === undefined) {
            this.getMachineForAngular__CachedResult = null;
            this.getMachineForAngular__update();
        }
        return this.getMachineForAngular__CachedResult;
    }

    public getMachineForAngular__update(): void {
        
        Promise.resolve(this.getMachineForAngular(
            this.createDomainObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachineForAngular__update' + this.computeHash([]), () => this.getMachineForAngular__update())
        )).then(__v => this.getMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
    }

    public notifyMachineObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_machine", "gui.dashboard.DashboardMachine" + this.uniqueIdentifier);
        this.getMachineForAngular__update();
    }

    public setMachine(val: MonitoringMachine) {
        this._machineSetExternally = true;
        this._machine = val;
        this.notifyMachineObservers();
    }

    setMachineInternal(val: MonitoringMachine) {
        this._machine = val;
    }

    public getStripMachineMachine(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        if (false){
            return null;
        }
        const val_$: MonitoringMachine = __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine"));
        return val_$;
    }

    private getStripMachineMachineForAngular__CachedResult: MonitoringMachine = undefined;
    public getStripMachineMachineForAngular__ChangeDetection(): MonitoringMachine {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripMachineMachineForAngular__CachedResult === undefined) {
            this.getStripMachineMachineForAngular__CachedResult = null;
            this.getStripMachineMachineForAngular__update();
        }
        return this.getStripMachineMachineForAngular__CachedResult;
    }

    public getStripMachineMachineForAngular__update(): void {
        
        Promise.resolve(this.getStripMachineMachineForAngular(
            this.createDomainObserverRegisterFunction('getStripMachineMachineForAngular__update' + this.computeHash([]), () => this.getStripMachineMachineForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripMachineMachineForAngular__update' + this.computeHash([]), () => this.getStripMachineMachineForAngular__update())
        )).then(__v => this.getStripMachineMachineForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripMachineMachineForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): MonitoringMachine {
        return __regObsToDomainObj(this.getStripMachineMachine(__regObsToDomainObj, __regObsToStateVar));
    }

    public getStripMachineAsRow(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        const val_$: boolean = false;
        return val_$;
    }

    private getStripMachineAsRowForAngular__CachedResult: boolean = undefined;
    public getStripMachineAsRowForAngular__ChangeDetection(): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripMachineAsRowForAngular__CachedResult === undefined) {
            this.getStripMachineAsRowForAngular__CachedResult = null;
            this.getStripMachineAsRowForAngular__update();
        }
        return this.getStripMachineAsRowForAngular__CachedResult;
    }

    public getStripMachineAsRowForAngular__update(): void {
        
        Promise.resolve(this.getStripMachineAsRowForAngular(
            this.createDomainObserverRegisterFunction('getStripMachineAsRowForAngular__update' + this.computeHash([]), () => this.getStripMachineAsRowForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripMachineAsRowForAngular__update' + this.computeHash([]), () => this.getStripMachineAsRowForAngular__update())
        )).then(__v => this.getStripMachineAsRowForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripMachineAsRowForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getStripMachineAsRow(__regObsToDomainObj, __regObsToStateVar);
    }

    public isActive(val_$_$0: MachineState, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getActiveMarkValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Active";
        return val_$;
    }

    private getActiveMarkValueForAngular__CachedResult: string = undefined;
    public getActiveMarkValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkValueForAngular__CachedResult === undefined) {
            this.getActiveMarkValueForAngular__CachedResult = null;
            this.getActiveMarkValueForAngular__update();
        }
        return this.getActiveMarkValueForAngular__CachedResult;
    }

    public getActiveMarkValueForAngular__update(): void {
        
        Promise.resolve(this.getActiveMarkValueForAngular(
            this.createDomainObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([]), () => this.getActiveMarkValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveMarkValueForAngular__update' + this.computeHash([]), () => this.getActiveMarkValueForAngular__update())
        )).then(__v => this.getActiveMarkValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveMarkValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveMarkValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActiveMarkHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "auto";
        return val_$;
    }

    private getActiveMarkHeightForAngular__CachedResult: string = undefined;
    public getActiveMarkHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActiveMarkHeightForAngular__CachedResult === undefined) {
            this.getActiveMarkHeightForAngular__CachedResult = null;
            this.getActiveMarkHeightForAngular__update();
        }
        return this.getActiveMarkHeightForAngular__CachedResult;
    }

    public getActiveMarkHeightForAngular__update(): void {
        
        Promise.resolve(this.getActiveMarkHeightForAngular(
            this.createDomainObserverRegisterFunction('getActiveMarkHeightForAngular__update' + this.computeHash([]), () => this.getActiveMarkHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActiveMarkHeightForAngular__update' + this.computeHash([]), () => this.getActiveMarkHeightForAngular__update())
        )).then(__v => this.getActiveMarkHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActiveMarkHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActiveMarkHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard0Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false || __regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")) == null){
            return null;
        }
        return this.isActive(__regObsToDomainObj(__regObsToStateVar(this.getMachine(__regObsToDomainObj, __regObsToStateVar), "_machine")).getState(), __regObsToDomainObj, __regObsToStateVar);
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

    public getStripEntryRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "4px";
        return val_$;
    }

    private getStripEntryRowGapForAngular__CachedResult: string = undefined;
    public getStripEntryRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripEntryRowGapForAngular__CachedResult === undefined) {
            this.getStripEntryRowGapForAngular__CachedResult = null;
            this.getStripEntryRowGapForAngular__update();
        }
        return this.getStripEntryRowGapForAngular__CachedResult;
    }

    public getStripEntryRowGapForAngular__update(): void {
        
        Promise.resolve(this.getStripEntryRowGapForAngular(
            this.createDomainObserverRegisterFunction('getStripEntryRowGapForAngular__update' + this.computeHash([]), () => this.getStripEntryRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripEntryRowGapForAngular__update' + this.computeHash([]), () => this.getStripEntryRowGapForAngular__update())
        )).then(__v => this.getStripEntryRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripEntryRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripEntryRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStripEntryHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getStripEntryHeightForAngular__CachedResult: string = undefined;
    public getStripEntryHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStripEntryHeightForAngular__CachedResult === undefined) {
            this.getStripEntryHeightForAngular__CachedResult = null;
            this.getStripEntryHeightForAngular__update();
        }
        return this.getStripEntryHeightForAngular__CachedResult;
    }

    public getStripEntryHeightForAngular__update(): void {
        
        Promise.resolve(this.getStripEntryHeightForAngular(
            this.createDomainObserverRegisterFunction('getStripEntryHeightForAngular__update' + this.computeHash([]), () => this.getStripEntryHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStripEntryHeightForAngular__update' + this.computeHash([]), () => this.getStripEntryHeightForAngular__update())
        )).then(__v => this.getStripEntryHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStripEntryHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStripEntryHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initMachine() {
        if (!this._machineSetExternally){
            if (this.gui_dashboard_DashboardMachine_machine_RoutingId != null){
                this.setMachineInternal((await DtpsManager.getMonitoringMachineSure(this.gui_dashboard_DashboardMachine_machine_RoutingId)));
            }
        }
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initMachine();
    }

    public destroy() {
    }
}
DashboardMachineTOP["__class"] = "gui.dashboard.DashboardMachineTOP";



