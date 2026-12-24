/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { EmptyDtpsObserver } from 'dtps/EmptyDtpsObserver';
import { Simulation } from 'dtps/Simulation';
import { Simulation_subscribeManagerEvents } from 'dtps/commands/Simulation_subscribeManagerEvents';
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { CommandManager } from '@umlp/commonj2ts';
import { NotificationScope } from '@umlp/commonj2ts';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class SimulationOverviewTOP extends EmptyDtpsObserver {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = SimulationOverviewTOP.nextId++;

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
            let hash: number = SimulationOverviewTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    /*private*/ _statusFilter: string;

    _statusFilterSetExternally: boolean;

    /*private*/ _sortBy: string;

    _sortBySetExternally: boolean;

    /*private*/ _sortDirection: string;

    _sortDirectionSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    /*private*/ _selectedId: number;

    _selectedIdSetExternally: boolean;

    /*private*/ _importMessage: string;

    _importMessageSetExternally: boolean;

    public constructor() {
        super();
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._statusFilter === undefined) { this._statusFilter = null; }
        this._statusFilterSetExternally = false;
        if (this._sortBy === undefined) { this._sortBy = null; }
        this._sortBySetExternally = false;
        if (this._sortDirection === undefined) { this._sortDirection = null; }
        this._sortDirectionSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
        if (this._importMessage === undefined) { this._importMessage = null; }
        this._importMessageSetExternally = false;
    }

    public getSimulations(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Array<Simulation> {
        return this._simulations;
    }

    private getSimulationsForAngular__CachedResult: Array<Simulation> = undefined;
    public getSimulationsForAngular__ChangeDetection(): Array<Simulation> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSimulationsForAngular__CachedResult === undefined) {
            this.getSimulationsForAngular__CachedResult = null;
            this.getSimulationsForAngular__update();
        }
        return this.getSimulationsForAngular__CachedResult;
    }

    public getSimulationsForAngular__update(): void {
        
        Promise.resolve(this.getSimulationsForAngular(
            this.createDomainObserverRegisterFunction('getSimulationsForAngular__update' + this.computeHash([]), () => this.getSimulationsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSimulationsForAngular__update' + this.computeHash([]), () => this.getSimulationsForAngular__update())
        )).then(__v => this.getSimulationsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSimulationsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))));
    }

    public notifySimulationsObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSimulationsForAngular__update();
    }

    public setSimulations(val: Array<Simulation>) {
        this._simulationsSetExternally = true;
        this._simulations = val;
        this.notifySimulationsObservers();
    }

    setSimulationsInternal(val: Array<Simulation>) {
        this._simulations = val;
    }

    public getScope(): NotificationScope {
        return NotificationScope.LOCAL;
    }

    public getStatusFilter(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._statusFilter;
    }

    private getStatusFilterForAngular__CachedResult: string = undefined;
    public getStatusFilterForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusFilterForAngular__CachedResult === undefined) {
            this.getStatusFilterForAngular__CachedResult = null;
            this.getStatusFilterForAngular__update();
        }
        return this.getStatusFilterForAngular__CachedResult;
    }

    public getStatusFilterForAngular__update(): void {
        
        Promise.resolve(this.getStatusFilterForAngular(
            this.createDomainObserverRegisterFunction('getStatusFilterForAngular__update' + this.computeHash([]), () => this.getStatusFilterForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusFilterForAngular__update' + this.computeHash([]), () => this.getStatusFilterForAngular__update())
        )).then(__v => this.getStatusFilterForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusFilterForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getStatusFilter(__regObsToDomainObj, __regObsToStateVar), "_statusFilter");
    }

    public notifyStatusFilterObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_statusFilter", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getStatusFilterForAngular__update();
    }

    public setStatusFilter(val: string) {
        this._statusFilterSetExternally = true;
        this._statusFilter = val;
        this.notifyStatusFilterObservers();
    }

    setStatusFilterInternal(val: string) {
        this._statusFilter = val;
    }

    public getSortBy(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._sortBy;
    }

    private getSortByForAngular__CachedResult: string = undefined;
    public getSortByForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortByForAngular__CachedResult === undefined) {
            this.getSortByForAngular__CachedResult = null;
            this.getSortByForAngular__update();
        }
        return this.getSortByForAngular__CachedResult;
    }

    public getSortByForAngular__update(): void {
        
        Promise.resolve(this.getSortByForAngular(
            this.createDomainObserverRegisterFunction('getSortByForAngular__update' + this.computeHash([]), () => this.getSortByForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortByForAngular__update' + this.computeHash([]), () => this.getSortByForAngular__update())
        )).then(__v => this.getSortByForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortByForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSortBy(__regObsToDomainObj, __regObsToStateVar), "_sortBy");
    }

    public notifySortByObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortBy", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSortByForAngular__update();
    }

    public setSortBy(val: string) {
        this._sortBySetExternally = true;
        this._sortBy = val;
        this.notifySortByObservers();
    }

    setSortByInternal(val: string) {
        this._sortBy = val;
    }

    public getSortDirection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._sortDirection;
    }

    private getSortDirectionForAngular__CachedResult: string = undefined;
    public getSortDirectionForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortDirectionForAngular__CachedResult === undefined) {
            this.getSortDirectionForAngular__CachedResult = null;
            this.getSortDirectionForAngular__update();
        }
        return this.getSortDirectionForAngular__CachedResult;
    }

    public getSortDirectionForAngular__update(): void {
        
        Promise.resolve(this.getSortDirectionForAngular(
            this.createDomainObserverRegisterFunction('getSortDirectionForAngular__update' + this.computeHash([]), () => this.getSortDirectionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortDirectionForAngular__update' + this.computeHash([]), () => this.getSortDirectionForAngular__update())
        )).then(__v => this.getSortDirectionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortDirectionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSortDirection(__regObsToDomainObj, __regObsToStateVar), "_sortDirection");
    }

    public notifySortDirectionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortDirection", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getSortDirectionForAngular__update();
    }

    public setSortDirection(val: string) {
        this._sortDirectionSetExternally = true;
        this._sortDirection = val;
        this.notifySortDirectionObservers();
    }

    setSortDirectionInternal(val: string) {
        this._sortDirection = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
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

    public getImportMessage(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._importMessage;
    }

    private getImportMessageForAngular__CachedResult: string = undefined;
    public getImportMessageForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportMessageForAngular__CachedResult === undefined) {
            this.getImportMessageForAngular__CachedResult = null;
            this.getImportMessageForAngular__update();
        }
        return this.getImportMessageForAngular__CachedResult;
    }

    public getImportMessageForAngular__update(): void {
        
        Promise.resolve(this.getImportMessageForAngular(
            this.createDomainObserverRegisterFunction('getImportMessageForAngular__update' + this.computeHash([]), () => this.getImportMessageForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportMessageForAngular__update' + this.computeHash([]), () => this.getImportMessageForAngular__update())
        )).then(__v => this.getImportMessageForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportMessageForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getImportMessage(__regObsToDomainObj, __regObsToStateVar), "_importMessage");
    }

    public notifyImportMessageObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_importMessage", "gui.simulation.SimulationOverview" + this.uniqueIdentifier);
        this.getImportMessageForAngular__update();
    }

    public setImportMessage(val: string) {
        this._importMessageSetExternally = true;
        this._importMessage = val;
        this.notifyImportMessageObservers();
    }

    setImportMessageInternal(val: string) {
        this._importMessage = val;
    }

    public getImportTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Start a run from a configuration file";
        return val_$;
    }

    private getImportTitleValueForAngular__CachedResult: string = undefined;
    public getImportTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportTitleValueForAngular__CachedResult === undefined) {
            this.getImportTitleValueForAngular__CachedResult = null;
            this.getImportTitleValueForAngular__update();
        }
        return this.getImportTitleValueForAngular__CachedResult;
    }

    public getImportTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getImportTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getImportTitleValueForAngular__update' + this.computeHash([]), () => this.getImportTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportTitleValueForAngular__update' + this.computeHash([]), () => this.getImportTitleValueForAngular__update())
        )).then(__v => this.getImportTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public async importFile(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<(p1: string) => void> {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public async fileUploadButton1FileRead(event_$: string) {
        if (await this.importFile() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))((await this.importFile()));
        }
    }

    public hasImportMessage(val_$_$0: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public getImportErrorValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getImportMessage(__regObsToDomainObj, __regObsToStateVar), "_importMessage");
        return val_$;
    }

    private getImportErrorValueForAngular__CachedResult: string = undefined;
    public getImportErrorValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportErrorValueForAngular__CachedResult === undefined) {
            this.getImportErrorValueForAngular__CachedResult = null;
            this.getImportErrorValueForAngular__update();
        }
        return this.getImportErrorValueForAngular__CachedResult;
    }

    public getImportErrorValueForAngular__update(): void {
        
        Promise.resolve(this.getImportErrorValueForAngular(
            this.createDomainObserverRegisterFunction('getImportErrorValueForAngular__update' + this.computeHash([]), () => this.getImportErrorValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportErrorValueForAngular__update' + this.computeHash([]), () => this.getImportErrorValueForAngular__update())
        )).then(__v => this.getImportErrorValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportErrorValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportErrorValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getGuard2Condition(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        if (false){
            return null;
        }
        return this.hasImportMessage(__regObsToStateVar(this.getImportMessage(__regObsToDomainObj, __regObsToStateVar), "_importMessage"), __regObsToDomainObj, __regObsToStateVar);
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

    /*private*/ getGuard2ConditionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return this.getGuard2Condition(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getImportRowHeightForAngular__CachedResult: string = undefined;
    public getImportRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportRowHeightForAngular__CachedResult === undefined) {
            this.getImportRowHeightForAngular__CachedResult = null;
            this.getImportRowHeightForAngular__update();
        }
        return this.getImportRowHeightForAngular__CachedResult;
    }

    public getImportRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getImportRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getImportRowHeightForAngular__update' + this.computeHash([]), () => this.getImportRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportRowHeightForAngular__update' + this.computeHash([]), () => this.getImportRowHeightForAngular__update())
        )).then(__v => this.getImportRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportRowVAlign(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "center";
        return val_$;
    }

    private getImportRowVAlignForAngular__CachedResult: string = undefined;
    public getImportRowVAlignForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportRowVAlignForAngular__CachedResult === undefined) {
            this.getImportRowVAlignForAngular__CachedResult = null;
            this.getImportRowVAlignForAngular__update();
        }
        return this.getImportRowVAlignForAngular__CachedResult;
    }

    public getImportRowVAlignForAngular__update(): void {
        
        Promise.resolve(this.getImportRowVAlignForAngular(
            this.createDomainObserverRegisterFunction('getImportRowVAlignForAngular__update' + this.computeHash([]), () => this.getImportRowVAlignForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportRowVAlignForAngular__update' + this.computeHash([]), () => this.getImportRowVAlignForAngular__update())
        )).then(__v => this.getImportRowVAlignForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportRowVAlignForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportRowVAlign(__regObsToDomainObj, __regObsToStateVar);
    }

    public getImportRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getImportRowColGapForAngular__CachedResult: string = undefined;
    public getImportRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getImportRowColGapForAngular__CachedResult === undefined) {
            this.getImportRowColGapForAngular__CachedResult = null;
            this.getImportRowColGapForAngular__update();
        }
        return this.getImportRowColGapForAngular__CachedResult;
    }

    public getImportRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getImportRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getImportRowColGapForAngular__update' + this.computeHash([]), () => this.getImportRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getImportRowColGapForAngular__update' + this.computeHash([]), () => this.getImportRowColGapForAngular__update())
        )).then(__v => this.getImportRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getImportRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getImportRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFilterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getFilterFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Show status";
        return val_$;
    }

    private getFilterFieldLabelTextForAngular__CachedResult: string = undefined;
    public getFilterFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterFieldLabelTextForAngular__CachedResult === undefined) {
            this.getFilterFieldLabelTextForAngular__CachedResult = null;
            this.getFilterFieldLabelTextForAngular__update();
        }
        return this.getFilterFieldLabelTextForAngular__CachedResult;
    }

    public getFilterFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getFilterFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getFilterFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getFilterFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getFilterFieldLabelTextForAngular__update())
        )).then(__v => this.getFilterFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFilterFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getFilterOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getFilterFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getFilterFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterFieldOptionsForAngular__CachedResult === undefined) {
            this.getFilterFieldOptionsForAngular__CachedResult = null;
            this.getFilterFieldOptionsForAngular__update();
        }
        return this.getFilterFieldOptionsForAngular__CachedResult;
    }

    public getFilterFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getFilterFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getFilterFieldOptionsForAngular__update' + this.computeHash([]), () => this.getFilterFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterFieldOptionsForAngular__update' + this.computeHash([]), () => this.getFilterFieldOptionsForAngular__update())
        )).then(__v => this.getFilterFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFilterFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFilterFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getFilterFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStatusFilter(__regObsToDomainObj, __regObsToStateVar), "_statusFilter");
        return val_$;
    }

    private getFilterFieldEntryForAngular__CachedResult: string = undefined;
    public getFilterFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterFieldEntryForAngular__CachedResult === undefined) {
            this.getFilterFieldEntryForAngular__CachedResult = null;
            this.getFilterFieldEntryForAngular__update();
        }
        return this.getFilterFieldEntryForAngular__CachedResult;
    }

    public getFilterFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getFilterFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getFilterFieldEntryForAngular__update' + this.computeHash([]), () => this.getFilterFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterFieldEntryForAngular__update' + this.computeHash([]), () => this.getFilterFieldEntryForAngular__update())
        )).then(__v => this.getFilterFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFilterFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFilterFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFilterFieldEntry(conv_val_$);
        this.setStatusFilter(val_$);
    }

    public getFilterFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getFilterFieldWidthForAngular__CachedResult: string = undefined;
    public getFilterFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterFieldWidthForAngular__CachedResult === undefined) {
            this.getFilterFieldWidthForAngular__CachedResult = null;
            this.getFilterFieldWidthForAngular__update();
        }
        return this.getFilterFieldWidthForAngular__CachedResult;
    }

    public getFilterFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getFilterFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getFilterFieldWidthForAngular__update' + this.computeHash([]), () => this.getFilterFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterFieldWidthForAngular__update' + this.computeHash([]), () => this.getFilterFieldWidthForAngular__update())
        )).then(__v => this.getFilterFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getSortFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sort by";
        return val_$;
    }

    private getSortFieldLabelTextForAngular__CachedResult: string = undefined;
    public getSortFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortFieldLabelTextForAngular__CachedResult === undefined) {
            this.getSortFieldLabelTextForAngular__CachedResult = null;
            this.getSortFieldLabelTextForAngular__update();
        }
        return this.getSortFieldLabelTextForAngular__CachedResult;
    }

    public getSortFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSortFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getSortFieldLabelTextForAngular__update())
        )).then(__v => this.getSortFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getSortOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSortFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getSortFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortFieldOptionsForAngular__CachedResult === undefined) {
            this.getSortFieldOptionsForAngular__CachedResult = null;
            this.getSortFieldOptionsForAngular__update();
        }
        return this.getSortFieldOptionsForAngular__CachedResult;
    }

    public getSortFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getSortFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getSortFieldOptionsForAngular__update' + this.computeHash([]), () => this.getSortFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortFieldOptionsForAngular__update' + this.computeHash([]), () => this.getSortFieldOptionsForAngular__update())
        )).then(__v => this.getSortFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSortBy(__regObsToDomainObj, __regObsToStateVar), "_sortBy");
        return val_$;
    }

    private getSortFieldEntryForAngular__CachedResult: string = undefined;
    public getSortFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortFieldEntryForAngular__CachedResult === undefined) {
            this.getSortFieldEntryForAngular__CachedResult = null;
            this.getSortFieldEntryForAngular__update();
        }
        return this.getSortFieldEntryForAngular__CachedResult;
    }

    public getSortFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortFieldEntryForAngular__update' + this.computeHash([]), () => this.getSortFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortFieldEntryForAngular__update' + this.computeHash([]), () => this.getSortFieldEntryForAngular__update())
        )).then(__v => this.getSortFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSortFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSortFieldEntry(conv_val_$);
        this.setSortBy(val_$);
    }

    public getSortFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getSortFieldWidthForAngular__CachedResult: string = undefined;
    public getSortFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortFieldWidthForAngular__CachedResult === undefined) {
            this.getSortFieldWidthForAngular__CachedResult = null;
            this.getSortFieldWidthForAngular__update();
        }
        return this.getSortFieldWidthForAngular__CachedResult;
    }

    public getSortFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getSortFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getSortFieldWidthForAngular__update' + this.computeHash([]), () => this.getSortFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortFieldWidthForAngular__update' + this.computeHash([]), () => this.getSortFieldWidthForAngular__update())
        )).then(__v => this.getSortFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDirectionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getDirectionFieldLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Direction";
        return val_$;
    }

    private getDirectionFieldLabelTextForAngular__CachedResult: string = undefined;
    public getDirectionFieldLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionFieldLabelTextForAngular__CachedResult === undefined) {
            this.getDirectionFieldLabelTextForAngular__CachedResult = null;
            this.getDirectionFieldLabelTextForAngular__update();
        }
        return this.getDirectionFieldLabelTextForAngular__CachedResult;
    }

    public getDirectionFieldLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDirectionFieldLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDirectionFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDirectionFieldLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionFieldLabelTextForAngular__update' + this.computeHash([]), () => this.getDirectionFieldLabelTextForAngular__update())
        )).then(__v => this.getDirectionFieldLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionFieldLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionFieldLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDirectionFieldOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.getDirectionOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getDirectionFieldOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getDirectionFieldOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionFieldOptionsForAngular__CachedResult === undefined) {
            this.getDirectionFieldOptionsForAngular__CachedResult = null;
            this.getDirectionFieldOptionsForAngular__update();
        }
        return this.getDirectionFieldOptionsForAngular__CachedResult;
    }

    public getDirectionFieldOptionsForAngular__update(): void {
        
        Promise.resolve(this.getDirectionFieldOptionsForAngular(
            this.createDomainObserverRegisterFunction('getDirectionFieldOptionsForAngular__update' + this.computeHash([]), () => this.getDirectionFieldOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionFieldOptionsForAngular__update' + this.computeHash([]), () => this.getDirectionFieldOptionsForAngular__update())
        )).then(__v => this.getDirectionFieldOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDirectionFieldOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDirectionFieldOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDirectionFieldEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSortDirection(__regObsToDomainObj, __regObsToStateVar), "_sortDirection");
        return val_$;
    }

    private getDirectionFieldEntryForAngular__CachedResult: string = undefined;
    public getDirectionFieldEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionFieldEntryForAngular__CachedResult === undefined) {
            this.getDirectionFieldEntryForAngular__CachedResult = null;
            this.getDirectionFieldEntryForAngular__update();
        }
        return this.getDirectionFieldEntryForAngular__CachedResult;
    }

    public getDirectionFieldEntryForAngular__update(): void {
        
        Promise.resolve(this.getDirectionFieldEntryForAngular(
            this.createDomainObserverRegisterFunction('getDirectionFieldEntryForAngular__update' + this.computeHash([]), () => this.getDirectionFieldEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionFieldEntryForAngular__update' + this.computeHash([]), () => this.getDirectionFieldEntryForAngular__update())
        )).then(__v => this.getDirectionFieldEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionFieldEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionFieldEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDirectionFieldEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDirectionFieldEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDirectionFieldEntry(conv_val_$);
        this.setSortDirection(val_$);
    }

    public getDirectionFieldWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "20ch";
        return val_$;
    }

    private getDirectionFieldWidthForAngular__CachedResult: string = undefined;
    public getDirectionFieldWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionFieldWidthForAngular__CachedResult === undefined) {
            this.getDirectionFieldWidthForAngular__CachedResult = null;
            this.getDirectionFieldWidthForAngular__update();
        }
        return this.getDirectionFieldWidthForAngular__CachedResult;
    }

    public getDirectionFieldWidthForAngular__update(): void {
        
        Promise.resolve(this.getDirectionFieldWidthForAngular(
            this.createDomainObserverRegisterFunction('getDirectionFieldWidthForAngular__update' + this.computeHash([]), () => this.getDirectionFieldWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionFieldWidthForAngular__update' + this.computeHash([]), () => this.getDirectionFieldWidthForAngular__update())
        )).then(__v => this.getDirectionFieldWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionFieldWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionFieldWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListControlsHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListControlsHeightForAngular__CachedResult: string = undefined;
    public getListControlsHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListControlsHeightForAngular__CachedResult === undefined) {
            this.getListControlsHeightForAngular__CachedResult = null;
            this.getListControlsHeightForAngular__update();
        }
        return this.getListControlsHeightForAngular__CachedResult;
    }

    public getListControlsHeightForAngular__update(): void {
        
        Promise.resolve(this.getListControlsHeightForAngular(
            this.createDomainObserverRegisterFunction('getListControlsHeightForAngular__update' + this.computeHash([]), () => this.getListControlsHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListControlsHeightForAngular__update' + this.computeHash([]), () => this.getListControlsHeightForAngular__update())
        )).then(__v => this.getListControlsHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListControlsHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListControlsHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListControlsWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getListControlsWrapForAngular__CachedResult: string = undefined;
    public getListControlsWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListControlsWrapForAngular__CachedResult === undefined) {
            this.getListControlsWrapForAngular__CachedResult = null;
            this.getListControlsWrapForAngular__update();
        }
        return this.getListControlsWrapForAngular__CachedResult;
    }

    public getListControlsWrapForAngular__update(): void {
        
        Promise.resolve(this.getListControlsWrapForAngular(
            this.createDomainObserverRegisterFunction('getListControlsWrapForAngular__update' + this.computeHash([]), () => this.getListControlsWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListControlsWrapForAngular__update' + this.computeHash([]), () => this.getListControlsWrapForAngular__update())
        )).then(__v => this.getListControlsWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListControlsWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListControlsWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListControlsColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "1rem";
        return val_$;
    }

    private getListControlsColGapForAngular__CachedResult: string = undefined;
    public getListControlsColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListControlsColGapForAngular__CachedResult === undefined) {
            this.getListControlsColGapForAngular__CachedResult = null;
            this.getListControlsColGapForAngular__update();
        }
        return this.getListControlsColGapForAngular__CachedResult;
    }

    public getListControlsColGapForAngular__update(): void {
        
        Promise.resolve(this.getListControlsColGapForAngular(
            this.createDomainObserverRegisterFunction('getListControlsColGapForAngular__update' + this.computeHash([]), () => this.getListControlsColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListControlsColGapForAngular__update' + this.computeHash([]), () => this.getListControlsColGapForAngular__update())
        )).then(__v => this.getListControlsColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListControlsColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListControlsColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Simulation ID";
        return val_$;
    }

    private getIdTitleValueForAngular__CachedResult: string = undefined;
    public getIdTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdTitleValueForAngular__CachedResult === undefined) {
            this.getIdTitleValueForAngular__CachedResult = null;
            this.getIdTitleValueForAngular__update();
        }
        return this.getIdTitleValueForAngular__CachedResult;
    }

    public getIdTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getIdTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getIdTitleValueForAngular__update' + this.computeHash([]), () => this.getIdTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdTitleValueForAngular__update' + this.computeHash([]), () => this.getIdTitleValueForAngular__update())
        )).then(__v => this.getIdTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Status";
        return val_$;
    }

    private getStatusTitleValueForAngular__CachedResult: string = undefined;
    public getStatusTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusTitleValueForAngular__CachedResult === undefined) {
            this.getStatusTitleValueForAngular__CachedResult = null;
            this.getStatusTitleValueForAngular__update();
        }
        return this.getStatusTitleValueForAngular__CachedResult;
    }

    public getStatusTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusTitleValueForAngular__update' + this.computeHash([]), () => this.getStatusTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusTitleValueForAngular__update' + this.computeHash([]), () => this.getStatusTitleValueForAngular__update())
        )).then(__v => this.getStatusTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Name";
        return val_$;
    }

    private getNameTitleValueForAngular__CachedResult: string = undefined;
    public getNameTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameTitleValueForAngular__CachedResult === undefined) {
            this.getNameTitleValueForAngular__CachedResult = null;
            this.getNameTitleValueForAngular__update();
        }
        return this.getNameTitleValueForAngular__CachedResult;
    }

    public getNameTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getNameTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getNameTitleValueForAngular__update' + this.computeHash([]), () => this.getNameTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameTitleValueForAngular__update' + this.computeHash([]), () => this.getNameTitleValueForAngular__update())
        )).then(__v => this.getNameTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration (s)";
        return val_$;
    }

    private getDurationTitleValueForAngular__CachedResult: string = undefined;
    public getDurationTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationTitleValueForAngular__CachedResult === undefined) {
            this.getDurationTitleValueForAngular__CachedResult = null;
            this.getDurationTitleValueForAngular__update();
        }
        return this.getDurationTitleValueForAngular__CachedResult;
    }

    public getDurationTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationTitleValueForAngular__update' + this.computeHash([]), () => this.getDurationTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationTitleValueForAngular__update' + this.computeHash([]), () => this.getDurationTitleValueForAngular__update())
        )).then(__v => this.getDurationTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machines";
        return val_$;
    }

    private getMachinesTitleValueForAngular__CachedResult: string = undefined;
    public getMachinesTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesTitleValueForAngular__CachedResult === undefined) {
            this.getMachinesTitleValueForAngular__CachedResult = null;
            this.getMachinesTitleValueForAngular__update();
        }
        return this.getMachinesTitleValueForAngular__CachedResult;
    }

    public getMachinesTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getMachinesTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getMachinesTitleValueForAngular__update' + this.computeHash([]), () => this.getMachinesTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesTitleValueForAngular__update' + this.computeHash([]), () => this.getMachinesTitleValueForAngular__update())
        )).then(__v => this.getMachinesTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Consumption (Wh)";
        return val_$;
    }

    private getConsumptionTitleValueForAngular__CachedResult: string = undefined;
    public getConsumptionTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionTitleValueForAngular__CachedResult === undefined) {
            this.getConsumptionTitleValueForAngular__CachedResult = null;
            this.getConsumptionTitleValueForAngular__update();
        }
        return this.getConsumptionTitleValueForAngular__CachedResult;
    }

    public getConsumptionTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionTitleValueForAngular__update' + this.computeHash([]), () => this.getConsumptionTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionTitleValueForAngular__update' + this.computeHash([]), () => this.getConsumptionTitleValueForAngular__update())
        )).then(__v => this.getConsumptionTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mode";
        return val_$;
    }

    private getModeTitleValueForAngular__CachedResult: string = undefined;
    public getModeTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeTitleValueForAngular__CachedResult === undefined) {
            this.getModeTitleValueForAngular__CachedResult = null;
            this.getModeTitleValueForAngular__update();
        }
        return this.getModeTitleValueForAngular__CachedResult;
    }

    public getModeTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getModeTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getModeTitleValueForAngular__update' + this.computeHash([]), () => this.getModeTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeTitleValueForAngular__update' + this.computeHash([]), () => this.getModeTitleValueForAngular__update())
        )).then(__v => this.getModeTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDetailsTitleValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getDetailsTitleValueForAngular__CachedResult: string = undefined;
    public getDetailsTitleValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsTitleValueForAngular__CachedResult === undefined) {
            this.getDetailsTitleValueForAngular__CachedResult = null;
            this.getDetailsTitleValueForAngular__update();
        }
        return this.getDetailsTitleValueForAngular__CachedResult;
    }

    public getDetailsTitleValueForAngular__update(): void {
        
        Promise.resolve(this.getDetailsTitleValueForAngular(
            this.createDomainObserverRegisterFunction('getDetailsTitleValueForAngular__update' + this.computeHash([]), () => this.getDetailsTitleValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDetailsTitleValueForAngular__update' + this.computeHash([]), () => this.getDetailsTitleValueForAngular__update())
        )).then(__v => this.getDetailsTitleValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDetailsTitleValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDetailsTitleValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunHeaderHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunHeaderHeightForAngular__CachedResult: string = undefined;
    public getRunHeaderHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunHeaderHeightForAngular__CachedResult === undefined) {
            this.getRunHeaderHeightForAngular__CachedResult = null;
            this.getRunHeaderHeightForAngular__update();
        }
        return this.getRunHeaderHeightForAngular__CachedResult;
    }

    public getRunHeaderHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunHeaderHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRunHeaderHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunHeaderHeightForAngular__update' + this.computeHash([]), () => this.getRunHeaderHeightForAngular__update())
        )).then(__v => this.getRunHeaderHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunHeaderHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunHeaderHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getShownRuns(val_$_$0: Array<Simulation>, val_$_$1: string, val_$_$2: string, val_$_$3: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getSimulationId(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getIdCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getSimulationId(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getIdCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getIdCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getIdCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getIdCellValueForAngular__update(run);
        }
        return this.getIdCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getIdCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getIdCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getIdCellValueForAngular__update' + this.computeHash([run]), () => this.getIdCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getIdCellValueForAngular__update' + this.computeHash([run]), () => this.getIdCellValueForAngular__update(run))
        )).then(__v => this.getIdCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getIdCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getIdCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getStatusCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getStatusText(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getStatusCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getStatusCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getStatusCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getStatusCellValueForAngular__update(run);
        }
        return this.getStatusCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getStatusCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getStatusCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getStatusCellValueForAngular__update' + this.computeHash([run]), () => this.getStatusCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getStatusCellValueForAngular__update' + this.computeHash([run]), () => this.getStatusCellValueForAngular__update(run))
        )).then(__v => this.getStatusCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getStatusCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getStatusCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getName(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getNameCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getName(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getNameCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getNameCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getNameCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getNameCellValueForAngular__update(run);
        }
        return this.getNameCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getNameCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getNameCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getNameCellValueForAngular__update' + this.computeHash([run]), () => this.getNameCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getNameCellValueForAngular__update' + this.computeHash([run]), () => this.getNameCellValueForAngular__update(run))
        )).then(__v => this.getNameCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getNameCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getNameCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getDurationCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getDurationText(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getDurationCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDurationCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getDurationCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getDurationCellValueForAngular__update(run);
        }
        return this.getDurationCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getDurationCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getDurationCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getDurationCellValueForAngular__update' + this.computeHash([run]), () => this.getDurationCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getDurationCellValueForAngular__update' + this.computeHash([run]), () => this.getDurationCellValueForAngular__update(run))
        )).then(__v => this.getDurationCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDurationCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getDurationCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getMachineCountText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getMachinesCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getMachineCountText(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getMachinesCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getMachinesCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getMachinesCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getMachinesCellValueForAngular__update(run);
        }
        return this.getMachinesCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getMachinesCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getMachinesCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getMachinesCellValueForAngular__update' + this.computeHash([run]), () => this.getMachinesCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getMachinesCellValueForAngular__update' + this.computeHash([run]), () => this.getMachinesCellValueForAngular__update(run))
        )).then(__v => this.getMachinesCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getMachinesCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getMachinesCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getConsumptionCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getConsumptionText(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getConsumptionCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getConsumptionCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getConsumptionCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getConsumptionCellValueForAngular__update(run);
        }
        return this.getConsumptionCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getConsumptionCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getConsumptionCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getConsumptionCellValueForAngular__update' + this.computeHash([run]), () => this.getConsumptionCellValueForAngular__update(run))
        )).then(__v => this.getConsumptionCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getConsumptionCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getConsumptionCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public getModeText(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(val_$_$0);
        return null;
    }

    public getModeCellValue(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = this.getModeText(run, __regObsToDomainObj, __regObsToStateVar);
        return val_$;
    }

    private getModeCellValueForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getModeCellValueForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeCellValueForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getModeCellValueForAngular__CachedResult.set([run.getGemId()], null);
            this.getModeCellValueForAngular__update(run);
        }
        return this.getModeCellValueForAngular__CachedResult.get([run.getGemId()]);
    }

    public getModeCellValueForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getModeCellValueForAngular(run,
            this.createDomainObserverRegisterFunction('getModeCellValueForAngular__update' + this.computeHash([run]), () => this.getModeCellValueForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getModeCellValueForAngular__update' + this.computeHash([run]), () => this.getModeCellValueForAngular__update(run))
        )).then(__v => this.getModeCellValueForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getModeCellValueForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getModeCellValue(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public openDetails(val_$_$0: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        __regObsToDomainObj(val_$_$0);
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getDetailsButtonLabel(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "Details";
        return val_$;
    }

    private getDetailsButtonLabelForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getDetailsButtonLabelForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDetailsButtonLabelForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getDetailsButtonLabelForAngular__CachedResult.set([run.getGemId()], null);
            this.getDetailsButtonLabelForAngular__update(run);
        }
        return this.getDetailsButtonLabelForAngular__CachedResult.get([run.getGemId()]);
    }

    public getDetailsButtonLabelForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getDetailsButtonLabelForAngular(run,
            this.createDomainObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([run]), () => this.getDetailsButtonLabelForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getDetailsButtonLabelForAngular__update' + this.computeHash([run]), () => this.getDetailsButtonLabelForAngular__update(run))
        )).then(__v => this.getDetailsButtonLabelForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getDetailsButtonLabelForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getDetailsButtonLabel(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public detailsButtonLeftClick(event_$: void, run: Simulation) {
        if (this.openDetails(run) != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.openDetails(run));
        }
    }

    public getRunRowHeight(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunRowHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunRowHeightForAngular__ChangeDetection(run: Simulation): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunRowHeightForAngular__CachedResult.get([run.getGemId()]) === undefined) {
            this.getRunRowHeightForAngular__CachedResult.set([run.getGemId()], null);
            this.getRunRowHeightForAngular__update(run);
        }
        return this.getRunRowHeightForAngular__CachedResult.get([run.getGemId()]);
    }

    public getRunRowHeightForAngular__update(run: Simulation): void {
        
        Promise.resolve(this.getRunRowHeightForAngular(run,
            this.createDomainObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([run]), () => this.getRunRowHeightForAngular__update(run)),
            this.createStateVarObserverRegisterFunction('getRunRowHeightForAngular__update' + this.computeHash([run]), () => this.getRunRowHeightForAngular__update(run))
        )).then(__v => this.getRunRowHeightForAngular__CachedResult.set([run.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunRowHeightForAngular(run: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunRowHeight(run, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getShownRuns((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getStatusFilter(__regObsToDomainObj, __regObsToStateVar), "_statusFilter"), __regObsToStateVar(this.getSortBy(__regObsToDomainObj, __regObsToStateVar), "_sortBy"), __regObsToStateVar(this.getSortDirection(__regObsToDomainObj, __regObsToStateVar), "_sortDirection"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt3IterableForAngular__CachedResult: Array<Simulation> = undefined;
    public getIt3IterableForAngular__ChangeDetection(): Array<Simulation> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt3Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunListHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunListHeightForAngular__CachedResult: string = undefined;
    public getRunListHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunListHeightForAngular__CachedResult === undefined) {
            this.getRunListHeightForAngular__CachedResult = null;
            this.getRunListHeightForAngular__update();
        }
        return this.getRunListHeightForAngular__CachedResult;
    }

    public getRunListHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunListHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunListHeightForAngular__update' + this.computeHash([]), () => this.getRunListHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunListHeightForAngular__update' + this.computeHash([]), () => this.getRunListHeightForAngular__update())
        )).then(__v => this.getRunListHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunListHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunListHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSelectedRuns(val_$_$0: Array<Simulation>, val_$_$1: number, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public closeDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: void) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRunDetails5Run(selected: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(selected);
        if (false){
            return null;
        }
        const val_$: Simulation = selected;
        return val_$;
    }

    private getRunDetails5RunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getRunDetails5RunForAngular__ChangeDetection(selected: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDetails5RunForAngular__CachedResult.get([selected.getGemId()]) === undefined) {
            this.getRunDetails5RunForAngular__CachedResult.set([selected.getGemId()], null);
            this.getRunDetails5RunForAngular__update(selected);
        }
        return this.getRunDetails5RunForAngular__CachedResult.get([selected.getGemId()]);
    }

    public getRunDetails5RunForAngular__update(selected: Simulation): void {
        
        Promise.resolve(this.getRunDetails5RunForAngular(selected,
            this.createDomainObserverRegisterFunction('getRunDetails5RunForAngular__update' + this.computeHash([selected]), () => this.getRunDetails5RunForAngular__update(selected)),
            this.createStateVarObserverRegisterFunction('getRunDetails5RunForAngular__update' + this.computeHash([selected]), () => this.getRunDetails5RunForAngular__update(selected))
        )).then(__v => this.getRunDetails5RunForAngular__CachedResult.set([selected.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getRunDetails5RunForAngular(selected: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(selected);
        return __regObsToDomainObj(this.getRunDetails5Run(selected, __regObsToDomainObj, __regObsToStateVar));
    }

    public runDetails5Closed(event_$: void, selected: Simulation) {
        if (this.closeDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.closeDetails());
        }
    }

    public async getIt4Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.getSelectedRuns((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt4IterableForAngular__CachedResult: Array<Simulation> = undefined;
    public getIt4IterableForAngular__ChangeDetection(): Array<Simulation> {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt4Iterable(__regObsToDomainObj, __regObsToStateVar)))));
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
        const val_$: string = "Simulation overview";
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

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getShownRuns((await GemListUtil.toArraySync((await this.getSimulations()))), this.getStatusFilter(), this.getSortBy(), this.getSortDirection())));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                }
            }
        }
    }

    async initIt4Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.getSelectedRuns((await GemListUtil.toArraySync((await this.getSimulations()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let selected = array[index];
                {
                }
            }
        }
    }

    async initImportMessage() {
        if (!this._importMessageSetExternally){
            this.setImportMessage("");
        }
        await this.initIt3Iterable();
        await this.initIt4Iterable();
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
        }
        await this.initImportMessage();
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initSelectedId();
    }

    async initSortDirection() {
        if (!this._sortDirectionSetExternally){
            this.setSortDirection("descending");
        }
        await this.initDetailsOpen();
    }

    async initSortBy() {
        if (!this._sortBySetExternally){
            this.setSortBy("startTime");
        }
        await this.initSortDirection();
    }

    async initStatusFilter() {
        if (!this._statusFilterSetExternally){
            this.setStatusFilter("all");
        }
        await this.initSortBy();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initStatusFilter();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await DtpsManager.addObserver(this);
        await CommandManager.executeCommand<any>(new Simulation_subscribeManagerEvents());
        await this.initSimulations();
    }

    public async destroy() {
        await DtpsManager.removeObserver(this);
    }

    public async notifySimulationDeleted(gemId_$: number) {
        this.notifySimulationsObservers();
    }

    public async notifySimulationAdded(val_$: Simulation) {
        this.notifySimulationsObservers();
    }
}
SimulationOverviewTOP["__class"] = "gui.simulation.SimulationOverviewTOP";
SimulationOverviewTOP["__interfaces"] = ["dtps.DtpsObserver"];




