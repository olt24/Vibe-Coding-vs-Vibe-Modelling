/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { DtpsManager } from 'dtps/DtpsManager';
import { Simulation } from 'dtps/Simulation';
import { SimulationState } from 'dtps/SimulationState';
import { StringHelper } from '@umlp/commonj2ts';
import { Option } from '@umlp/input';
import { Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ComponentObserverManager } from '@umlp/commonj2ts';
import ManyKeysMap from 'many-keys-map';import { GemIdentifiable } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

@Directive()
export abstract class RunListTOP {
    private static nextId: number = 0;
    protected uniqueIdentifier:number = RunListTOP.nextId++;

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
            let hash: number = RunListTOP.nextHash++;
            this.hashes.set(key, hash);
            return hash;
        }
    }

    protected createDomainObserverRegisterFunction<T extends GemIdentifiable>(updateName: string, update: (() => void)):
        (obj: T) => T {
        return (obj: T) => {
            if (obj != undefined && obj != null) {
                return ComponentObserverManager.addDomainObjectObserver(obj, update.bind(this), updateName, "gui.simulation.RunList" + this.uniqueIdentifier);
            } else {
                return null;
            }
        }
    }

    protected createStateVarObserverRegisterFunction<T>(updateName: string, update: (() => void)):
        (obj: T, variableName: string) => T {
        return (obj: T, variableName: string) => {
            return ComponentObserverManager.addStateVariableObserver(obj, variableName, update.bind(this), updateName, "gui.simulation.RunList" + this.uniqueIdentifier);
        }
    }


    protected _router: Router;

    /*private*/ _simulations: Array<Simulation>;

    _simulationsSetExternally: boolean;

    /*private*/ _statusFilter: string;

    _statusFilterSetExternally: boolean;

    /*private*/ _sortKey: string;

    _sortKeySetExternally: boolean;

    /*private*/ _direction: string;

    _directionSetExternally: boolean;

    /*private*/ _selectedId: string;

    _selectedIdSetExternally: boolean;

    /*private*/ _detailsOpen: boolean;

    _detailsOpenSetExternally: boolean;

    public constructor() {
        if (this._simulations === undefined) { this._simulations = null; }
        this._simulationsSetExternally = false;
        if (this._statusFilter === undefined) { this._statusFilter = null; }
        this._statusFilterSetExternally = false;
        if (this._sortKey === undefined) { this._sortKey = null; }
        this._sortKeySetExternally = false;
        if (this._direction === undefined) { this._direction = null; }
        this._directionSetExternally = false;
        if (this._selectedId === undefined) { this._selectedId = null; }
        this._selectedIdSetExternally = false;
        if (this._detailsOpen === undefined) { this._detailsOpen = null; }
        this._detailsOpenSetExternally = false;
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
        
        ComponentObserverManager.callStateVariableObserver("_simulations", "gui.simulation.RunList" + this.uniqueIdentifier);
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
        
        ComponentObserverManager.callStateVariableObserver("_statusFilter", "gui.simulation.RunList" + this.uniqueIdentifier);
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

    public getSortKey(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._sortKey;
    }

    private getSortKeyForAngular__CachedResult: string = undefined;
    public getSortKeyForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortKeyForAngular__CachedResult === undefined) {
            this.getSortKeyForAngular__CachedResult = null;
            this.getSortKeyForAngular__update();
        }
        return this.getSortKeyForAngular__CachedResult;
    }

    public getSortKeyForAngular__update(): void {
        
        Promise.resolve(this.getSortKeyForAngular(
            this.createDomainObserverRegisterFunction('getSortKeyForAngular__update' + this.computeHash([]), () => this.getSortKeyForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortKeyForAngular__update' + this.computeHash([]), () => this.getSortKeyForAngular__update())
        )).then(__v => this.getSortKeyForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortKeyForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSortKey(__regObsToDomainObj, __regObsToStateVar), "_sortKey");
    }

    public notifySortKeyObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_sortKey", "gui.simulation.RunList" + this.uniqueIdentifier);
        this.getSortKeyForAngular__update();
    }

    public setSortKey(val: string) {
        this._sortKeySetExternally = true;
        this._sortKey = val;
        this.notifySortKeyObservers();
    }

    setSortKeyInternal(val: string) {
        this._sortKey = val;
    }

    public getDirection(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._direction;
    }

    private getDirectionForAngular__CachedResult: string = undefined;
    public getDirectionForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionForAngular__CachedResult === undefined) {
            this.getDirectionForAngular__CachedResult = null;
            this.getDirectionForAngular__update();
        }
        return this.getDirectionForAngular__CachedResult;
    }

    public getDirectionForAngular__update(): void {
        
        Promise.resolve(this.getDirectionForAngular(
            this.createDomainObserverRegisterFunction('getDirectionForAngular__update' + this.computeHash([]), () => this.getDirectionForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionForAngular__update' + this.computeHash([]), () => this.getDirectionForAngular__update())
        )).then(__v => this.getDirectionForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getDirection(__regObsToDomainObj, __regObsToStateVar), "_direction");
    }

    public notifyDirectionObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_direction", "gui.simulation.RunList" + this.uniqueIdentifier);
        this.getDirectionForAngular__update();
    }

    public setDirection(val: string) {
        this._directionSetExternally = true;
        this._direction = val;
        this.notifyDirectionObservers();
    }

    setDirectionInternal(val: string) {
        this._direction = val;
    }

    public getSelectedId(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this._selectedId;
    }

    private getSelectedIdForAngular__CachedResult: string = undefined;
    public getSelectedIdForAngular__ChangeDetection(): string {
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
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId");
    }

    public notifySelectedIdObservers() {
        
        ComponentObserverManager.callStateVariableObserver("_selectedId", "gui.simulation.RunList" + this.uniqueIdentifier);
        this.getSelectedIdForAngular__update();
    }

    public setSelectedId(val: string) {
        this._selectedIdSetExternally = true;
        this._selectedId = val;
        this.notifySelectedIdObservers();
    }

    setSelectedIdInternal(val: string) {
        this._selectedId = val;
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
        
        ComponentObserverManager.callStateVariableObserver("_detailsOpen", "gui.simulation.RunList" + this.uniqueIdentifier);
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

    public async filterOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getFilterInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getFilterInputWidthForAngular__CachedResult: string = undefined;
    public getFilterInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterInputWidthForAngular__CachedResult === undefined) {
            this.getFilterInputWidthForAngular__CachedResult = null;
            this.getFilterInputWidthForAngular__update();
        }
        return this.getFilterInputWidthForAngular__CachedResult;
    }

    public getFilterInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getFilterInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getFilterInputWidthForAngular__update' + this.computeHash([]), () => this.getFilterInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterInputWidthForAngular__update' + this.computeHash([]), () => this.getFilterInputWidthForAngular__update())
        )).then(__v => this.getFilterInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getFilterInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Status";
        return val_$;
    }

    private getFilterInputLabelTextForAngular__CachedResult: string = undefined;
    public getFilterInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterInputLabelTextForAngular__CachedResult === undefined) {
            this.getFilterInputLabelTextForAngular__CachedResult = null;
            this.getFilterInputLabelTextForAngular__update();
        }
        return this.getFilterInputLabelTextForAngular__CachedResult;
    }

    public getFilterInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getFilterInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getFilterInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFilterInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterInputLabelTextForAngular__update' + this.computeHash([]), () => this.getFilterInputLabelTextForAngular__update())
        )).then(__v => this.getFilterInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getFilterInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.filterOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getFilterInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getFilterInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterInputOptionsForAngular__CachedResult === undefined) {
            this.getFilterInputOptionsForAngular__CachedResult = null;
            this.getFilterInputOptionsForAngular__update();
        }
        return this.getFilterInputOptionsForAngular__CachedResult;
    }

    public getFilterInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getFilterInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getFilterInputOptionsForAngular__update' + this.computeHash([]), () => this.getFilterInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterInputOptionsForAngular__update' + this.computeHash([]), () => this.getFilterInputOptionsForAngular__update())
        )).then(__v => this.getFilterInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getFilterInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getFilterInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getFilterInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getStatusFilter(__regObsToDomainObj, __regObsToStateVar), "_statusFilter");
        return val_$;
    }

    private getFilterInputEntryForAngular__CachedResult: string = undefined;
    public getFilterInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getFilterInputEntryForAngular__CachedResult === undefined) {
            this.getFilterInputEntryForAngular__CachedResult = null;
            this.getFilterInputEntryForAngular__update();
        }
        return this.getFilterInputEntryForAngular__CachedResult;
    }

    public getFilterInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getFilterInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getFilterInputEntryForAngular__update' + this.computeHash([]), () => this.getFilterInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getFilterInputEntryForAngular__update' + this.computeHash([]), () => this.getFilterInputEntryForAngular__update())
        )).then(__v => this.getFilterInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getFilterInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getFilterInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertFilterInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setFilterInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertFilterInputEntry(conv_val_$);
        this.setStatusFilter(val_$);
    }

    public async sortOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getSortInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getSortInputWidthForAngular__CachedResult: string = undefined;
    public getSortInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortInputWidthForAngular__CachedResult === undefined) {
            this.getSortInputWidthForAngular__CachedResult = null;
            this.getSortInputWidthForAngular__update();
        }
        return this.getSortInputWidthForAngular__CachedResult;
    }

    public getSortInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getSortInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getSortInputWidthForAngular__update' + this.computeHash([]), () => this.getSortInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortInputWidthForAngular__update' + this.computeHash([]), () => this.getSortInputWidthForAngular__update())
        )).then(__v => this.getSortInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getSortInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Sort by";
        return val_$;
    }

    private getSortInputLabelTextForAngular__CachedResult: string = undefined;
    public getSortInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortInputLabelTextForAngular__CachedResult === undefined) {
            this.getSortInputLabelTextForAngular__CachedResult = null;
            this.getSortInputLabelTextForAngular__update();
        }
        return this.getSortInputLabelTextForAngular__CachedResult;
    }

    public getSortInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getSortInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getSortInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortInputLabelTextForAngular__update' + this.computeHash([]), () => this.getSortInputLabelTextForAngular__update())
        )).then(__v => this.getSortInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getSortInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.sortOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getSortInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getSortInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortInputOptionsForAngular__CachedResult === undefined) {
            this.getSortInputOptionsForAngular__CachedResult = null;
            this.getSortInputOptionsForAngular__update();
        }
        return this.getSortInputOptionsForAngular__CachedResult;
    }

    public getSortInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getSortInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getSortInputOptionsForAngular__update' + this.computeHash([]), () => this.getSortInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortInputOptionsForAngular__update' + this.computeHash([]), () => this.getSortInputOptionsForAngular__update())
        )).then(__v => this.getSortInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getSortInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getSortInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getSortInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getSortKey(__regObsToDomainObj, __regObsToStateVar), "_sortKey");
        return val_$;
    }

    private getSortInputEntryForAngular__CachedResult: string = undefined;
    public getSortInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getSortInputEntryForAngular__CachedResult === undefined) {
            this.getSortInputEntryForAngular__CachedResult = null;
            this.getSortInputEntryForAngular__update();
        }
        return this.getSortInputEntryForAngular__CachedResult;
    }

    public getSortInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getSortInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getSortInputEntryForAngular__update' + this.computeHash([]), () => this.getSortInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getSortInputEntryForAngular__update' + this.computeHash([]), () => this.getSortInputEntryForAngular__update())
        )).then(__v => this.getSortInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getSortInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getSortInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertSortInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setSortInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertSortInputEntry(conv_val_$);
        this.setSortKey(val_$);
    }

    public async directionOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return null;
    }

    public getDirectionInputWidth(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "11rem";
        return val_$;
    }

    private getDirectionInputWidthForAngular__CachedResult: string = undefined;
    public getDirectionInputWidthForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionInputWidthForAngular__CachedResult === undefined) {
            this.getDirectionInputWidthForAngular__CachedResult = null;
            this.getDirectionInputWidthForAngular__update();
        }
        return this.getDirectionInputWidthForAngular__CachedResult;
    }

    public getDirectionInputWidthForAngular__update(): void {
        
        Promise.resolve(this.getDirectionInputWidthForAngular(
            this.createDomainObserverRegisterFunction('getDirectionInputWidthForAngular__update' + this.computeHash([]), () => this.getDirectionInputWidthForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionInputWidthForAngular__update' + this.computeHash([]), () => this.getDirectionInputWidthForAngular__update())
        )).then(__v => this.getDirectionInputWidthForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionInputWidthForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionInputWidth(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDirectionInputLabelText(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Direction";
        return val_$;
    }

    private getDirectionInputLabelTextForAngular__CachedResult: string = undefined;
    public getDirectionInputLabelTextForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionInputLabelTextForAngular__CachedResult === undefined) {
            this.getDirectionInputLabelTextForAngular__CachedResult = null;
            this.getDirectionInputLabelTextForAngular__update();
        }
        return this.getDirectionInputLabelTextForAngular__CachedResult;
    }

    public getDirectionInputLabelTextForAngular__update(): void {
        
        Promise.resolve(this.getDirectionInputLabelTextForAngular(
            this.createDomainObserverRegisterFunction('getDirectionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDirectionInputLabelTextForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionInputLabelTextForAngular__update' + this.computeHash([]), () => this.getDirectionInputLabelTextForAngular__update())
        )).then(__v => this.getDirectionInputLabelTextForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionInputLabelTextForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionInputLabelText(__regObsToDomainObj, __regObsToStateVar);
    }

    public async getDirectionInputOptions(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        if (false){
            return null;
        }
        const val_$: Array<Option> = (await GemListUtil.toArraySync(await this.directionOptions(__regObsToDomainObj, __regObsToStateVar)));
        return val_$;
    }

    private getDirectionInputOptionsForAngular__CachedResult: Array<Option> = undefined;
    public getDirectionInputOptionsForAngular__ChangeDetection(): Array<Option> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionInputOptionsForAngular__CachedResult === undefined) {
            this.getDirectionInputOptionsForAngular__CachedResult = null;
            this.getDirectionInputOptionsForAngular__update();
        }
        return this.getDirectionInputOptionsForAngular__CachedResult;
    }

    public getDirectionInputOptionsForAngular__update(): void {
        
        Promise.resolve(this.getDirectionInputOptionsForAngular(
            this.createDomainObserverRegisterFunction('getDirectionInputOptionsForAngular__update' + this.computeHash([]), () => this.getDirectionInputOptionsForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionInputOptionsForAngular__update' + this.computeHash([]), () => this.getDirectionInputOptionsForAngular__update())
        )).then(__v => this.getDirectionInputOptionsForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getDirectionInputOptionsForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Option>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getDirectionInputOptions(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getDirectionInputEntry(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = __regObsToStateVar(this.getDirection(__regObsToDomainObj, __regObsToStateVar), "_direction");
        return val_$;
    }

    private getDirectionInputEntryForAngular__CachedResult: string = undefined;
    public getDirectionInputEntryForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDirectionInputEntryForAngular__CachedResult === undefined) {
            this.getDirectionInputEntryForAngular__CachedResult = null;
            this.getDirectionInputEntryForAngular__update();
        }
        return this.getDirectionInputEntryForAngular__CachedResult;
    }

    public getDirectionInputEntryForAngular__update(): void {
        
        Promise.resolve(this.getDirectionInputEntryForAngular(
            this.createDomainObserverRegisterFunction('getDirectionInputEntryForAngular__update' + this.computeHash([]), () => this.getDirectionInputEntryForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDirectionInputEntryForAngular__update' + this.computeHash([]), () => this.getDirectionInputEntryForAngular__update())
        )).then(__v => this.getDirectionInputEntryForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDirectionInputEntryForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDirectionInputEntry(__regObsToDomainObj, __regObsToStateVar);
    }

    public convertDirectionInputEntry(conv_val_$: string): string {
        return conv_val_$;
    }

    public setDirectionInputEntry(conv_val_$: string) {
        if (false){
            return;
        }
        const val_$: string = this.convertDirectionInputEntry(conv_val_$);
        this.setDirection(val_$);
    }

    public getControlRowColGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "16px";
        return val_$;
    }

    private getControlRowColGapForAngular__CachedResult: string = undefined;
    public getControlRowColGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getControlRowColGapForAngular__CachedResult === undefined) {
            this.getControlRowColGapForAngular__CachedResult = null;
            this.getControlRowColGapForAngular__update();
        }
        return this.getControlRowColGapForAngular__CachedResult;
    }

    public getControlRowColGapForAngular__update(): void {
        
        Promise.resolve(this.getControlRowColGapForAngular(
            this.createDomainObserverRegisterFunction('getControlRowColGapForAngular__update' + this.computeHash([]), () => this.getControlRowColGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getControlRowColGapForAngular__update' + this.computeHash([]), () => this.getControlRowColGapForAngular__update())
        )).then(__v => this.getControlRowColGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getControlRowColGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getControlRowColGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getControlRowRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "8px";
        return val_$;
    }

    private getControlRowRowGapForAngular__CachedResult: string = undefined;
    public getControlRowRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getControlRowRowGapForAngular__CachedResult === undefined) {
            this.getControlRowRowGapForAngular__CachedResult = null;
            this.getControlRowRowGapForAngular__update();
        }
        return this.getControlRowRowGapForAngular__CachedResult;
    }

    public getControlRowRowGapForAngular__update(): void {
        
        Promise.resolve(this.getControlRowRowGapForAngular(
            this.createDomainObserverRegisterFunction('getControlRowRowGapForAngular__update' + this.computeHash([]), () => this.getControlRowRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getControlRowRowGapForAngular__update' + this.computeHash([]), () => this.getControlRowRowGapForAngular__update())
        )).then(__v => this.getControlRowRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getControlRowRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getControlRowRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getControlRowWrap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "wrap";
        return val_$;
    }

    private getControlRowWrapForAngular__CachedResult: string = undefined;
    public getControlRowWrapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getControlRowWrapForAngular__CachedResult === undefined) {
            this.getControlRowWrapForAngular__CachedResult = null;
            this.getControlRowWrapForAngular__update();
        }
        return this.getControlRowWrapForAngular__CachedResult;
    }

    public getControlRowWrapForAngular__update(): void {
        
        Promise.resolve(this.getControlRowWrapForAngular(
            this.createDomainObserverRegisterFunction('getControlRowWrapForAngular__update' + this.computeHash([]), () => this.getControlRowWrapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getControlRowWrapForAngular__update' + this.computeHash([]), () => this.getControlRowWrapForAngular__update())
        )).then(__v => this.getControlRowWrapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getControlRowWrapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getControlRowWrap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getControlRowHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getControlRowHeightForAngular__CachedResult: string = undefined;
    public getControlRowHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getControlRowHeightForAngular__CachedResult === undefined) {
            this.getControlRowHeightForAngular__CachedResult = null;
            this.getControlRowHeightForAngular__update();
        }
        return this.getControlRowHeightForAngular__CachedResult;
    }

    public getControlRowHeightForAngular__update(): void {
        
        Promise.resolve(this.getControlRowHeightForAngular(
            this.createDomainObserverRegisterFunction('getControlRowHeightForAngular__update' + this.computeHash([]), () => this.getControlRowHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getControlRowHeightForAngular__update' + this.computeHash([]), () => this.getControlRowHeightForAngular__update())
        )).then(__v => this.getControlRowHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getControlRowHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getControlRowHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public getIdHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "ID";
        return val_$;
    }

    private getIdHeaderValueForAngular__CachedResult: string = undefined;
    public getIdHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIdHeaderValueForAngular__CachedResult === undefined) {
            this.getIdHeaderValueForAngular__CachedResult = null;
            this.getIdHeaderValueForAngular__update();
        }
        return this.getIdHeaderValueForAngular__CachedResult;
    }

    public getIdHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getIdHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getIdHeaderValueForAngular__update' + this.computeHash([]), () => this.getIdHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIdHeaderValueForAngular__update' + this.computeHash([]), () => this.getIdHeaderValueForAngular__update())
        )).then(__v => this.getIdHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getIdHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getIdHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getStatusHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Status";
        return val_$;
    }

    private getStatusHeaderValueForAngular__CachedResult: string = undefined;
    public getStatusHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getStatusHeaderValueForAngular__CachedResult === undefined) {
            this.getStatusHeaderValueForAngular__CachedResult = null;
            this.getStatusHeaderValueForAngular__update();
        }
        return this.getStatusHeaderValueForAngular__CachedResult;
    }

    public getStatusHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getStatusHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getStatusHeaderValueForAngular__update' + this.computeHash([]), () => this.getStatusHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getStatusHeaderValueForAngular__update' + this.computeHash([]), () => this.getStatusHeaderValueForAngular__update())
        )).then(__v => this.getStatusHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getStatusHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getStatusHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getNameHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Name";
        return val_$;
    }

    private getNameHeaderValueForAngular__CachedResult: string = undefined;
    public getNameHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getNameHeaderValueForAngular__CachedResult === undefined) {
            this.getNameHeaderValueForAngular__CachedResult = null;
            this.getNameHeaderValueForAngular__update();
        }
        return this.getNameHeaderValueForAngular__CachedResult;
    }

    public getNameHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getNameHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getNameHeaderValueForAngular__update' + this.computeHash([]), () => this.getNameHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getNameHeaderValueForAngular__update' + this.computeHash([]), () => this.getNameHeaderValueForAngular__update())
        )).then(__v => this.getNameHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getNameHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getNameHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getDurationHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Duration (s)";
        return val_$;
    }

    private getDurationHeaderValueForAngular__CachedResult: string = undefined;
    public getDurationHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getDurationHeaderValueForAngular__CachedResult === undefined) {
            this.getDurationHeaderValueForAngular__CachedResult = null;
            this.getDurationHeaderValueForAngular__update();
        }
        return this.getDurationHeaderValueForAngular__CachedResult;
    }

    public getDurationHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getDurationHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getDurationHeaderValueForAngular__update' + this.computeHash([]), () => this.getDurationHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getDurationHeaderValueForAngular__update' + this.computeHash([]), () => this.getDurationHeaderValueForAngular__update())
        )).then(__v => this.getDurationHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getDurationHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getDurationHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getMachinesHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Machines";
        return val_$;
    }

    private getMachinesHeaderValueForAngular__CachedResult: string = undefined;
    public getMachinesHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getMachinesHeaderValueForAngular__CachedResult === undefined) {
            this.getMachinesHeaderValueForAngular__CachedResult = null;
            this.getMachinesHeaderValueForAngular__update();
        }
        return this.getMachinesHeaderValueForAngular__CachedResult;
    }

    public getMachinesHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getMachinesHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getMachinesHeaderValueForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getMachinesHeaderValueForAngular__update' + this.computeHash([]), () => this.getMachinesHeaderValueForAngular__update())
        )).then(__v => this.getMachinesHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getMachinesHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getMachinesHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getConsumptionHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Consumption (Wh)";
        return val_$;
    }

    private getConsumptionHeaderValueForAngular__CachedResult: string = undefined;
    public getConsumptionHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getConsumptionHeaderValueForAngular__CachedResult === undefined) {
            this.getConsumptionHeaderValueForAngular__CachedResult = null;
            this.getConsumptionHeaderValueForAngular__update();
        }
        return this.getConsumptionHeaderValueForAngular__CachedResult;
    }

    public getConsumptionHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getConsumptionHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getConsumptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getConsumptionHeaderValueForAngular__update' + this.computeHash([]), () => this.getConsumptionHeaderValueForAngular__update())
        )).then(__v => this.getConsumptionHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getConsumptionHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getConsumptionHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getModeHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "Mode";
        return val_$;
    }

    private getModeHeaderValueForAngular__CachedResult: string = undefined;
    public getModeHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getModeHeaderValueForAngular__CachedResult === undefined) {
            this.getModeHeaderValueForAngular__CachedResult = null;
            this.getModeHeaderValueForAngular__update();
        }
        return this.getModeHeaderValueForAngular__CachedResult;
    }

    public getModeHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getModeHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getModeHeaderValueForAngular__update' + this.computeHash([]), () => this.getModeHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getModeHeaderValueForAngular__update' + this.computeHash([]), () => this.getModeHeaderValueForAngular__update())
        )).then(__v => this.getModeHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getModeHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getModeHeaderValue(__regObsToDomainObj, __regObsToStateVar);
    }

    public getActionHeaderValue(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "";
        return val_$;
    }

    private getActionHeaderValueForAngular__CachedResult: string = undefined;
    public getActionHeaderValueForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getActionHeaderValueForAngular__CachedResult === undefined) {
            this.getActionHeaderValueForAngular__CachedResult = null;
            this.getActionHeaderValueForAngular__update();
        }
        return this.getActionHeaderValueForAngular__CachedResult;
    }

    public getActionHeaderValueForAngular__update(): void {
        
        Promise.resolve(this.getActionHeaderValueForAngular(
            this.createDomainObserverRegisterFunction('getActionHeaderValueForAngular__update' + this.computeHash([]), () => this.getActionHeaderValueForAngular__update()),
            this.createStateVarObserverRegisterFunction('getActionHeaderValueForAngular__update' + this.computeHash([]), () => this.getActionHeaderValueForAngular__update())
        )).then(__v => this.getActionHeaderValueForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getActionHeaderValueForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getActionHeaderValue(__regObsToDomainObj, __regObsToStateVar);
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

    public async groups(val_$_$0: string, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return null;
    }

    public async ordered(val_$_$0: Array<Simulation>, val_$_$1: string, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public isShown(val_$_$0: SimulationState, val_$_$1: string, val_$_$2: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        return null;
    }

    public showDetails(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): (p1: Simulation) => void {
        return <any>(((funcInst: any) => { if (funcInst == null || typeof funcInst == 'function') { return funcInst } return (arg0) =>  (funcInst['accept'] ? funcInst['accept'] : funcInst) .call(funcInst, arg0)})(null));
    }

    public getRowRun(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: Simulation = run;
        return val_$;
    }

    private getRowRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getRowRunForAngular__ChangeDetection(run: Simulation, group: string): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRowRunForAngular__CachedResult.get([run.getGemId(), group]) === undefined) {
            this.getRowRunForAngular__CachedResult.set([run.getGemId(), group], null);
            this.getRowRunForAngular__update(run, group);
        }
        return this.getRowRunForAngular__CachedResult.get([run.getGemId(), group]);
    }

    public getRowRunForAngular__update(run: Simulation, group: string): void {
        
        Promise.resolve(this.getRowRunForAngular(run, group,
            this.createDomainObserverRegisterFunction('getRowRunForAngular__update' + this.computeHash([run, group]), () => this.getRowRunForAngular__update(run, group)),
            this.createStateVarObserverRegisterFunction('getRowRunForAngular__update' + this.computeHash([run, group]), () => this.getRowRunForAngular__update(run, group))
        )).then(__v => this.getRowRunForAngular__CachedResult.set([run.getGemId(), group], __v === undefined ? null : __v));
    }

    /*private*/ getRowRunForAngular(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(run);
        return __regObsToDomainObj(this.getRowRun(run, group, __regObsToDomainObj, __regObsToStateVar));
    }

    public rowPicked(event_$: Simulation, run: Simulation, group: string) {
        if (this.showDetails() != null){
            (target => (typeof target === 'function') ? target(event_$) : (<any>target).accept(event_$))(this.showDetails());
        }
    }

    public getGuard2Condition(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        if (false || run == null){
            return null;
        }
        return this.isShown(run.getState(), __regObsToStateVar(this.getStatusFilter(__regObsToDomainObj, __regObsToStateVar), "_statusFilter"), group, __regObsToDomainObj, __regObsToStateVar);
    }

    private getGuard2ConditionForAngular__CachedResult: ManyKeysMap<any, boolean> = new ManyKeysMap()
    public getGuard2ConditionForAngular__ChangeDetection(run: Simulation, group: string): boolean {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGuard2ConditionForAngular__CachedResult.get([run.getGemId(), group]) === undefined) {
            this.getGuard2ConditionForAngular__CachedResult.set([run.getGemId(), group], null);
            this.getGuard2ConditionForAngular__update(run, group);
        }
        return this.getGuard2ConditionForAngular__CachedResult.get([run.getGemId(), group]);
    }

    public getGuard2ConditionForAngular__update(run: Simulation, group: string): void {
        
        Promise.resolve(this.getGuard2ConditionForAngular(run, group,
            this.createDomainObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([run, group]), () => this.getGuard2ConditionForAngular__update(run, group)),
            this.createStateVarObserverRegisterFunction('getGuard2ConditionForAngular__update' + this.computeHash([run, group]), () => this.getGuard2ConditionForAngular__update(run, group))
        )).then(__v => this.getGuard2ConditionForAngular__CachedResult.set([run.getGemId(), group], __v === undefined ? null : __v));
    }

    /*private*/ getGuard2ConditionForAngular(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): boolean {
        __regObsToDomainObj(run);
        return this.getGuard2Condition(run, group, __regObsToDomainObj, __regObsToStateVar);
    }

    public getRunPlaceHeight(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunPlaceHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getRunPlaceHeightForAngular__ChangeDetection(run: Simulation, group: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunPlaceHeightForAngular__CachedResult.get([run.getGemId(), group]) === undefined) {
            this.getRunPlaceHeightForAngular__CachedResult.set([run.getGemId(), group], null);
            this.getRunPlaceHeightForAngular__update(run, group);
        }
        return this.getRunPlaceHeightForAngular__CachedResult.get([run.getGemId(), group]);
    }

    public getRunPlaceHeightForAngular__update(run: Simulation, group: string): void {
        
        Promise.resolve(this.getRunPlaceHeightForAngular(run, group,
            this.createDomainObserverRegisterFunction('getRunPlaceHeightForAngular__update' + this.computeHash([run, group]), () => this.getRunPlaceHeightForAngular__update(run, group)),
            this.createStateVarObserverRegisterFunction('getRunPlaceHeightForAngular__update' + this.computeHash([run, group]), () => this.getRunPlaceHeightForAngular__update(run, group))
        )).then(__v => this.getRunPlaceHeightForAngular__CachedResult.set([run.getGemId(), group], __v === undefined ? null : __v));
    }

    /*private*/ getRunPlaceHeightForAngular(run: Simulation, group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        __regObsToDomainObj(run);
        return this.getRunPlaceHeight(run, group, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt1Iterable(group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.ordered((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getSortKey(__regObsToDomainObj, __regObsToStateVar), "_sortKey"), __regObsToStateVar(this.getDirection(__regObsToDomainObj, __regObsToStateVar), "_direction"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt1IterableForAngular__CachedResult: ManyKeysMap<any, Array<Simulation>> = new ManyKeysMap()
    public getIt1IterableForAngular__ChangeDetection(group: string): Array<Simulation> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt1IterableForAngular__CachedResult.get([group]) === undefined) {
            this.getIt1IterableForAngular__CachedResult.set([group], null);
            this.getIt1IterableForAngular__update(group);
        }
        return this.getIt1IterableForAngular__CachedResult.get([group]);
    }

    public getIt1IterableForAngular__update(group: string): void {
        
        Promise.resolve(this.getIt1IterableForAngular(group,
            this.createDomainObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([group]), () => this.getIt1IterableForAngular__update(group)),
            this.createStateVarObserverRegisterFunction('getIt1IterableForAngular__update' + this.computeHash([group]), () => this.getIt1IterableForAngular__update(group))
        )).then(__v => this.getIt1IterableForAngular__CachedResult.set([group], __v === undefined ? null : __v));
    }

    /*private*/ async getIt1IterableForAngular(group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt1Iterable(group, __regObsToDomainObj, __regObsToStateVar)))));
    }

    public getGroupRowsHeight(group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getGroupRowsHeightForAngular__CachedResult: ManyKeysMap<any, string> = new ManyKeysMap()
    public getGroupRowsHeightForAngular__ChangeDetection(group: string): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getGroupRowsHeightForAngular__CachedResult.get([group]) === undefined) {
            this.getGroupRowsHeightForAngular__CachedResult.set([group], null);
            this.getGroupRowsHeightForAngular__update(group);
        }
        return this.getGroupRowsHeightForAngular__CachedResult.get([group]);
    }

    public getGroupRowsHeightForAngular__update(group: string): void {
        
        Promise.resolve(this.getGroupRowsHeightForAngular(group,
            this.createDomainObserverRegisterFunction('getGroupRowsHeightForAngular__update' + this.computeHash([group]), () => this.getGroupRowsHeightForAngular__update(group)),
            this.createStateVarObserverRegisterFunction('getGroupRowsHeightForAngular__update' + this.computeHash([group]), () => this.getGroupRowsHeightForAngular__update(group))
        )).then(__v => this.getGroupRowsHeightForAngular__CachedResult.set([group], __v === undefined ? null : __v));
    }

    /*private*/ getGroupRowsHeightForAngular(group: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getGroupRowsHeight(group, __regObsToDomainObj, __regObsToStateVar);
    }

    public async getIt0Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.groups(__regObsToStateVar(this.getSortKey(__regObsToDomainObj, __regObsToStateVar), "_sortKey"), __regObsToStateVar(this.getDirection(__regObsToDomainObj, __regObsToStateVar), "_direction"), __regObsToDomainObj, __regObsToStateVar)));
    }

    private getIt0IterableForAngular__CachedResult: Array<string> = undefined;
    public getIt0IterableForAngular__ChangeDetection(): Array<string> {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getIt0IterableForAngular__CachedResult === undefined) {
            this.getIt0IterableForAngular__CachedResult = null;
            this.getIt0IterableForAngular__update();
        }
        return this.getIt0IterableForAngular__CachedResult;
    }

    public getIt0IterableForAngular__update(): void {
        
        Promise.resolve(this.getIt0IterableForAngular(
            this.createDomainObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update()),
            this.createStateVarObserverRegisterFunction('getIt0IterableForAngular__update' + this.computeHash([]), () => this.getIt0IterableForAngular__update())
        )).then(__v => this.getIt0IterableForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ async getIt0IterableForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<string>> {
        return GemListUtil.toArraySync<any>((await GemListUtil.toArraySync((await this.getIt0Iterable(__regObsToDomainObj, __regObsToStateVar)))));
    }

    public getRunTableHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunTableHeightForAngular__CachedResult: string = undefined;
    public getRunTableHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunTableHeightForAngular__CachedResult === undefined) {
            this.getRunTableHeightForAngular__CachedResult = null;
            this.getRunTableHeightForAngular__update();
        }
        return this.getRunTableHeightForAngular__CachedResult;
    }

    public getRunTableHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunTableHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunTableHeightForAngular__update' + this.computeHash([]), () => this.getRunTableHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunTableHeightForAngular__update' + this.computeHash([]), () => this.getRunTableHeightForAngular__update())
        )).then(__v => this.getRunTableHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunTableHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunTableHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    public async chosenRuns(val_$_$0: Array<Simulation>, val_$_$1: string, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        return null;
    }

    public getChosenDetailsRun(chosen: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(chosen);
        if (false){
            return null;
        }
        const val_$: Simulation = chosen;
        return val_$;
    }

    private getChosenDetailsRunForAngular__CachedResult: ManyKeysMap<any, Simulation> = new ManyKeysMap()
    public getChosenDetailsRunForAngular__ChangeDetection(chosen: Simulation): Simulation {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChosenDetailsRunForAngular__CachedResult.get([chosen.getGemId()]) === undefined) {
            this.getChosenDetailsRunForAngular__CachedResult.set([chosen.getGemId()], null);
            this.getChosenDetailsRunForAngular__update(chosen);
        }
        return this.getChosenDetailsRunForAngular__CachedResult.get([chosen.getGemId()]);
    }

    public getChosenDetailsRunForAngular__update(chosen: Simulation): void {
        
        Promise.resolve(this.getChosenDetailsRunForAngular(chosen,
            this.createDomainObserverRegisterFunction('getChosenDetailsRunForAngular__update' + this.computeHash([chosen]), () => this.getChosenDetailsRunForAngular__update(chosen)),
            this.createStateVarObserverRegisterFunction('getChosenDetailsRunForAngular__update' + this.computeHash([chosen]), () => this.getChosenDetailsRunForAngular__update(chosen))
        )).then(__v => this.getChosenDetailsRunForAngular__CachedResult.set([chosen.getGemId()], __v === undefined ? null : __v));
    }

    /*private*/ getChosenDetailsRunForAngular(chosen: Simulation, 
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Simulation {
        __regObsToDomainObj(chosen);
        return __regObsToDomainObj(this.getChosenDetailsRun(chosen, __regObsToDomainObj, __regObsToStateVar));
    }

    public async getIt3Iterable(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): Promise<Array<Simulation>> {
        if (false){
            return null;
        }
        return (await GemListUtil.toArraySync(await this.chosenRuns((await GemListUtil.toArraySync(__regObsToStateVar((await this.getSimulations(__regObsToDomainObj, __regObsToStateVar)), "_simulations"))), __regObsToStateVar(this.getSelectedId(__regObsToDomainObj, __regObsToStateVar), "_selectedId"), __regObsToDomainObj, __regObsToStateVar)));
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

    public getChosenColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getChosenColumnHeightForAngular__CachedResult: string = undefined;
    public getChosenColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getChosenColumnHeightForAngular__CachedResult === undefined) {
            this.getChosenColumnHeightForAngular__CachedResult = null;
            this.getChosenColumnHeightForAngular__update();
        }
        return this.getChosenColumnHeightForAngular__CachedResult;
    }

    public getChosenColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getChosenColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getChosenColumnHeightForAngular__update' + this.computeHash([]), () => this.getChosenColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getChosenColumnHeightForAngular__update' + this.computeHash([]), () => this.getChosenColumnHeightForAngular__update())
        )).then(__v => this.getChosenColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getChosenColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getChosenColumnHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getRunDialogBodyRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getRunDialogBodyRowGapForAngular__CachedResult: string = undefined;
    public getRunDialogBodyRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDialogBodyRowGapForAngular__CachedResult === undefined) {
            this.getRunDialogBodyRowGapForAngular__CachedResult = null;
            this.getRunDialogBodyRowGapForAngular__update();
        }
        return this.getRunDialogBodyRowGapForAngular__CachedResult;
    }

    public getRunDialogBodyRowGapForAngular__update(): void {
        
        Promise.resolve(this.getRunDialogBodyRowGapForAngular(
            this.createDomainObserverRegisterFunction('getRunDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getRunDialogBodyRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDialogBodyRowGapForAngular__update' + this.computeHash([]), () => this.getRunDialogBodyRowGapForAngular__update())
        )).then(__v => this.getRunDialogBodyRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDialogBodyRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDialogBodyRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getRunDialogBodyHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getRunDialogBodyHeightForAngular__CachedResult: string = undefined;
    public getRunDialogBodyHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getRunDialogBodyHeightForAngular__CachedResult === undefined) {
            this.getRunDialogBodyHeightForAngular__CachedResult = null;
            this.getRunDialogBodyHeightForAngular__update();
        }
        return this.getRunDialogBodyHeightForAngular__CachedResult;
    }

    public getRunDialogBodyHeightForAngular__update(): void {
        
        Promise.resolve(this.getRunDialogBodyHeightForAngular(
            this.createDomainObserverRegisterFunction('getRunDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getRunDialogBodyHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getRunDialogBodyHeightForAngular__update' + this.computeHash([]), () => this.getRunDialogBodyHeightForAngular__update())
        )).then(__v => this.getRunDialogBodyHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getRunDialogBodyHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getRunDialogBodyHeight(__regObsToDomainObj, __regObsToStateVar);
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

    public getListColumnRowGap(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "10px";
        return val_$;
    }

    private getListColumnRowGapForAngular__CachedResult: string = undefined;
    public getListColumnRowGapForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListColumnRowGapForAngular__CachedResult === undefined) {
            this.getListColumnRowGapForAngular__CachedResult = null;
            this.getListColumnRowGapForAngular__update();
        }
        return this.getListColumnRowGapForAngular__CachedResult;
    }

    public getListColumnRowGapForAngular__update(): void {
        
        Promise.resolve(this.getListColumnRowGapForAngular(
            this.createDomainObserverRegisterFunction('getListColumnRowGapForAngular__update' + this.computeHash([]), () => this.getListColumnRowGapForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListColumnRowGapForAngular__update' + this.computeHash([]), () => this.getListColumnRowGapForAngular__update())
        )).then(__v => this.getListColumnRowGapForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListColumnRowGapForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListColumnRowGap(__regObsToDomainObj, __regObsToStateVar);
    }

    public getListColumnHeight(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        if (false){
            return null;
        }
        const val_$: string = "fit-content";
        return val_$;
    }

    private getListColumnHeightForAngular__CachedResult: string = undefined;
    public getListColumnHeightForAngular__ChangeDetection(): string {
        if (!this.allVarsInited) {
            return undefined;
        }
        if (this.getListColumnHeightForAngular__CachedResult === undefined) {
            this.getListColumnHeightForAngular__CachedResult = null;
            this.getListColumnHeightForAngular__update();
        }
        return this.getListColumnHeightForAngular__CachedResult;
    }

    public getListColumnHeightForAngular__update(): void {
        
        Promise.resolve(this.getListColumnHeightForAngular(
            this.createDomainObserverRegisterFunction('getListColumnHeightForAngular__update' + this.computeHash([]), () => this.getListColumnHeightForAngular__update()),
            this.createStateVarObserverRegisterFunction('getListColumnHeightForAngular__update' + this.computeHash([]), () => this.getListColumnHeightForAngular__update())
        )).then(__v => this.getListColumnHeightForAngular__CachedResult = __v === undefined ? null : __v);
    }

    /*private*/ getListColumnHeightForAngular(
            __regObsToDomainObj: <T extends GemIdentifiable> (__domainObj: T) => T = __domainObj => __domainObj, 
            __regObsToStateVar: <T> (__stateVar: T, varName: string) => T = (__stateVar, _) => __stateVar): string {
        return this.getListColumnHeight(__regObsToDomainObj, __regObsToStateVar);
    }

    async initIt1Iterable(group: string) {
        {
            let array = (await GemListUtil.toArraySync(await this.ordered((await GemListUtil.toArraySync((await this.getSimulations()))), this.getSortKey(), this.getDirection())));
            for(let index = 0; index < array.length; index++) {
                let run = array[index];
                {
                }
            }
        }
    }

    async initIt0Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.groups(this.getSortKey(), this.getDirection())));
            for(let index = 0; index < array.length; index++) {
                let group = array[index];
                {
                    await this.initIt1Iterable(group);
                }
            }
        }
    }

    async initIt3Iterable() {
        {
            let array = (await GemListUtil.toArraySync(await this.chosenRuns((await GemListUtil.toArraySync((await this.getSimulations()))), this.getSelectedId())));
            for(let index = 0; index < array.length; index++) {
                let chosen = array[index];
                {
                }
            }
        }
    }

    async initDetailsOpen() {
        if (!this._detailsOpenSetExternally){
            this.setDetailsOpen(false);
        }
        await this.initIt0Iterable();
        await this.initIt3Iterable();
    }

    async initSelectedId() {
        if (!this._selectedIdSetExternally){
            this.setSelectedId("");
        }
        await this.initDetailsOpen();
    }

    async initDirection() {
        if (!this._directionSetExternally){
            this.setDirection("descending");
        }
        await this.initSelectedId();
    }

    async initSortKey() {
        if (!this._sortKeySetExternally){
            this.setSortKey("startTime");
        }
        await this.initDirection();
    }

    async initStatusFilter() {
        if (!this._statusFilterSetExternally){
            this.setStatusFilter("all");
        }
        await this.initSortKey();
    }

    async initSimulations() {
        if (!this._simulationsSetExternally){
            this.setSimulationsInternal((await GemListUtil.toArraySync((await DtpsManager.getSimulationList()))));
        }
        await this.initStatusFilter();
    }

    protected allVarsInited: boolean = false;
    public async init() {
        await this.initSimulations();
    }

    public destroy() {
    }
}
RunListTOP["__class"] = "gui.simulation.RunListTOP";



